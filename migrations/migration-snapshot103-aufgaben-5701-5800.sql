-- Snapshot 103 Aufgaben 5701-5800
-- Backend-down-Fix: Compat heilt Kern-Spalten, sperrt nie pauschal.
-- Support/Bug-Reports + Test-Bots (ausgedachte bestaetigte E-Mail
-- @flivanto-test.invalid, Passwort als Bot erkennbar, is_test_bot).
-- App-Code heilt Tabellen/Spalten selbst; Migration idempotent.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC);
-- users.is_test_bot wird vom App-Code per ALTER geheilt (SQLite
-- kennt kein ADD COLUMN IF NOT EXISTS), hier bewusst kein Stand
-- geaendert, Wallet ohne Schutz/Floor, kein Auto-Auffuellen.
