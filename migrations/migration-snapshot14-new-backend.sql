-- Snapshot 14: neue Konto-API auf bestehender D1.
-- Router legt diese Tabellen/Spalten auch idempotent zur Laufzeit an;
-- diese Datei ist die dokumentierte, einmalige Operator-Migration.
CREATE TABLE IF NOT EXISTS email_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,purpose TEXT NOT NULL CHECK(purpose IN ('verify','password_reset')),token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id,purpose);
CREATE TABLE IF NOT EXISTS rate_limits (bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS wallet_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user ON wallet_transactions(user_id,id DESC);
CREATE TABLE IF NOT EXISTS admin_audit (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_admin_audit_id ON admin_audit(id DESC);
-- Spalten users.is_main_admin/show_city/show_distance/visibility/ban_reason/updated_at,
-- sessions.user_agent/last_seen_at, reports.target_*, profiles.activity_read_at:
-- nur hinzufuegen, wenn sie fehlen (Router prueft per PRAGMA, SQLite kennt kein ADD COLUMN IF NOT EXISTS).
-- Wallet-Grenze Haupt-Admin niemals senken; keine Nutzer/Testpersonen anlegen.
