-- Flivanto Snapshot 110, Aufgaben 6401-6500, Version 2027.01.01-106
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent.
-- Wallet: kein Stand angefasst, alles bis 0, kein Floor/Schutz.

-- ===== Abschnitt 6451-6460 =====
-- Snapshot 110 KI6 (6451-6460): Profil/Premium/Wallet/Shop/Admin/Support
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent.
-- Wallet (6453): KEIN Stand wird angefasst - kein Floor/Schutz,
-- kein Auffuellen/Senken. Alle Coins+Diamanten benutzen/tauschen
-- bis exakt 0, nie negativ sichern die Buchungs-Guards >=0.
-- Premium (6455/6459): nur Extras, Basis gratis, Echtgeld aus.
-- Admin (6456): nur exakt MrFlammenfurz + DB-Flag/Rang, versteckt,
-- kein Badge, Admin-Modus-Schalter nur eigenes Konto (DB).
-- Fremder DB-Admin max. Moderator, kein Admin wird vergeben:
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin',
      'chiefadmin','systemadmin','sysadmin','owner','founder');
-- Support (6457/6458): Alt-Aliase kanonisch wie FE+BE,
-- Unbekanntes bleibt stehen (Anzeige ehrlich 'unknown'):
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
UPDATE support_bug_reports SET status=lower(trim(status))
 WHERE lower(trim(status)) IN ('open','reviewing','fixed','closed');
UPDATE support_bug_reports SET category=lower(trim(category))
 WHERE lower(trim(category)) IN
   ('bug','login','wallet','live','chat','spiele','profil','sonstiges');

-- ===== Abschnitt 6461-6470 =====
-- migration-snapshot110-aufgaben-6461-6470.sql
-- Snapshot 110 KI7 (6461-6470) Backend/DB/Firewall/50 Bots.
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent,
-- D1-sicher (kein PRAGMA-Gate, nur CREATE IF NOT EXISTS +
-- Updates, die beim zweiten Lauf nichts mehr aendern),
-- keine Secrets, keine Datenloeschung, kein Wallet-Stand
-- wird angefasst (kein UPDATE auf wallets).
-- 6461-6464: 50 Test-Bots seedet NUR Haupt-Admin MrFlammenfurz
-- (Admin-Modus an) per POST /api/admin/test-bots/seed, echt
-- DB-registriert, ausgedachte bestaetigte .invalid-Mail,
-- Passwort, oeffentlich als Bot erkennbar (is_test_bot +
-- Roboter-Anzeigename), einloggen/alles testen, jeder Bot
-- eine Support-Meldung, loeschbar nur Haupt-Admin, Bots nie
-- Dating (Seed loest Alt-Matches/-Swipes/-Prefs auf, 110).
-- Diese Migration legt KEINE Bot-Zeilen an (Seed ausstehend,
-- ehrlich). users.is_test_bot heilt der Code per
-- sqlite_master-Probe + ALTER (SQLite kennt kein ADD COLUMN
-- IF NOT EXISTS), darum hier kein Verweis auf die Spalte -
-- die Migration laeuft auch auf Alt-DB ohne die Spalte.
-- 6465 Firewall: Tabellen unten, nur IP-Hash, nie rohe IP;
-- Haupt-Admin wird nie ausgesperrt (Code, src/firewall.js).
-- 6466/6467 Registrierung/Login Fehler ehrlich + Retry: Code.
-- Fremder DB-Admin max. Moderator (nur exakt MrFlammenfurz
-- ist Haupt-Admin, versteckt, Modus in DB):
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin');
-- Kein Admin wird hier vergeben, kein Modus gesetzt.
-- 6463 Support/Bug-Reports (eigene Liste + Admin-Liste/
-- Status/Loeschen nur Haupt-Admin mit Modus an):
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
-- 6465 Firewall-Tabellen (nur Hash, keine rohe IP):
CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts);
CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start);
-- 6468 D1-sicher: kein PRAGMA-Gate in dieser Datei.
-- 6469/6470 Tests lokal (node --check + Endpunkt-Tests mit
-- 50 Bots, 100 Runden), D1/Seed ausstehend ehrlich.

