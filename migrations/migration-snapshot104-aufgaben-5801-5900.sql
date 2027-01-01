-- Snapshot 104 Aufgaben 5801-5900 (Version 2027.01.01-100)
-- KI7 Backend: 50 Test-Bots (TestBot1..50, ausgedachte bestaetigte
-- E-Mail testbotN@flivanto-test.invalid, Passwort als Bot erkennbar,
-- is_test_bot=1, nie Admin), Support/Bug-Reports, Login/Admin/DB/
-- Premium/Wallet/Firewall. App-Code heilt Tabellen/Spalten selbst
-- und seedet Bots nur per Haupt-Admin (POST /api/admin/test-bots/seed
-- {count:1-50}, Standard 50) - hier bewusst KEINE Bot-Zeilen und
-- kein Wallet-Stand geaendert (Wallet frei, kein Floor/Auffuellen).
-- Migration idempotent.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC);
-- users.is_test_bot wird vom App-Code per ALTER geheilt (SQLite
-- kennt kein ADD COLUMN IF NOT EXISTS).
