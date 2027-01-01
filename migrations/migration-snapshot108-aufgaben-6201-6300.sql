-- migration-snapshot108-aufgaben-6251-6260.sql
-- Snapshot 108 KI6 (6251-6260): Profil/Premium/Wallet/Shop/Admin/Support
-- Wallet: KEIN Guthaben wird angefasst (kein Floor/Schutz, kein
-- Auffuellen/Senken; alles benutzbar/tauschen bis exakt 0, nie
-- negativ sichern die Buchungs-Guards >=0 in app.js/legacy.js).
-- Premium nur Extras, Basis gratis, Echtgeld aus: keine Aenderung.
-- Admin nur exakt MrFlammenfurz + DB-Flag/Rang, Modus in DB
-- (users.admin_mode), versteckt: Trenner-Variante ist kein Admin.
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin');
-- Support: Alt-Schreibweisen kanonisch, Unbekanntes bleibt stehen
-- (Anzeige ehrlich 'unknown', nie Fake-'open'/'bug').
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
UPDATE support_bug_reports SET status=lower(trim(status))
 WHERE lower(trim(status)) IN ('open','reviewing','fixed','closed');
UPDATE support_bug_reports SET category=lower(trim(category))
 WHERE lower(trim(category)) IN
   ('bug','login','wallet','live','chat','spiele','profil','sonstiges');

-- migration-snapshot108-aufgaben-6261-6270.sql
-- Snapshot108 KI7 Aufgaben 6261-6270 (Backend/Bots/Support/Firewall)
-- Idempotent, keine Datenloeschung, keine Secrets. Laufzeit heilt
-- dieselben Objekte selbst (ensure*), Migration macht es explizit.
-- is_test_bot-Spalte: falls fehlend per Laufzeit-Compat (SQLite
-- kennt kein ADD COLUMN IF NOT EXISTS) - hier nur Tabellen/Indexe.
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

-- migration-snapshot108-aufgaben-6271-6280.sql
-- Snapshot 108 Aufgaben 6271-6280 (KI8 Voice/Standort/Router/Firewall)
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht.
-- Reine Code-Aenderung: Standort-Varianten ehrlich 410 (whereami-
-- Kommentar-Bug), Koordinaten-Scrubber (UTM/MGRS/Easting/lat1/
-- x_coord/location_name/exakte Distanz als Text), Voice-Varianten
-- Body-Kappe, kodierte Pfade 5-fach, Firewall XSS/SSRF, Touch-
-- flaechen >=44px, Animations-Queue strikt nacheinander.
-- Voice-only ausser Live/Spiele (dort Text ODER Voice), Standort
-- nur grob Dating/Swipe, exakte Koordinaten nie in Antworten.
-- Firewall-Tabellen idempotent wie Snapshot 107 (kein Wallet-/
-- Admin-/Bot-Seed hier, kein Floor).
CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts);
CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start);
