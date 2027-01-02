-- Snapshot 145 KI7 (9961-9970) Zielversion 2027.01.02-141.
-- Idempotent, nur Datei, NICHT live ausfuehren und -141
-- NICHT veroeffentlichen (Integrator entscheidet).
-- Kein Seed hier: 50 Bots + 50 TEST-Dating seedet/loescht
-- weiter nur Haupt-Admin+Modus in der App, Zufallspasswort-
-- Rotation + Sessions loeschen macht der Seed-Code.
-- Keine Passwoerter/private Inhalte in dieser Datei.
-- 9969: Kerntabellen falls fehlend (leere DB), Bestand nie
-- anfassen ausser den Bereinigungen unten.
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
-- 9963/9970: Fehlerdatei-Altformen ehrlich umkategorisieren.
-- 144 kannte nur fehler_liste etc. und Titel 'Fehlerdatei '/
-- 'Fehlerliste (App)'; klein/ohne (App)/errorlog/Kopf in der
-- Beschreibung lag als bug/login roh und fehlte im Filter.
UPDATE support_bug_reports SET category='fehlerdatei'
WHERE lower(trim(category)) IN ('fehlerliste','fehler_datei',
  'fehler_liste','fehler-liste','fehler-datei','fehler datei',
  'fehler liste','errorlog','error_log','error-log',
  'fehlerlog','fehler_log','fehler-log')
  OR lower(trim(title)) LIKE 'fehlerdatei%'
  OR lower(trim(title)) LIKE 'fehlerliste%'
  OR lower(trim(title)) LIKE 'flivanto fehlerdatei%'
  OR lower(trim(title)) LIKE 'flivanto fehlerliste%'
  OR lower(trim(description)) LIKE 'flivanto fehlerdatei%'
  OR description LIKE '%' || char(10)
    || 'Keine Passwörter, keine privaten Inhalte.%';
-- 9964: platform/app_version waren Freitext und konnten
-- Passwort/Mail/Telefon an jedem Scrub vorbei in DB/Anzeige
-- tragen. Nur echte App-Formen bleiben (Frontend Android/
-- iOS/Web, profil-vNN, Bot bot+Version), Rest wird NULL.
UPDATE support_bug_reports SET platform=
  CASE lower(trim(platform))
    WHEN 'android' THEN 'Android' WHEN 'ios' THEN 'iOS'
    WHEN 'web' THEN 'Web' WHEN 'bot' THEN 'bot'
    ELSE platform END
WHERE platform IS NOT NULL;
UPDATE support_bug_reports SET platform=NULL
WHERE platform IS NOT NULL
  AND platform NOT IN ('Android','iOS','Web','bot')
  AND platform NOT GLOB 'Android [0-9]*x[0-9]* online'
  AND platform NOT GLOB 'Android [0-9]*x[0-9]* offline'
  AND platform NOT GLOB 'iOS [0-9]*x[0-9]* online'
  AND platform NOT GLOB 'iOS [0-9]*x[0-9]* offline'
  AND platform NOT GLOB 'Web [0-9]*x[0-9]* online'
  AND platform NOT GLOB 'Web [0-9]*x[0-9]* offline';
UPDATE support_bug_reports SET app_version=NULL
WHERE app_version IS NOT NULL
  AND NOT (
    (app_version GLOB 'profil-v[0-9]*'
      AND substr(app_version,9) NOT GLOB '*[^0-9]*')
    OR (app_version GLOB
        '[0-9][0-9][0-9][0-9].[0-9][0-9].[0-9][0-9]-[0-9]*'
      AND substr(app_version,12) NOT GLOB '*[^0-9]*')
    OR (app_version NOT GLOB '*[^0-9.]*'
      AND app_version GLOB '[0-9]*.[0-9]*'
      AND app_version NOT GLOB '*..*')
    OR (app_version GLOB 'v[0-9]*'
      AND substr(app_version,2) NOT GLOB '*[^0-9.]*'
      AND substr(app_version,2) GLOB '[0-9]*.[0-9]*'));
-- 9966: exakte Test-Bots (Flag + TestBot1..50 + .invalid-
-- Mail) auch im Altbestand klar erkennbar und nie Admin/
-- Standort/Dating-Fake-Mensch. Echte Konten (Name/Mail/
-- Flag stimmt nicht exakt) werden nie angefasst. Passwort-
-- Hash bleibt unveraendert (Rotation nur per Seed).
UPDATE users SET
  display_name='🤖 Test-Bot '
    || CAST(substr(trim(username),8) AS INTEGER),
  bio=NULL,avatar_url=NULL,city='Bot-Stadt',
  visibility='public',show_city=0,show_distance=0,
  role='user',is_admin=0,is_main_admin=0,admin_mode=0,
  email_verified_at=COALESCE(email_verified_at,CURRENT_TIMESTAMP)
WHERE (CAST(is_test_bot AS REAL)>0
    OR lower(trim(CAST(is_test_bot AS TEXT))) IN
      ('true','yes','ja','on','an','enabled','aktiv','y',
       'active','wahr','t'))
  AND lower(trim(username)) GLOB 'testbot[0-9]*'
  AND substr(trim(username),8) NOT GLOB '*[^0-9]*'
  AND CAST(substr(trim(username),8) AS INTEGER) BETWEEN 1 AND 50
  AND lower(trim(username))='testbot'
    || CAST(substr(trim(username),8) AS INTEGER)
  AND lower(trim(COALESCE(email,'')))='testbot'
    || CAST(substr(trim(username),8) AS INTEGER)
    || '@flivanto-test.invalid';
-- 9967: genau 1 Seed-Meldung je Bot auch im Altbestand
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
-- 9968: Idempotenz-Claim ohne Meldung (Alt-Crash) blockierte
-- jeden Retry fuer immer als already_deleted. Nur NULL-
-- Claims weg; Claims geloeschter Meldungen bleiben (kein
-- Wiederauferstehen geloeschter Spam-Meldungen per Retry).
DELETE FROM support_bug_idempotency WHERE report_id IS NULL;
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei145
  ON support_bug_reports(category,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_user145
  ON support_bug_reports(user_id,id DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot145-aufgaben-9961-9970');
