-- Snapshot 144 KI7 (9861-9870) Zielversion 2027.01.02-140.
-- Idempotent, nur Datei, NICHT live ausfuehren (Integrator).
-- Kein Seed hier: 50 Bots + 50 TEST-Dating seedet/loescht
-- weiter nur Haupt-Admin+Modus in der App, Zufallspasswort-
-- Rotation + Sessions loeschen macht der Seed-Code.
-- 9869: Kerntabellen falls fehlend (leere DB), Bestand nie
-- anfassen. support_bug_idempotency fehlte in Migrationen
-- (nur App-Heal) - Retry ohne sie duplizierte Meldungen.
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL DEFAULT '',email TEXT UNIQUE,
  password_hash TEXT,birthdate TEXT,city TEXT,email_verified_at TEXT,
  role TEXT NOT NULL DEFAULT 'user',is_admin INTEGER NOT NULL DEFAULT 0,
  is_main_admin INTEGER NOT NULL DEFAULT 0,
  admin_mode INTEGER NOT NULL DEFAULT 1,is_banned INTEGER NOT NULL DEFAULT 0,
  deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,
  ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT,
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  is_test_bot INTEGER NOT NULL DEFAULT 0,created_at TEXT,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL,idempotency_key TEXT NOT NULL
    CHECK(length(idempotency_key) BETWEEN 8 AND 100),
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- 9870: Fehlerdatei-Altformen ehrlich umkategorisieren
-- (143 liess fehler_liste/fehler_datei im Admin-Filter und
-- bug+Fehlerliste-Titel aus; Liste blieb leer/unauffindbar).
UPDATE support_bug_reports SET category='fehlerdatei'
WHERE lower(trim(category)) IN ('fehlerliste','fehler_datei',
  'fehler_liste','fehler-liste','fehler datei','fehler liste');
UPDATE support_bug_reports SET category='fehlerdatei'
WHERE category='bug'
  AND (title LIKE 'Fehlerdatei %' OR title='Fehlerliste (App)');
-- 9867: genau 1 Seed-Meldung je Bot auch im Altbestand
-- (aelteste bleibt), danach Unique-Index wie App-Heal 130.
DELETE FROM support_bug_idempotency WHERE report_id IN(
  SELECT b.id FROM support_bug_reports b
  WHERE b.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND EXISTS(SELECT 1 FROM support_bug_reports o
      WHERE o.user_id=b.user_id AND o.title=b.title AND o.id<b.id));
DELETE FROM support_bug_reports
WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
  AND EXISTS(SELECT 1 FROM support_bug_reports o
    WHERE o.user_id=support_bug_reports.user_id
      AND o.title=support_bug_reports.title
      AND o.id<support_bug_reports.id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_bot_seed130
  ON support_bug_reports(user_id,title)
  WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen';
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei144
  ON support_bug_reports(category,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_user144
  ON support_bug_reports(user_id,id DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot144-aufgaben-9861-9870');
