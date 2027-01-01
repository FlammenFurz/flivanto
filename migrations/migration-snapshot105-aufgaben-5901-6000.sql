-- Snapshot 105 Aufgaben 5901-6000 (KI7 Backend 5961-5970)
-- 'Interner Fehler' Live/Freunde/Profil: App-Code heilt jetzt per
-- EINER Schema-Probe (sqlite_master), gesund 0 Writes, statt
-- dutzender Einzel-Queries + Heal-Writes je kaltem Request
-- (D1-/Subrequest-Limit). Diese Migration ist nur die statische
-- Entsprechung und idempotent; sie aendert KEINEN Wallet-Stand
-- (Wallet frei bis 0, kein Floor/Auffuellen), legt KEINE Bot-
-- Zeilen an (50 Test-Bots seedet nur der Haupt-Admin per
-- POST /api/admin/test-bots/seed, loeschbar per
-- POST /api/admin/test-bots/delete) und vergibt keinen Admin
-- (Admin nur MrFlammenfurz, Modus ueber DB).
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC);
CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts);
CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start);
-- users.is_test_bot + fehlende Spalten/Unique-Indizes heilt der
-- App-Code per ALTER/Dedupe (SQLite kennt kein ADD COLUMN
-- IF NOT EXISTS); Unique-Indizes hier bewusst nicht, weil
-- Alt-Duplikate erst der Code zusammenfuehrt.
