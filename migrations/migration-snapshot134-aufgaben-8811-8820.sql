-- Migration Snapshot134 KI2 Aufgaben 8811-8820, Version 2027.01.01-130.
-- 50 🤖 TEST-Dating-Profile NUR Haupt-Admin (MrFlammenfurz/superadmin,
-- Admin-Modus an). Eigene Tabellen: nie im echten Swipe/Match/Suche/
-- Zaehlern normaler Nutzer, Bots sonst nie Dating. Keine echten
-- Fotos/Personen (Initialen-Avatar im Code). Idempotent.
-- KEINE Seed-Zeilen: Seeden/Loeschen nur Haupt-Admin in der App
-- (POST /api/admin/dating-test/seed|delete). Fehlende Spalten an
-- Alt-Tabellen heilt der Code (SQLite kann kein bedingtes ALTER).
CREATE TABLE IF NOT EXISTS dating_test_profiles(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slot INTEGER NOT NULL UNIQUE CHECK(slot BETWEEN 1 AND 50),
  display_name TEXT NOT NULL CHECK(display_name LIKE '🤖 TEST%'),
  initials TEXT NOT NULL,
  avatar_hue INTEGER NOT NULL DEFAULT 320 CHECK(avatar_hue BETWEEN 0 AND 359),
  age INTEGER NOT NULL CHECK(age BETWEEN 18 AND 120),
  gender TEXT NOT NULL CHECK(gender IN ('weiblich','männlich','divers')),
  city TEXT NOT NULL DEFAULT 'Test-Stadt',
  distance_km INTEGER NOT NULL DEFAULT 5 CHECK(distance_km BETWEEN 0 AND 100),
  bio TEXT NOT NULL,interests TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_swipes(
  admin_id INTEGER NOT NULL,profile_id INTEGER NOT NULL,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(admin_id,profile_id),CHECK(super_like=0 OR liked=1));
CREATE TABLE IF NOT EXISTS dating_test_matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,admin_id INTEGER NOT NULL,
  profile_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
  UNIQUE(admin_id,profile_id));
CREATE TABLE IF NOT EXISTS dating_test_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL CHECK(sender IN ('admin','test')),
  kind TEXT NOT NULL DEFAULT 'text' CHECK(kind IN ('text','voice')),
  body TEXT NOT NULL DEFAULT '',mime TEXT,data_base64 TEXT,
  duration_ms INTEGER,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL CHECK(sender IN ('admin','test')),
  kind TEXT NOT NULL CHECK(kind IN
    ('ring','offer','answer','ice','accept','decline','hangup','ended')),
  call_id TEXT NOT NULL,payload TEXT,
  media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Dubletten je Slot (Alt-DB ohne Unique) vor Index entfernen.
DELETE FROM dating_test_profiles
 WHERE EXISTS(SELECT 1 FROM dating_test_profiles o
   WHERE o.slot=dating_test_profiles.slot
     AND o.rowid<dating_test_profiles.rowid);
-- Unbeschriftete/ungueltige TEST-Zeilen nie anzeigen: weg (Kinder zuerst).
DELETE FROM dating_test_call_signals WHERE match_id IN
  (SELECT m.id FROM dating_test_matches m
   JOIN dating_test_profiles p ON p.id=m.profile_id
   WHERE p.slot NOT BETWEEN 1 AND 50
      OR p.display_name NOT LIKE '🤖 TEST%');
DELETE FROM dating_test_messages WHERE match_id IN
  (SELECT m.id FROM dating_test_matches m
   JOIN dating_test_profiles p ON p.id=m.profile_id
   WHERE p.slot NOT BETWEEN 1 AND 50
      OR p.display_name NOT LIKE '🤖 TEST%');
DELETE FROM dating_test_matches WHERE profile_id IN
  (SELECT id FROM dating_test_profiles
   WHERE slot NOT BETWEEN 1 AND 50
      OR display_name NOT LIKE '🤖 TEST%');
DELETE FROM dating_test_swipes WHERE profile_id IN
  (SELECT id FROM dating_test_profiles
   WHERE slot NOT BETWEEN 1 AND 50
      OR display_name NOT LIKE '🤖 TEST%');
DELETE FROM dating_test_profiles
 WHERE slot NOT BETWEEN 1 AND 50
    OR display_name NOT LIKE '🤖 TEST%';
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_test_slot133
  ON dating_test_profiles(slot);
CREATE INDEX IF NOT EXISTS idx_dating_test_match133
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg133
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal133
  ON dating_test_call_signals(match_id,id);
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile133_ins
BEFORE INSERT ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile133_upd
BEFORE UPDATE ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid133'); END;
