-- Flivanto Snapshot 113, Aufgaben 6701-6800, Version 2027.01.01-109, Auto-Live-Status zuerst
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent
-- (CREATE IF NOT EXISTS + Updates, die beim zweiten Lauf nichts
-- mehr aendern), D1-sicher (kein PRAGMA, kein ADD COLUMN ohne
-- IF NOT EXISTS - SQLite kennt das nicht, Spalten heilt der
-- Code per sqlite_master-Probe), keine Secrets, keine
-- Datenloeschung, kein Wallet-Stand wird angefasst.
-- Wallet: alles bis 0, kein Schutz/Floor, nie negativ,
-- Ueberziehung ehrlich ablehnen (Code, keine DB-Aenderung).

-- ===== Abschnitt 6661-6670 (KI7 Backend) =====
-- 6661: 50 Test-Bots seedet NUR Haupt-Admin MrFlammenfurz
-- (Admin-Modus an) per POST /api/admin/test-bots/seed, echt
-- DB-registriert, ausgedachte bestaetigte .invalid-Mail,
-- Passwort als Bot erkennbar, oeffentlich is_test_bot +
-- Roboter-Anzeigename, einloggen/alles testen, jeder Bot eine
-- Support-Meldung (Seed meldet Erfolg nur mit Meldung in DB),
-- loeschbar nur Haupt-Admin, Bots nie Dating. Diese Migration
-- legt KEINE Bot-Zeilen an (Seed ausstehend, ehrlich).
-- 6664: Admin versteckt, Modus in DB, nur exakt MrFlammenfurz
-- ist Haupt-Admin, Modus-Schalter nur er, nie ausgesperrt/
-- Strike/Ban (Code). Fremder DB-Admin max. Moderator, kein
-- Admin wird vergeben:
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin');
-- Kein Modus wird hier gesetzt, Haupt-Admin bleibt unberuehrt.
-- 6662: Support/Bug-Reports (schreiben + eigene Liste;
-- Admin-Liste/Status/Kategorie/Zaehler/Loeschen nur
-- Haupt-Admin mit Modus an):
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
-- 6665: Dating-Match-Chat (Voice-only) + Anruf-Signalisierung,
-- nur nach Match, Bots nie, Standort grob nur Swipe,
-- Koordinaten nie in Antworten (Code). Tabellen nur anlegen,
-- wenn sie fehlen; vorhandene Alt-Tabellen heilt der Code
-- (fehlende Spalten per Probe+ALTER), hier kein Verweis auf
-- Spalten, die in einer Alt-DB fehlen koennten:
CREATE TABLE IF NOT EXISTS matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,UNIQUE(user_a_id,user_b_id));
CREATE TABLE IF NOT EXISTS dating_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL,sender_id INTEGER NOT NULL,
  receiver_id INTEGER NOT NULL,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT,audio_hash TEXT,read_at TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match
  ON dating_voice_messages(match_id,id);
CREATE TABLE IF NOT EXISTS dating_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL,sender_id INTEGER NOT NULL,
  receiver_id INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN
    ('ring','offer','answer','ice','accept','decline','hangup','ended')),
  call_id TEXT NOT NULL,payload TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_call_match
  ON dating_call_signals(match_id,id);
-- 6666: YouTube-Routen ehrlich entfernt/410 inkl.
-- Vorlagen/Filter (Code in src/app.js). Gespeicherte
-- YouTube-Daten werden hier NICHT geloescht (keine
-- Datenloeschung ohne ausdruecklichen Auftrag).
-- 6663/6667/6669: Wallet bis 0, Registrierung ehrlicher
-- Grund+Retry, Bestaetigung direkt eingeloggt, nur
-- Ich-bin-kein-Roboter, 18-120, Multi-Device, Fehler
-- reason/retryable ehrlich 503 statt Interner Fehler:
-- Code in src/app.js, keine DB-Aenderung.
-- 6668: Version 2027.01.01-108 (Kommentar + Health-Feld).
-- 6670: Tests lokal (Node-Mocks, 50 Bot-Logins simuliert,
-- SQL 2x SQLite idempotent), D1/Seed/Veroeffentlichung
-- ausstehend ehrlich.
SELECT 1;
