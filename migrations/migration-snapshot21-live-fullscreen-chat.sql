-- Snapshot 21: Live-Vollbild, Livechat-Overlay, Host/Gaeste-Raster,
-- Multigast-Layouts, schneller Live-Start (Plus -> LIVE -> Titel -> Start).
-- Backend-Zusatz nur lesend: host_avatar_url, host_following_by_me und
-- avatar_url in Live-Chat-Nachrichten (users.avatar_url + follows existieren
-- bereits). Kein Schema-Wechsel noetig. Diese Migration ist idempotent und
-- darf mehrfach laufen; sie senkt nie ein Guthaben.
CREATE TABLE IF NOT EXISTS follows (follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(follower_id,following_id),CHECK(follower_id<>following_id));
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
INSERT OR IGNORE INTO operator_migrations (name) VALUES ('snapshot21-live-fullscreen-chat');
-- Keine Nutzer/Testpersonen anlegen, keine Zahlung, Stadt/Birthday unveraendert.
