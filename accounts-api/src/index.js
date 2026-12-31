import { ITERATIONS, hashPin, hmacHex, randomHex, safeEqual, sha256Hex } from './crypto.js';
import { cleanEmail, findBy, maskEmail, newCode } from './contact.js';

// Accounts + sync for the Ayah app. The app itself is a static site, so this
// is the only server: sign up with an email + PIN (accounts made before 2027
// have a username instead, which still works), then one JSON document per account
// holds what the app syncs between devices (ticks, reading position, settings).
//
// A 6-digit code sent to the inbox proves an email is real. Nothing is saved as
// an account until that code comes back. The same kind of code sets a new PIN.
// Emails go through Resend (the RESEND_API_KEY secret).
//
// Auth is a random session token the app keeps in localStorage and sends as
// "Authorization: Bearer ...". (Not a cookie: the app lives on github.io, and
// browsers block cookies set by a different site.) Only a hash of the token is
// stored here.

const ALLOWED_ORIGINS = new Set([
  'https://lujaneyaffa.github.io',
  'capacitor://localhost', // the iPhone app
  'http://localhost:8137',
  'http://127.0.0.1:8137',
]);
const SESSION_SECONDS = 180 * 24 * 3600;
const MAX_DATA_BYTES = 200 * 1024;
const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;
const PIN_RE = /^\d{6,12}$/;

const nowSec = () => Math.floor(Date.now() / 1000);

function corsHeaders(request) {
  const origin = request.headers.get('Origin');
  const h = { Vary: 'Origin' };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
    h['Access-Control-Allow-Methods'] = 'GET, POST, PUT, OPTIONS';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}

function json(request, body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...corsHeaders(request) },
  });
}

async function readJson(request) {
  try {
    const body = await request.json();
    return body && typeof body === 'object' ? body : {};
  } catch {
    return {};
  }
}

// ---- Throttling (a PIN is easy to guess, so every guess is counted) --------

async function isBlocked(env, key, max, windowSec) {
  const row = await env.DB.prepare('SELECT count, window_start FROM attempts WHERE key = ?').bind(key).first();
  return !!row && nowSec() - row.window_start < windowSec && row.count >= max;
}

async function recordHit(env, key, windowSec) {
  const now = nowSec();
  const row = await env.DB.prepare(
    `INSERT INTO attempts (key, count, window_start) VALUES (?1, 1, ?2)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN ?2 - window_start >= ?3 THEN 1 ELSE count + 1 END,
       window_start = CASE WHEN ?2 - window_start >= ?3 THEN ?2 ELSE window_start END
     RETURNING count`
  )
    .bind(key, now, windowSec)
    .first();
  return row.count;
}

async function clearHits(env, key) {
  await env.DB.prepare('DELETE FROM attempts WHERE key = ?').bind(key).run();
}

async function tidyUp(env) {
  if (Math.random() > 0.02) return;
  const now = nowSec();
  await env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run();
  await env.DB.prepare('DELETE FROM attempts WHERE window_start < ?').bind(now - 2 * 24 * 3600).run();
  await env.DB.prepare('DELETE FROM resets WHERE expires_at < ?').bind(now).run();
  await env.DB.prepare('DELETE FROM pending WHERE expires_at < ?').bind(now).run();
}

const LOGIN_WINDOW = 15 * 60;
const TOO_MANY = 'Too many attempts. Try again in about 15 minutes.';

// ---- Sessions ---------------------------------------------------------------

async function startSession(env, accountId) {
  const token = randomHex(32);
  const now = nowSec();
  await env.DB.prepare('INSERT INTO sessions (token_hash, account_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha256Hex(token), accountId, now, now + SESSION_SECONDS)
    .run();
  return token;
}

function bearer(request) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get('Authorization') || '');
  return m ? m[1] : null;
}

const ACCOUNT_COLUMNS = 'id, username, email, salt, iterations, pin_hash, created_at';