-- ===== Abschnitt 6481-6490 =====
-- migration-snapshot110-aufgaben-6481-6490.sql (Abschnitt fuer
-- Snapshot 110, KI9 Moderation/Legacy/Sicherheit)
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent,
-- keine Secrets, keine Datenloeschung, kein Suchtext.
-- 6481-6487 Moderation (src/moderation.js, Code): u18/under-18,
-- young-teen, Kompakt-Alter 14f/f14/14y, Spanne 14-17, secret/
-- private/send/dm/chat + Kind, erotisch/erotic bei Minder-
-- jaehrigen = CSAM sofort permanent; einzelnes Schule/Arzt/
-- Gesundheit-Wort waescht Minderjaehrig+Sex/Nackt nur noch zu
-- Block (Aufklaerung/Untersuchung/Beratung/Doku frei); jihad/
-- terror + Propaganda/Rekrutierung/Anleitung und Anschlag/
-- School-Shooting + Planen/Anleitung = Warnung Extremismus.
-- Kern unveraendert: Warnung 1/2, 3. Strike 1->7->30->
-- permanent, CSAM permanent+Sessions, Haupt-Admin nie
-- Strike/Ban (Inhalt blockiert), Bots kein Strike/nie Dating,
-- Melder nie bestraft, nur Kategorie/Quelle als Enum.
-- 6488-6489 Legacy (src/legacy.js, Code): Voice-only-Varianten
-- ehrlich voice_only statt 404, Bot in eigener Ansicht
-- erkennbar (is_test_bot), Dating fuer Bots weiter aus.
-- 6490 Diese Migration: nur Tabellen/Indexe sichern, die der
-- Code ohnehin per ensureModeration anlegt (Alt-DB-Heilung).
-- youtube_search_cache speichert nur gesalzenen Hash (qhash)
-- + Ergebnisse, NIE den Suchtext; moderation_events nur Enum.
CREATE TABLE IF NOT EXISTS moderation_events(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,
  category TEXT,action TEXT NOT NULL,source TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_mod_events_user
  ON moderation_events(user_id,id DESC);
CREATE TABLE IF NOT EXISTS youtube_search_cache(
  qhash TEXT PRIMARY KEY,results TEXT NOT NULL,
  created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_yt_cache_created
  ON youtube_search_cache(created_at);
-- Kein UPDATE/DELETE auf Nutzer/Wallet/Warnungen/Strikes,
-- kein Admin/Bot wird hier vergeben oder gesperrt.

-- ===== Abschnitt 6491-6500 =====
-- migration-snapshot110-aufgaben-6491-6500.sql (Abschnitt in
-- migration-snapshot110-aufgaben-6401-6500.sql)
-- Snapshot 110 KI10 (6491-6500) YouTube/Create/Feed/Audit.
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent,
-- keine Secrets, keine Datenloeschung, keine Schema-Aenderung:
-- 6491 YouTube in App (nocookie-Embed, Check vor Play) - Code.
-- 6492 Ohne YOUTUBE_API_KEY ehrlich youtube_key_missing - Code,
--      kein Key in DB/Datei, Suche taeuscht nichts vor.
-- 6493 Keine Vorlagen/Filter/Effekte/Gesichtsfilter bei
--      YouTube: Router 410 auch fuer Varianten
--      (face-filters/gesichtsfilter/templates.json u. a.).
-- 6494 Mini-Player Tab-uebergreifend in der Shell - Code.
-- 6495 Live (anschauen/starten) stoppt Mini-Player - Code,
--      Lobby allein stoppt nicht.
-- 6496 Kein eigener Upload: Router 503 upload_disabled, auch
--      youtube/upload und youtube/video-upload.
-- 6497 Feed/Home-Karten geprueft - Code, keine DB-Aenderung.
-- 6498 Version/News-Entwurf Snapshot 110 - Integrator bumpt
--      Version/?v=/APK/Logo, hier nichts behauptet.
-- 6499 Keine Tofu-Glyphen in YT/Create/Feed/Mini-Player.
-- 6500 Keine toten Links (HTML/Manifest/SW/API-Routen).
SELECT 1;

