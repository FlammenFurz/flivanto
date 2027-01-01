-- migration-snapshot109-aufgaben-6361-6370.sql (Abschnitt in
-- migration-snapshot109-aufgaben-6301-6400.sql)
-- Snapshot 109 KI7 (6361-6370) Backend. Nur Datei, NICHT
-- ausgefuehrt/veroeffentlicht. Idempotent, keine Secrets,
-- keine Datenloeschung.
-- 6361 Registrierung: echter Fehlergrund (reason) + retryable/
-- retry_after_seconds/account_created statt pauschal 'Server
-- nicht erreichbar', Mail-Retry nur transient, Bestaetigungs-
-- Link meldet direkt an, Erfolg ehrlich mit Spam-Ordner-
-- Hinweis - reine Code-Aenderung (src/app.js).
-- 6362 Login E-Mail/Benutzername, Multi-Device - Code.
-- 6363 50 Test-Bots: seedet NUR Haupt-Admin MrFlammenfurz
-- (Admin-Modus an) per POST /api/admin/test-bots/seed, echt
-- DB-registriert, ausgedachte bestaetigte .invalid-Mail,
-- Passwort, oeffentlich als Bot erkennbar (is_test_bot +
-- Roboter-Anzeigename), einloggen/alles testen, jeder Bot
-- schreibt eine Support-Meldung, loeschbar nur Haupt-Admin,
-- Bots nie Dating (Seed loescht Alt-Dating-Profil, Dating-
-- Voice-Gate schliesst Bots beidseitig aus). Diese Migration
-- legt KEINE Bot-Zeilen an (Seed ausstehend, ehrlich).
-- users.is_test_bot heilt der Code per ALTER (SQLite kennt
-- kein ADD COLUMN IF NOT EXISTS), darum hier kein Verweis
-- auf die Spalte - die Migration laeuft auch auf Alt-DB.
-- 6364 Wallet: alles tauschen/ausgeben bis exakt 0, kein
-- Floor/Schutz, nie negativ (Buchungs-Guards >=0 im Code).
-- Diese Migration aendert KEINEN Wallet-Stand (kein UPDATE
-- auf wallets, kein Auffuellen/Senken).
-- 6365 Admin ueber DB, Haupt-Admin nur exakt MrFlammenfurz
-- + DB-Flag/Rang, versteckt, Admin-Modus in DB
-- (users.admin_mode). Fremder DB-Admin max. Moderator:
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin');
-- Kein Admin wird hier vergeben, kein Modus gesetzt.
-- 6366 Support/Bug-Reports Backend (eigene Liste + Admin-
-- Liste/Status/Loeschen nur Haupt-Admin mit Modus an):
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC);
-- Alt-Schreibweisen kanonisch, Unbekanntes bleibt stehen
-- (Anzeige ehrlich 'unknown', nie Fake-'open'/'bug'):
UPDATE support_bug_reports SET status='open'
 WHERE lower(trim(status)) IN ('offen','new');
UPDATE support_bug_reports SET status='reviewing'
 WHERE lower(trim(status)) IN
   ('pending','in_progress','in-progress','in progress','in_review');
UPDATE support_bug_reports SET status='fixed'
 WHERE lower(trim(status)) IN ('done','resolved','behoben');
UPDATE support_bug_reports SET status='closed'
 WHERE lower(trim(status))='geschlossen';
UPDATE support_bug_reports SET category='profil'
 WHERE lower(trim(category))='profile';
UPDATE support_bug_reports SET category='spiele'
 WHERE lower(trim(category)) IN ('games','game');
UPDATE support_bug_reports SET category='wallet'
 WHERE lower(trim(category)) IN ('shop','guthaben');
UPDATE support_bug_reports SET category='login'
 WHERE lower(trim(category)) IN ('anmeldung','konto','account');
UPDATE support_bug_reports SET category='bug'
 WHERE lower(trim(category))='fehler';
UPDATE support_bug_reports SET category='sonstiges'
 WHERE lower(trim(category)) IN ('other','sonstige');
-- 6367 Schema-Probe D1-sicher (1 sqlite_master-Probe, gesund
-- 0 Writes, kein Ensure-Sturm), ehrlich 503 retryable - Code.
-- 6368 Voice-only serverseitig ausser Live/Spiele - Code.
-- 6369 Diese Migration idempotent (IF NOT EXISTS + Updates,
-- die beim zweiten Lauf nichts mehr aendern).
-- 6370 Tests lokal (node --check + Logik-Checks), D1/Seed
-- ausstehend ehrlich - nichts davon hier ausgefuehrt.