async function accountFor(request, env) {
  const token = bearer(request);
  if (!token) return null;
  return env.DB.prepare(
    `SELECT ${ACCOUNT_COLUMNS.split(', ').map((c) => 'a.' + c).join(', ')}
     FROM sessions s JOIN accounts a ON a.id = s.account_id
     WHERE s.token_hash = ? AND s.expires_at > ?`
  )
    .bind(await sha256Hex(token), nowSec())
    .first();
}

// By email or username, whichever was typed.
async function findAccount(env, typed) {
  for (const [column, value] of findBy(typed)) {
    const row = await env.DB.prepare(`SELECT ${ACCOUNT_COLUMNS} FROM accounts WHERE ${column} = ?`).bind(value).first();
    if (row) return row;
  }
  return null;
}
// What the app may show about an account.
const publicAccount = (a) => ({ id: a.id, username: a.username, contact: maskEmail(a.email), hasEmail: !!a.email, joined: a.created_at });
// Guesses are counted per account, so trying its email and then its username is no way around the limit.
const guessKey = (account, typed) => (account ? `login:id:${account.id}` : `login:u:${String(typed).trim().toLowerCase().slice(0, 100)}`);

// ---- PIN checks -------------------------------------------------------------

function weakPin(pin) {
  if (/^(\d)\1+$/.test(pin)) return true; // 000000, 111111 ...
  const asc = '01234567890123456789';
  const desc = '98765432109876543210';
  return asc.includes(pin) || desc.includes(pin); // 123456, 654321 ...
}

// Always does the same amount of hashing work, so a wrong username takes as
// long as a wrong PIN and can't be told apart by timing.
async function pinMatches(env, account, pin) {
  const salt = account ? account.salt : '00'.repeat(16);
  const iterations = account ? account.iterations : ITERATIONS;
  const hash = await hashPin(pin, salt, iterations, env.PEPPER);
  return !!account && safeEqual(hash, account.pin_hash);
}

// ---- Routes -----------------------------------------------------------------

function pinProblem(pin) {
  if (!PIN_RE.test(pin)) return 'PIN must be 6–12 digits.';
  if (weakPin(pin)) return 'That PIN is too easy to guess. Pick another.';
  return null;
}

// ---- Emails with a code -----------------------------------------------------

const CODE_SECONDS = 15 * 60;
const CODE_TRIES = 5;
const NOT_AN_EMAIL = 'That doesn\'t look like an email. Check it and try again.';

// Counts first and looks at the total in the same step, so requests sent at the
// same time can't slip past. The daily total keeps strangers from using up the
// emails 4DASISTAS sends from the same Resend account.
async function mailProblem(request, env, email) {
  if (!env.RESEND_API_KEY) return json(request, { error: 'Emails are not switched on yet. Please try again later.' }, 503);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const limits = [
    [`mail:e:${email}`, 5, 3600, 'Too many codes asked for. Try again in an hour.'],
    [`mail:ip:${ip}`, 20, 3600, 'Too many codes asked for from this connection. Try again in an hour.'],
    ['mail:all', Number(env.MAILS_PER_DAY) || 60, 24 * 3600, 'We can\'t send more codes today. Please try again tomorrow.'],
  ];
  for (const [key, max, windowSec, error] of limits) {
    if ((await recordHit(env, key, windowSec)) > max) return json(request, { error }, 429);
  }
  return null;
}

async function sendMail(env, to, subject, text) {
  try {
    const res = await fetch(env.RESEND_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.FROM_EMAIL, to: [to], subject, text }),
    });
    if (!res.ok) console.error('email failed', res.status);
    return res.ok;
  } catch (err) {
    console.error('email failed', err && err.message);
    return false;
  }
}

// Keeps what was asked for until its code comes back. The ticket stays in the
// app that asked, so a code only ever finishes the request it was sent for.
async function startPending(env, email, extra) {
  const ticket = randomHex(32), ticketHash = await sha256Hex(ticket), code = newCode();
  await env.DB.prepare(
    'INSERT INTO pending (ticket_hash, email, account_id, salt, iterations, pin_hash, code_hash, tries, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)'
  )
    .bind(ticketHash, email, extra.accountId ?? null, extra.salt ?? null, extra.iterations ?? null, extra.pinHash ?? null, await hmacHex(`${ticketHash}:${code}`, env.PEPPER), nowSec() + CODE_SECONDS)
    .run();
  return { ticket, code };
}

