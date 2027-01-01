-- Snapshot 135 (KI3, 8921-8930): 50 🤖 TEST-Dating-Profile
-- nur Haupt-Admin+Modus (Code-Gate, sonst 404), eigene
-- Tabellen, nie im echten Dating/Swipe/Match/Chat normaler
-- Nutzer, bestehende 50 Test-Bots bleiben nie Dating.
-- Keine echten Personen/Fotos (Initialen-Avatar im Code).
-- Seed/Loeschen nur Haupt-Admin per API, idempotent.
-- Diese Migration legt KEINE Profile an (Seed per API).
-- Idempotent (2x OK). NICHT live ausfuehren (nur Datei,
-- Integrator entscheidet). Voraussetzung: users-Kernspalten
-- (Code heilt sie); Alt-dating_test_*-Spalten heilt der Code
-- beim ersten Zugriff (ensureDatingTest133).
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
DELETE FROM dating_test_call_signals WHERE match_id IN
  (SELECT m.id FROM dating_test_matches m
    JOIN dating_test_profiles p ON p.id=m.profile_id
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_messages WHERE match_id IN
  (SELECT m.id FROM dating_test_matches m
    JOIN dating_test_profiles p ON p.id=m.profile_id
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_matches WHERE profile_id IN
  (SELECT id FROM dating_test_profiles p
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_swipes WHERE profile_id IN
  (SELECT id FROM dating_test_profiles p
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_profiles
 WHERE slot NOT BETWEEN 1 AND 50 OR EXISTS(
   SELECT 1 FROM dating_test_profiles o
   WHERE o.slot=dating_test_profiles.slot
     AND o.rowid<dating_test_profiles.rowid);
DELETE FROM dating_test_call_signals WHERE match_id NOT IN
  (SELECT id FROM dating_test_matches);
DELETE FROM dating_test_messages WHERE match_id NOT IN
  (SELECT id FROM dating_test_matches);
DELETE FROM dating_test_matches WHERE profile_id NOT IN
  (SELECT id FROM dating_test_profiles);
DELETE FROM dating_test_swipes WHERE profile_id NOT IN
  (SELECT id FROM dating_test_profiles);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_test_slot133
  ON dating_test_profiles(slot);
CREATE INDEX IF NOT EXISTS idx_dating_test_match133
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg133
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal133
  ON dating_test_call_signals(match_id,id);
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile135_ins
BEFORE INSERT ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.bio NOT LIKE '🤖 TEST%' OR NEW.city<>'Test-Stadt'
  OR NEW.initials NOT GLOB 'T[0-9]*' OR length(NEW.initials)>3
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid135'); END;
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile135_upd
BEFORE UPDATE ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.bio NOT LIKE '🤖 TEST%' OR NEW.city<>'Test-Stadt'
  OR NEW.initials NOT GLOB 'T[0-9]*' OR length(NEW.initials)>3
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid135'); END;
