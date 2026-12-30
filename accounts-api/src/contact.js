// Emails, and the codes sent to them.

export function cleanEmail(text) {
  const t = String(text ?? '').trim().toLowerCase();
  return t.length <= 254 && /^[^\s@<>"(),;:\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(t) ? t : null;
}

// Where to look for what someone typed at log in.
export function findBy(text) {
  const out = [];
  const email = cleanEmail(text), name = String(text ?? '').trim().toLowerCase();
  if (email) out.push(['email', email]);
  if (/^[a-z0-9][a-z0-9._-]{2,29}$/.test(name)) out.push(['username', name]);
  return out;
}

// "l•••@gmail.com": enough to recognize, not enough to copy.
export const maskEmail = (email) => (email ? email[0] + '•••' + email.slice(email.indexOf('@')) : null);

// Six random digits with no bias.
export function newCode() {
  const n = new Uint32Array(1);
  do crypto.getRandomValues(n); while (n[0] >= 4294000000);
  return String(n[0] % 1000000).padStart(6, '0');
}