const confirmText = (code) => `Your code is ${code}\n\nType it in 12 Years to confirm this is your email. It works for 15 minutes.\n\nIf you didn't ask for this, you can ignore it.`;
const MAIL_FAILED = 'We couldn\'t send the email. Check the address and try again.';

async function signup(request, env) {
  const body = await readJson(request);
  if (body.contact === undefined && env.OLD_SIGNUP === '1') return oldSignup(request, env, body);
  const pin = String(body.pin || '');
  const email = cleanEmail(body.contact);
  if (!email) return json(request, { error: NOT_AN_EMAIL }, 400);
  const problem = pinProblem(pin);
  if (problem) return json(request, { error: problem }, 400);
  const stop = await mailProblem(request, env, email);
  if (stop) return stop;

  const salt = randomHex(16);
  const pinHash = await hashPin(pin, salt, ITERATIONS, env.PEPPER);
  const { ticket, code } = await startPending(env, email, { salt, iterations: ITERATIONS, pinHash });
  // Someone who already has an account is told in their inbox, never on screen,
  // so nobody can use this to find out who has one.
  const taken = await env.DB.prepare('SELECT id FROM accounts WHERE email = ?').bind(email).first();
  const sent = taken
    ? await sendMail(env, email, 'You already have a 12 Years account', 'You already have a 12 Years account with this email.\n\nOpen the app and log in with your PIN. If you forgot it, tap "Forgot your PIN?" and we\'ll send you a code.\n\nIf you didn\'t ask for this, you can ignore it.')
    : await sendMail(env, email, `${code} is your 12 Years code`, confirmText(code));
  if (!sent) return json(request, { error: MAIL_FAILED }, 502);
  await tidyUp(env);
  return json(request, { ticket });
}

// The code from the inbox: makes the account, or puts the email on the one you're logged in to.
async function verify(request, env) {
  const body = await readJson(request);
  const ticketHash = await sha256Hex(String(body.ticket || ''));
  // Take one try and read the code in a single step, so guesses sent at the same time all count.
  const row = await env.DB.prepare('UPDATE pending SET tries = tries + 1 WHERE ticket_hash = ? AND tries < ? AND expires_at > ? RETURNING *')
    .bind(ticketHash, CODE_TRIES, nowSec()).first();
  const code = String(body.code || '').replace(/\s/g, '');
  if (!row || !safeEqual(row.code_hash, await hmacHex(`${ticketHash}:${code}`, env.PEPPER))) {
    return json(request, { error: 'That code doesn\'t match, or it ran out. Check it, or go back and ask for a new one.' }, 401);
  }
  const account = row.account_id === null ? null : await accountFor(request, env);
  if (row.account_id !== null && (!account || account.id !== row.account_id)) return json(request, { error: 'unauthorized' }, 401);
  const used = await env.DB.prepare('DELETE FROM pending WHERE ticket_hash = ? RETURNING email').bind(ticketHash).first();
  if (!used) return json(request, { error: 'That code was already used.' }, 401);

  try {
    if (account) {
      await env.DB.prepare('UPDATE accounts SET email = ? WHERE id = ?').bind(row.email, account.id).run();
      await env.DB.prepare('DELETE FROM resets WHERE account_id = ?').bind(account.id).run(); // a code sent to the old email stops working
      return json(request, publicAccount({ ...account, email: row.email }));
    }
    const username = 'u-' + randomHex(8), joined = nowSec(); // the app asks for a nicer name
    const res = await env.DB.prepare('INSERT INTO accounts (username, email, salt, iterations, pin_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(username, row.email, row.salt, row.iterations, row.pin_hash, joined)
      .run();
    return json(request, { token: await startSession(env, res.meta.last_row_id), ...publicAccount({ id: res.meta.last_row_id, username, email: row.email, created_at: joined }) }, 201);
  } catch (err) {
    if (!/UNIQUE/i.test(String(err))) throw err;
    return json(request, { error: 'Another account already uses that email.' }, 409);
  }
}

// App Store version 1.0 only knows usernames. Turn OLD_SIGNUP off once nobody uses it.
async function oldSignup(request, env, body) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  if ((await recordHit(env, `signup:ip:${ip}`, 24 * 3600)) > 10) {
    return json(request, { error: 'Too many new accounts from this connection today. Try again tomorrow.' }, 429);
  }
  const pin = String(body.pin || '');
  const username = String(body.username || '').trim().toLowerCase();
  if (!USERNAME_RE.test(username)) return json(request, { error: 'Username: 3–30 letters, numbers, dots, dashes or underscores.' }, 400);
  const problem = pinProblem(pin);
  if (problem) return json(request, { error: problem }, 400);
  const salt = randomHex(16);
  const pinHash = await hashPin(pin, salt, ITERATIONS, env.PEPPER);
  let id;
  try {
    const res = await env.DB.prepare('INSERT INTO accounts (username, salt, iterations, pin_hash, created_at) VALUES (?, ?, ?, ?, ?)')
      .bind(username, salt, ITERATIONS, pinHash, nowSec())
      .run();
    id = res.meta.last_row_id;
  } catch (err) {
    if (!/UNIQUE/i.test(String(err))) throw err;
    return json(request, { error: 'That username is taken.' }, 409);
  }
  await tidyUp(env);
  return json(request, { token: await startSession(env, id), ...publicAccount({ id, username, created_at: nowSec() }) }, 201);
}

