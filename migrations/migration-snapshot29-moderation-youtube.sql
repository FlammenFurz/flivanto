-- Snapshot 29: YouTube-Sperre, Verwarnungen/Strikes, Home ohne Videos.
-- Idempotent, Wallet nur MAX-anhebend, keine Nutzer/Testpersonen.
-- users.suspended_until + users.suspension_kind legt die API selbst an
-- (PRAGMA-Check), SQLite/D1 kennt kein ADD COLUMN IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS moderation_warnings (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,source TEXT NOT NULL DEFAULT 'youtube',status TEXT NOT NULL DEFAULT 'active',seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,expires_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_mod_warn_user ON moderation_warnings(user_id,status,id DESC);
CREATE TABLE IF NOT EXISTS moderation_strikes (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,days INTEGER,permanent INTEGER NOT NULL DEFAULT 0,until TEXT,revoked_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_mod_strike_user ON moderation_strikes(user_id,id DESC);
CREATE TABLE IF NOT EXISTS moderation_events (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,category TEXT,action TEXT NOT NULL,source TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS moderation_appeals (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,text TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT);
CREATE TABLE IF NOT EXISTS youtube_saved (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id TEXT NOT NULL CHECK(length(video_id)=11),title TEXT,author TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id));
CREATE TABLE IF NOT EXISTS operator_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz')
   AND (coins<6711409396 OR diamonds<55500000000);
INSERT OR IGNORE INTO operator_migrations(name) VALUES('snapshot29-moderation-youtube');
