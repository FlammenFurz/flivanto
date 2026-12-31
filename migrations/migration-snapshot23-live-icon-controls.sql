-- Snapshot 23: Live-Steuerung nur kleine runde Symbole ohne Text.
-- Reines Frontend (live/index.html, live/live.css, live/live.js),
-- keine Schema-Aenderung noetig. Diese Datei ist idempotent, darf
-- mehrfach laufen, senkt nie ein Guthaben und legt keine
-- Nutzer/Testpersonen an.
CREATE TABLE IF NOT EXISTS operator_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Wallet-Grenze Haupt-Admin nur anhebend per MAX(...), nie senken:
-- Coins mind. 6711409396, Diamanten mind. 55500000000.
UPDATE wallets
   SET coins=MAX(coins,6711409396),
       diamonds=MAX(diamonds,55500000000),
       updated_at=CURRENT_TIMESTAMP
 WHERE user_id=(SELECT id FROM users
                 WHERE lower(username)='mrflammenfurz'
                   AND email_verified_at IS NOT NULL
                   AND is_admin=1);
INSERT OR IGNORE INTO operator_migrations (name) VALUES ('snapshot23-live-icon-controls');
-- Keine Zahlung, Stadt/Birthday unveraendert.