async function login(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const body = await readJson(request);
  const typed = String(body.contact ?? body.username ?? '');
  const pin = String(body.pin || '');
  const ipKey = `login:ip:${ip}`;
  const account = await findAccount(env, typed);
  const userKey = guessKey(account, typed);
  if ((await isBlocked(env, userKey, 5, LOGIN_WINDOW)) || (await isBlocked(env, ipKey, 25, LOGIN_WINDOW))) {
    return json(request, { error: TOO_MANY }, 429);
  }
  if (!(await pinMatches(env, account, pin))) {
    await recordHit(env, userKey, LOGIN_WINDOW);
    await recordHit(env, ipKey, LOGIN_WINDOW);
    return json(request, { error: body.contact === undefined ? 'Wrong username or PIN.' : 'That doesn\'t match. Check your email and your PIN.' }, 401);
  }
  await clearHits(env, userKey);
  await tidyUp(env);
  return json(request, { token: await startSession(env, account.id), ...publicAccount(account) });
}

// ---- Email and forgotten PIN ------------------------------------------------

// Add or change the email of the account you're logged in to. Asks for the PIN,
// so a borrowed phone can't be used to take the account over, and then for the
// code from the new inbox (verify, above).
async function setContact(request, env, account) {
  const body = await readJson(request);
  const userKey = guessKey(account);
  if (await isBlocked(env, userKey, 5, LOGIN_WINDOW)) return json(request, { error: TOO_MANY }, 429);
  if (!(await pinMatches(env, account, String(body.pin || '')))) {
    await recordHit(env, userKey, LOGIN_WINDOW);
    return json(request, { error: 'Wrong PIN.' }, 401);
  }
  const email = cleanEmail(body.contact);
  if (!email) return json(request, { error: NOT_AN_EMAIL }, 400);
  const stop = await mailProblem(request, env, email);
  if (stop) return stop;
  const { ticket, code } = await startPending(env, email, { accountId: account.id });
  if (!(await sendMail(env, email, `${code} is your 12 Years code`, confirmText(code)))) return json(request, { error: MAIL_FAILED }, 502);
  return json(request, { ticket });
}

