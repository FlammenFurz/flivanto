-- Flivanto Snapshot 111, Aufgaben 6501-6600
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent.
-- Wallet: kein Stand angefasst, alles bis 0, kein Floor/Schutz.

-- ===== Abschnitt 6561-6570 =====
-- Snapshot 111 KI7 (6561-6570) Backend/Login/Registrierung/
-- 50 Test-Bots/Wallet/Admin/Support. Nur Datei, NICHT
-- ausgefuehrt/veroeffentlicht. Idempotent, D1-sicher (kein
-- PRAGMA-Gate, nur CREATE IF NOT EXISTS + Updates, die beim
-- zweiten Lauf nichts mehr aendern), keine Secrets, keine
-- Datenloeschung, kein Wallet-Stand wird angefasst.
-- 6561-6564: 50 Test-Bots seedet NUR Haupt-Admin MrFlammenfurz
-- (Admin-Modus an) per POST /api/admin/test-bots/seed, echt
-- DB-registriert, ausgedachte bestaetigte .invalid-Mail,
-- Passwort als Bot erkennbar, oeffentlich is_test_bot +
-- Roboter-Anzeigename, einloggen/alles testen, jeder Bot eine
-- Support-Meldung, loeschbar nur Haupt-Admin, Bots nie Dating.
-- Diese Migration legt KEINE Bot-Zeilen an (Seed ausstehend,
-- ehrlich). users.is_test_bot heilt der Code per
-- sqlite_master-Probe + ALTER (SQLite kennt kein ADD COLUMN
-- IF NOT EXISTS), darum hier kein Verweis auf die Spalte.
-- 6565 Admin versteckt, Modus in DB, nur exakt MrFlammenfurz
-- ist Haupt-Admin und wird nie ausgesperrt (Code). Fremder
-- DB-Admin max. Moderator, kein Admin wird vergeben:
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin');
-- Kein Modus wird hier gesetzt, Haupt-Admin bleibt unberuehrt.
-- 6563/6568 Support/Bug-Reports (schreiben + eigene Liste;
-- Admin-Liste/Status/Loeschen nur Haupt-Admin mit Modus an):
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status
  ON support_bug_reports(status,id DESC);
-- Alt-Schreibweisen kanonisch wie Code, Unbekanntes bleibt
-- stehen (Anzeige ehrlich 'unknown', nie Fake-'open'/'bug'):
UPDATE support_bug_reports SET status='open'
 WHERE lower(trim(status)) IN ('offen','new','neu');
UPDATE support_bug_reports SET status='reviewing'
 WHERE lower(trim(status)) IN
   ('pending','in_progress','in-progress','in progress','in_review',
    'in_bearbeitung','in bearbeitung','wird_geprueft','wird geprüft',
    'in_pruefung','in prüfung','pending_review','awaiting_review');
UPDATE support_bug_reports SET status='fixed'
 WHERE lower(trim(status)) IN
   ('done','resolved','behoben','erledigt','fertig');
UPDATE support_bug_reports SET status='closed'
 WHERE lower(trim(status)) IN ('geschlossen','abgeschlossen');
UPDATE support_bug_reports SET category='wallet'
 WHERE lower(trim(category)) IN
   ('shop','guthaben','premium','abo','zahlung','payment','wallet_shop');
UPDATE support_bug_reports SET category='chat'
 WHERE lower(trim(category)) IN ('dating','chats');
UPDATE support_bug_reports SET category='bug'
 WHERE lower(trim(category)) IN ('fehler','fehlerbericht');
UPDATE support_bug_reports SET category='spiele'
 WHERE lower(trim(category)) IN ('games','game','spiel');
UPDATE support_bug_reports SET category='live'
 WHERE lower(trim(category))='lives';
UPDATE support_bug_reports SET category='profil'
 WHERE lower(trim(category))='profile';
UPDATE support_bug_reports SET category='login'
 WHERE lower(trim(category)) IN
   ('anmeldung','konto','account','anmeldung_konto');
UPDATE support_bug_reports SET category='sonstiges'
 WHERE lower(trim(category)) IN ('other','sonstige');
-- 6566/6567 Login/Registrierung echter Grund + Retry
-- (reason/retryable an jeder Fehlerantwort) und 6569 Wallet
-- alles bis 0: Code in src/app.js, keine DB-Aenderung.
-- 6570 Tests lokal (Node-Mocks, 100 Runden), D1/Seed/
-- Veroeffentlichung ausstehend ehrlich.
SELECT 1;
