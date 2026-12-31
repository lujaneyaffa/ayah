// Runs against a LOCAL server only: see README "Testing the accounts server".
// node test.mjs <file the fake mailbox writes to>
import fs from "node:fs";
const BASE = "http://127.0.0.1:8787", LOG = process.argv[2];
let ip = 1, bad = 0;
const call = async (path, body, token, method = "POST") => {
  const r = await fetch(BASE + path, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: body && JSON.stringify(body) });
  return { status: r.status, ...(await r.json()) };
};
const ok = (name, pass, extra) => { console.log((pass ? "PASS" : "FAIL") + " - " + name + (pass ? "" : " " + JSON.stringify(extra))); if (!pass) bad++; };
const mails = () => fs.readFileSync(LOG, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
const lastCode = () => /\b\d{6}\b/.exec(mails().at(-1).text)[0];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const PIN = "482915", tag = Date.now().toString(36), mail = `a${tag}@example.com`;
let r;

r = await call("/signup", { username: "old" + tag, pin: PIN });
ok("App Store 1.0 can still make a username account", r.status === 201 && r.username === "old" + tag, r);
const oldToken = r.token;
r = await call("/login", { username: "old" + tag, pin: PIN });
ok("and log in", r.status === 200 && !!r.token, r);
const signUp = async (contact, pin = PIN) => { const a = await call("/signup", { contact, pin }); return { ...a, code: a.ticket && lastCode() }; };
const other = (code) => (code === "111112" ? "111113" : "111112");
r = await call("/signup", { contact: "nonsense", pin: PIN });
ok("not an email: refused", r.status === 400, r);
r = await call("/signup", { contact: "4165550123", pin: PIN });
ok("a phone number is refused", r.status === 400, r);
let a = await signUp(` ${mail.toUpperCase()} `);
ok("sign up sends a code and gives no login yet", a.status === 200 && !!a.ticket && !a.token && mails().at(-1).to[0] === mail, a);
ok("no account until the code is typed", (await call("/login", { contact: mail, pin: PIN })).status === 401);
ok("wrong code refused", (await call("/verify", { ticket: a.ticket, code: other(a.code) })).status === 401);
const spy = await signUp(mail, "739164");
ok("a code can't finish someone else's sign-up", (await call("/verify", { ticket: spy.ticket, code: a.code })).status === 401);
r = await call("/verify", { ticket: a.ticket, code: a.code.slice(0, 3) + " " + a.code.slice(3) });
ok("right code makes the account", r.status === 201 && !!r.token && r.hasEmail && r.contact.endsWith("@example.com"), r);
const first = r.token;
ok("the same code again is refused", (await call("/verify", { ticket: a.ticket, code: a.code })).status === 401);
ok("the other waiting sign-up can't make a second account", (await call("/verify", { ticket: spy.ticket, code: spy.code })).status === 409);
r = await call("/signup", { contact: mail, pin: "739164" });
ok("email with an account: same answer on screen, told in the inbox", r.status === 200 && !!r.ticket && /already have/.test(mails().at(-1).text) && !/\d{6}/.test(mails().at(-1).text), r);
r = await call("/login", { contact: mail, pin: PIN });
ok("log in with email", r.status === 200, r);
a = await signUp("c" + mail);
const guesses = await Promise.all(Array.from({ length: 6 }, () => call("/verify", { ticket: a.ticket, code: other(a.code) })));
ok("six wrong codes at once are all refused", guesses.every((x) => x.status === 401), guesses.map((x) => x.status));
ok("after 5 wrong codes even the right one is dead", (await call("/verify", { ticket: a.ticket, code: a.code })).status === 401);

r = await call("/me", undefined, first, "GET");
ok("the account says when it was made", r.id > 0 && Math.abs(r.joined - Date.now() / 1000) < 120, r);
r = await call("/username", { username: "  New" + tag }, first);
ok("change the username", r.status === 200 && r.username === "new" + tag && r.hasEmail, r);
ok("and log in with it", (await call("/login", { contact: "new" + tag, pin: PIN })).status === 200);
ok("someone else's username is refused", (await call("/username", { username: "old" + tag }, first)).status === 409);
ok("an email or a silly name is refused", (await call("/username", { username: mail }, first)).status === 400 && (await call("/username", { username: "a" }, first)).status === 400);
ok("not without logging in", (await call("/username", { username: "x" + tag })).status === 401);

let n = mails().length;
r = await call("/forgot", { contact: "nobody" + mail }); await wait(400);
ok("unknown email: same answer, nothing sent", r.status === 200 && mails().length === n, r);
r = await call("/forgot", { contact: mail }); await wait(600);
ok("code emailed to the right place", r.status === 200 && mails().length === n + 1 && mails().at(-1).to[0] === mail, r);
const code = lastCode(), wrong = code === "111112" ? "111113" : "111112";
r = await call("/reset", { contact: mail, code: wrong, pin: "739164" });
ok("wrong code refused", r.status === 401, r);
r = await call("/reset", { contact: mail, code, pin: "123456" });
ok("easy PIN refused, code still good", r.status === 400, r);
r = await call("/reset", { contact: mail, code: code.slice(0, 3) + " " + code.slice(3), pin: "739164" });
ok("right code sets the new PIN", r.status === 200 && !!r.token, r);
const second = r.token;
ok("other devices are logged out", (await call("/me", undefined, first, "GET")).status === 401);
ok("this one is logged in", (await call("/me", undefined, second, "GET")).hasEmail === true);
ok("the old PIN stops working", (await call("/login", { contact: mail, pin: PIN })).status === 401);
ok("the new PIN works", (await call("/login", { contact: mail, pin: "739164" })).status === 200);
ok("a code works once", (await call("/reset", { contact: mail, code, pin: "739165" })).status === 401);

await call("/forgot", { contact: mail }); await wait(600);
const code2 = lastCode(), w2 = code2 === "111112" ? "111113" : "111112";
const burst = await Promise.all(Array.from({ length: 6 }, () => call("/reset", { contact: mail, code: w2, pin: "739165" })));
ok("six wrong guesses at once are all refused", burst.every((x) => x.status === 401), burst.map((x) => x.status));
ok("after 5 guesses even the right code is dead", (await call("/reset", { contact: mail, code: code2, pin: "739165" })).status === 401);

ok("forgot PIN needs an email", (await call("/forgot", { contact: "old" + tag })).status === 400);

ok("adding an email needs the PIN", (await call("/contact", { contact: "b" + mail, pin: "000001" }, oldToken)).status === 401);
r = await call("/contact", { contact: "b" + mail, pin: PIN }, oldToken);
const addCode = lastCode();
ok("adding an email sends a code first", r.status === 200 && !!r.ticket && !(await call("/me", undefined, oldToken, "GET")).hasEmail, r);
ok("the code needs the same login", (await call("/verify", { ticket: r.ticket, code: addCode }, second)).status === 401);
r = await call("/verify", { ticket: r.ticket, code: addCode }, oldToken);
ok("then the email is on the account", r.status === 200 && r.hasEmail && r.username === "old" + tag && !r.token, r);
ok("then log in with it", (await call("/login", { contact: "b" + mail, pin: PIN })).status === 200);
ok("and still with the username", (await call("/login", { username: "old" + tag, pin: PIN })).status === 200);
for (let i = 0; i < 5; i++) await call("/login", { contact: "b" + mail, pin: "555501" });
ok("guess limit counts email and username together", (await call("/login", { username: "old" + tag, pin: PIN })).status === 429);
ok("delete account", (await call("/delete-account", { pin: "739164" }, second)).status === 200 && (await call("/login", { contact: mail, pin: "739164" })).status !== 200);
for (let i = 0; i < 5; i++) await call("/signup", { contact: "d" + mail, pin: PIN });
ok("a sixth code to one inbox in an hour is refused", (await call("/signup", { contact: "d" + mail, pin: PIN })).status === 429);
console.log(bad ? `${bad} FAILED` : "ALL ACCOUNT SERVER TESTS PASSED");
process.exit(bad ? 1 : 0);