// The answer never says whether an account exists.
async function forgot(request, env, ctx) {
  const email = cleanEmail((await readJson(request)).contact);
  if (!email) return json(request, { error: 'Type the email on your account. An account with only a username can\'t get a code.' }, 400);
  const stop = await mailProblem(request, env, email);
  if (stop) return stop;
  // in the background, so the time it takes says nothing either
  ctx.waitUntil((async () => {
    const account = await env.DB.prepare('SELECT id FROM accounts WHERE email = ?').bind(email).first();
    if (!account) return;
    const code = newCode();
    await env.DB.prepare('INSERT OR REPLACE INTO resets (account_id, code_hash, tries, expires_at) VALUES (?, ?, 0, ?)')
      .bind(account.id, await hmacHex(`${account.id}:${code}`, env.PEPPER), nowSec() + CODE_SECONDS)
      .run();
    await sendMail(env, email, `${code} is your 12 Years code`, `Your code is ${code}\n\nType it in 12 Years to choose a new PIN. It works for 15 minutes.\n\nIf you didn't ask for this, you can ignore it. Your PIN hasn't changed.`);
  })().catch((err) => console.error('forgot', err && err.message)));
  return json(request, { ok: true });
}

async function resetPin(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const ipKey = `reset:ip:${ip}`;
  if (await isBlocked(env, ipKey, 20, LOGIN_WINDOW)) return json(request, { error: TOO_MANY }, 429);
  const body = await readJson(request);
  const pin = String(body.pin || '');
  const problem = pinProblem(pin);
  if (problem) return json(request, { error: problem }, 400);

  const account = await findAccount(env, body.contact ?? '');
  const code = String(body.code || '').replace(/\s/g, '');
  const wrong = async () => {
    await recordHit(env, ipKey, LOGIN_WINDOW);
    return json(request, { error: 'That code doesn\'t match, or it ran out. Ask for a new one.' }, 401);
  };
  if (!account) return wrong();

  // One try, counted and read in a single step, as in verify().
  const row = await env.DB.prepare('UPDATE resets SET tries = tries + 1 WHERE account_id = ? AND tries < ? AND expires_at > ? RETURNING code_hash')
    .bind(account.id, CODE_TRIES, nowSec()).first();
  if (!row || !safeEqual(row.code_hash, await hmacHex(`${account.id}:${code}`, env.PEPPER))) return wrong();

  const salt = randomHex(16);
  await env.DB.batch([
    env.DB.prepare('UPDATE accounts SET salt = ?, iterations = ?, pin_hash = ? WHERE id = ?')
      .bind(salt, ITERATIONS, await hashPin(pin, salt, ITERATIONS, env.PEPPER), account.id),
    env.DB.prepare('DELETE FROM sessions WHERE account_id = ?').bind(account.id), // logs out every other device
    env.DB.prepare('DELETE FROM resets WHERE account_id = ?').bind(account.id),
  ]);
  await clearHits(env, guessKey(account));
  return json(request, { token: await startSession(env, account.id), ...publicAccount(account) });
}

async function logout(request, env) {
  const token = bearer(request);
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256Hex(token)).run();
  return json(request, { ok: true });
}

// A username also works for logging in, so it is one of a kind.
async function setUsername(request, env, account) {
  const username = String((await readJson(request)).username || '').trim().toLowerCase();
  if (!USERNAME_RE.test(username) || /^u-[0-9a-f]{16}$/.test(username)) return json(request, { error: 'Use 3 to 30 letters or numbers. Dots, dashes and underscores are fine too.' }, 400);
  if (username === account.username) return json(request, publicAccount(account));
  if ((await recordHit(env, `name:${account.id}`, 24 * 3600)) > 10) return json(request, { error: 'That\'s a lot of new names for one day. Try again tomorrow.' }, 429);
  try {
    await env.DB.prepare('UPDATE accounts SET username = ? WHERE id = ?').bind(username, account.id).run();
  } catch (err) {
    if (!/UNIQUE/i.test(String(err))) throw err;
    return json(request, { error: 'That username is taken. Try another one.' }, 409);
  }
  return json(request, publicAccount({ ...account, username }));
}

async function getData(request, env, account) {
  const row = await env.DB.prepare('SELECT version, data, updated_at FROM sync_data WHERE account_id = ?').bind(account.id).first();
  if (!row) return json(request, { version: 0, data: null });
  return json(request, { version: row.version, data: JSON.parse(row.data), updatedAt: row.updated_at });
}

