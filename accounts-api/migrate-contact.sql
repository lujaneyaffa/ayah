-- Once, on the live database, BEFORE deploying the server that uses it:
--   npx wrangler d1 execute ayah-accounts --remote --file migrate-contact.sql
-- It only adds. No account, PIN or saved progress is changed.
ALTER TABLE accounts ADD COLUMN email TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_email ON accounts(email);
CREATE TABLE IF NOT EXISTS pending (   -- waiting for the code from the inbox
  ticket_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  account_id INTEGER,                   -- empty: a new account
  salt TEXT,
  iterations INTEGER,
  pin_hash TEXT,
  code_hash TEXT NOT NULL,
  tries INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS resets (
  account_id INTEGER PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL,
  tries INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
