-- Snapshot 15: alle Funktionen sichtbar (Feed/Live/Erstellen/Profil/Dating).
-- Reines Frontend-Update gegenueber Snapshot 14: Schema (69 Tabellen) und
-- Backend (src/app.js, src/legacy.js, src/router.js) sind unveraendert.
-- Diese Migration ist idempotent und darf mehrfach laufen; sie stellt nur
-- sicher, dass die Snapshot-14-Tabellen existieren, und senkt nie ein Guthaben.
CREATE TABLE IF NOT EXISTS email_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,purpose TEXT NOT NULL CHECK(purpose IN ('verify','password_reset')),token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id,purpose);
CREATE TABLE IF NOT EXISTS rate_limits (bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS wallet_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user ON wallet_transactions(user_id,id DESC);
CREATE TABLE IF NOT EXISTS admin_audit (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_admin_audit_id ON admin_audit(id DESC);
CREATE TABLE IF NOT EXISTS operator_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Wallet-Grenze Haupt-Admin nur anhebend per MAX(...), nie senken:
-- Coins mind. 6711409396 (100 Mio. EUR), Diamanten mind. 55500000000
-- (555 Mio. EUR), gesamt mind. 655 Mio. EUR. Greift nur, wenn das Konto
-- mrflammenfurz existiert, E-Mail-bestaetigt und is_admin=1 ist.
UPDATE wallets
   SET coins=MAX(coins,6711409396),
       diamonds=MAX(diamonds,55500000000),
       updated_at=CURRENT_TIMESTAMP
 WHERE user_id=(SELECT id FROM users
                 WHERE lower(username)='mrflammenfurz'
                   AND email_verified_at IS NOT NULL
                   AND is_admin=1);
INSERT OR IGNORE INTO operator_migrations (name) VALUES ('snapshot15-visible-functions');
-- Keine Nutzer/Testpersonen anlegen, keine Zahlung, Stadt/Birthday unveraendert.