// Compare-and-swap: the write only lands if nobody else wrote since the
// version the app last saw; otherwise the app gets the current copy back,
// merges, and tries again.
async function putData(request, env, account) {
  const body = await readJson(request);
  const base = Number(body.baseVersion);
  if (!Number.isInteger(base) || base < 0 || !body.data || typeof body.data !== 'object' || Array.isArray(body.data)) {
    return json(request, { error: 'bad request' }, 400);
  }
  const text = JSON.stringify(body.data);
  if (text.length > MAX_DATA_BYTES) return json(request, { error: 'too much data' }, 413);

  const now = nowSec();
  const res =
    base === 0
      ? await env.DB.prepare(
          'INSERT INTO sync_data (account_id, version, data, updated_at) VALUES (?, 1, ?, ?) ON CONFLICT(account_id) DO NOTHING'
        )
          .bind(account.id, text, now)
          .run()
      : await env.DB.prepare(
          'UPDATE sync_data SET version = version + 1, data = ?, updated_at = ? WHERE account_id = ? AND version = ?'
        )
          .bind(text, now, account.id, base)
          .run();
  if (res.meta.changes === 1) return json(request, { version: base + 1 });
  const cur = await env.DB.prepare('SELECT version, data FROM sync_data WHERE account_id = ?').bind(account.id).first();
  return json(
    request,
    { error: 'conflict', version: cur ? cur.version : 0, data: cur ? JSON.parse(cur.data) : null },
    409
  );
}

async function deleteAccount(request, env, account) {
  const body = await readJson(request);
  const userKey = guessKey(account);
  if (await isBlocked(env, userKey, 5, LOGIN_WINDOW)) return json(request, { error: TOO_MANY }, 429);
  if (!(await pinMatches(env, account, String(body.pin || '')))) {
    await recordHit(env, userKey, LOGIN_WINDOW);
    return json(request, { error: 'Wrong PIN.' }, 401);
  }
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sync_data WHERE account_id = ?').bind(account.id),
    env.DB.prepare('DELETE FROM sessions WHERE account_id = ?').bind(account.id),
    env.DB.prepare('DELETE FROM resets WHERE account_id = ?').bind(account.id),
    env.DB.prepare('DELETE FROM pending WHERE account_id = ?').bind(account.id),
    env.DB.prepare('DELETE FROM accounts WHERE id = ?').bind(account.id),
  ]);
  return json(request, { ok: true });
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(request) });
    const { pathname } = new URL(request.url);
    try {
      if (request.method === 'POST' && pathname === '/signup') return await signup(request, env);
      if (request.method === 'POST' && pathname === '/verify') return await verify(request, env);
      if (request.method === 'POST' && pathname === '/login') return await login(request, env);
      if (request.method === 'POST' && pathname === '/forgot') return await forgot(request, env, ctx);
      if (request.method === 'POST' && pathname === '/reset') return await resetPin(request, env);
      if (request.method === 'POST' && pathname === '/logout') return await logout(request, env);

      if (['/me', '/data', '/contact', '/username', '/delete-account'].includes(pathname)) {
        const account = await accountFor(request, env);
        if (!account) return json(request, { error: 'unauthorized' }, 401);
        if (request.method === 'GET' && pathname === '/me') return json(request, publicAccount(account));
        if (request.method === 'POST' && pathname === '/contact') return await setContact(request, env, account);
        if (request.method === 'POST' && pathname === '/username') return await setUsername(request, env, account);
        if (request.method === 'GET' && pathname === '/data') return await getData(request, env, account);
        if (request.method === 'PUT' && pathname === '/data') return await putData(request, env, account);
        if (request.method === 'POST' && pathname === '/delete-account') return await deleteAccount(request, env, account);
      }
      if (pathname === '/') return json(request, { service: 'ayah-accounts' });
      return json(request, { error: 'not found' }, 404);
    } catch (err) {
      console.error(err && err.stack ? err.stack : err);
      return json(request, { error: 'Something went wrong. Try again.' }, 500);
    }
  },
};
