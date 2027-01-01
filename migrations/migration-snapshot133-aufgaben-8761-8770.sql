-- Migration Snapshot133 KI7 Aufgaben 8761-8770 + 50 TEST-Dating.
-- NUR Datei: NICHT ausgefuehrt, NICHT veroeffentlicht.
-- Nach Deploy: Migration ausfuehren, dann TEST-Dating + Bots
-- nur Haupt-Admin in der App seeden.

-- Snapshot 133 (KI7, 8761-8770) + Zusatz 50 🤖 TEST-Dating-
-- Profile: Dating Swipe/Undo/Filter/Matches, Standort grob
-- nur Dating, Bots nie Dating fuer normale Nutzer, 50 Bots
-- erkennbar + Support, Wallet alles bis 0 ohne Schutz,
-- Premium nur Extras/Basis frei, Admin versteckt in DB,
-- Registrierung Roboter/18-120 (Alter Berlin im Code).
-- TEST-Dating: eigene Tabellen, nur Haupt-Admin per App
-- (Admin-Gate 404 sonst), keine Seed-Zeilen hier: Seed nach
-- Deploy nur Haupt-Admin in der App. Keine Nutzer/Bots/
-- Test-Profile anlegen, Wallet-Stand nie senken. Idempotent.
-- Voraussetzung: users/profiles-Kernspalten (Code heilt sie).
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  account_visibility TEXT NOT NULL DEFAULT 'public',
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  coarse_lat REAL,coarse_lon REAL,location_updated_at TEXT,
  dating_profile_created_at TEXT,dating_bio TEXT,dating_photos TEXT,
  looking_for TEXT,interests TEXT,gender TEXT);
CREATE TABLE IF NOT EXISTS swipes (
  from_user_id INTEGER NOT NULL,to_user_id INTEGER NOT NULL,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(from_user_id,to_user_id),CHECK(from_user_id<>to_user_id),
  CHECK(super_like=0 OR liked=1));
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,unmatched_by INTEGER,
  UNIQUE(user_a_id,user_b_id),CHECK(user_a_id<user_b_id));
CREATE TABLE IF NOT EXISTS dating_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for_gender TEXT NOT NULL DEFAULT 'all',
  age_min INTEGER NOT NULL DEFAULT 18 CHECK(age_min BETWEEN 18 AND 120),
  age_max INTEGER NOT NULL DEFAULT 120
    CHECK(age_max>=age_min AND age_max<=120),
  max_distance_km INTEGER NOT NULL DEFAULT 50
    CHECK(max_distance_km IN (0,5,10,25,50,100)),
  goal TEXT,interests TEXT,smoking TEXT,alcohol TEXT,children TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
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
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS wallets (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  coins INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins) IN ('integer','real')
      AND coins BETWEEN 0 AND 9007199254740991),
  diamonds REAL NOT NULL DEFAULT 0
    CHECK(typeof(diamonds) IN ('integer','real')
      AND diamonds BETWEEN 0 AND 9007199254740991),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,
  diamonds_after INTEGER,idempotency_key TEXT,
  meta TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS user_entitlements (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,category TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(quantity) IN ('integer','real')
      AND quantity BETWEEN 0 AND 9007199254740991),
  expires_at TEXT,cancelled_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,item_id));

-- 8765: 🤖 nur echte Bots/TEST. Fake-🤖 echter Nutzer weg
-- (2x fuer 🤖🤖), Bot bleibt 🤖 + public (132, hier erneut).
UPDATE users SET display_name=trim(substr(display_name,2))
 WHERE COALESCE(is_test_bot,0)<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=trim(substr(display_name,2))
 WHERE COALESCE(is_test_bot,0)<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=username
 WHERE COALESCE(is_test_bot,0)<>1 AND trim(COALESCE(display_name,''))='';
UPDATE users SET display_name='🤖 ' || trim(display_name)
 WHERE is_test_bot=1 AND trim(COALESCE(display_name,''))<>''
   AND display_name NOT LIKE '🤖%';
UPDATE users SET display_name='🤖 Test-Bot'
 WHERE is_test_bot=1 AND trim(COALESCE(display_name,''))='';
CREATE TRIGGER IF NOT EXISTS trg_users_robot133_ins
AFTER INSERT ON users
WHEN (COALESCE(NEW.is_test_bot,0)<>1 AND NEW.display_name LIKE '🤖%')
  OR (NEW.is_test_bot=1 AND NEW.display_name NOT LIKE '🤖%')
BEGIN
  UPDATE users SET display_name=CASE WHEN is_test_bot=1
      THEN '🤖 ' || trim(COALESCE(NULLIF(trim(display_name),''),'Test-Bot'))
      WHEN trim(substr(display_name,2))='' THEN username
      ELSE trim(substr(display_name,2)) END
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_robot133_upd
AFTER UPDATE ON users
WHEN (COALESCE(NEW.is_test_bot,0)<>1 AND NEW.display_name LIKE '🤖%')
  OR (NEW.is_test_bot=1 AND NEW.display_name NOT LIKE '🤖%')
BEGIN
  UPDATE users SET display_name=CASE WHEN is_test_bot=1
      THEN '🤖 ' || trim(COALESCE(NULLIF(trim(display_name),''),'Test-Bot'))
      WHEN trim(substr(display_name,2))='' THEN username
      ELSE trim(substr(display_name,2)) END
   WHERE id=NEW.id;
END;

-- 8769: Admin versteckt DB. Aliase/numerische Raenge fremder
-- Konten max. Moderator (132 kannte nur admin/superadmin),
-- Bot immer user. Haupt-Admin (auch Vollbreite) unveraendert.
DROP TRIGGER IF EXISTS trg_users_admin_cap132_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap132_upd;
DROP TRIGGER IF EXISTS trg_users_bot_cap132_ins;
DROP TRIGGER IF EXISTS trg_users_bot_cap132_upd;
UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
 WHERE lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
   AND COALESCE(is_test_bot,0)<>1
   AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
     OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin',
       'super-admin','super_admin','super admin','administrator',
       'hauptadmin','haupt-admin','haupt_admin','mainadmin',
       'main_admin','main-admin','2','3','2.0','3.0','+2','+3','02','03'));
UPDATE users SET role='moderator'
 WHERE COALESCE(is_test_bot,0)<>1
   AND lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01');
UPDATE users SET role='user',is_admin=0,is_main_admin=0
 WHERE COALESCE(is_test_bot,0)<>1
   AND lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) NOT IN ('user','moderator');
UPDATE users SET role='user',is_admin=0,is_main_admin=0,admin_mode=0,
  show_city=0,show_distance=0,visibility='public'
 WHERE is_test_bot=1
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0
     OR COALESCE(visibility,'')<>'public');
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap133_ins
AFTER INSERT ON users
WHEN lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(NEW.username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
 AND (NEW.is_test_bot=1 OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) NOT IN ('user','moderator'))
BEGIN
  UPDATE users SET
    role=CASE WHEN is_test_bot=1 THEN 'user'
      WHEN lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01',
        'admin','superadmin','super-admin','super_admin','super admin',
        'administrator','hauptadmin','haupt-admin','haupt_admin',
        'mainadmin','main_admin','main-admin','2','3','2.0','3.0',
        '+2','+3','02','03') OR COALESCE(is_admin,0)<>0
        OR COALESCE(is_main_admin,0)<>0 THEN 'moderator'
      ELSE 'user' END,
    is_admin=0,is_main_admin=0,
    admin_mode=CASE WHEN is_test_bot=1 THEN 0 ELSE admin_mode END,
    show_city=CASE WHEN is_test_bot=1 THEN 0 ELSE show_city END,
    show_distance=CASE WHEN is_test_bot=1 THEN 0 ELSE show_distance END,
    visibility=CASE WHEN is_test_bot=1 THEN 'public' ELSE visibility END
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap133_upd
AFTER UPDATE ON users
WHEN lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(NEW.username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
 AND (NEW.is_test_bot=1 OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) NOT IN ('user','moderator'))
BEGIN
  UPDATE users SET
    role=CASE WHEN is_test_bot=1 THEN 'user'
      WHEN lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01',
        'admin','superadmin','super-admin','super_admin','super admin',
        'administrator','hauptadmin','haupt-admin','haupt_admin',
        'mainadmin','main_admin','main-admin','2','3','2.0','3.0',
        '+2','+3','02','03') OR COALESCE(is_admin,0)<>0
        OR COALESCE(is_main_admin,0)<>0 THEN 'moderator'
      ELSE 'user' END,
    is_admin=0,is_main_admin=0,
    admin_mode=CASE WHEN is_test_bot=1 THEN 0 ELSE admin_mode END,
    show_city=CASE WHEN is_test_bot=1 THEN 0 ELSE show_city END,
    show_distance=CASE WHEN is_test_bot=1 THEN 0 ELSE show_distance END,
    visibility=CASE WHEN is_test_bot=1 THEN 'public' ELSE visibility END
   WHERE id=NEW.id;
END;

-- 8770: Geburtsdatum kanonisch ISO oder NULL (DE-Altformat
-- wird ISO, Junk NULL = nirgends eligible). Alter 18-120
-- Berlin prueft Code, kein UTC-CHECK hier.
UPDATE users SET birthdate=substr(birthdate,7,4)||'-'||
    substr(birthdate,4,2)||'-'||substr(birthdate,1,2)
 WHERE birthdate GLOB '[0-9][0-9].[0-9][0-9].[0-9][0-9][0-9][0-9]'
   AND date(substr(birthdate,7,4)||'-'||substr(birthdate,4,2)||'-'||
     substr(birthdate,1,2))=
     substr(birthdate,7,4)||'-'||substr(birthdate,4,2)||'-'||
     substr(birthdate,1,2);
UPDATE users SET birthdate=NULL
 WHERE birthdate IS NOT NULL
   AND NOT (length(birthdate)=10
     AND birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
     AND date(birthdate)=birthdate);
CREATE TRIGGER IF NOT EXISTS trg_users_register133_ins
BEFORE INSERT ON users
WHEN (NEW.birthdate IS NOT NULL AND NOT (length(NEW.birthdate)=10
    AND NEW.birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND date(NEW.birthdate)=NEW.birthdate))
  OR (COALESCE(NEW.is_test_bot,0)<>1 AND (
    lower(replace(replace(replace(trim(COALESCE(NEW.username,'')),
      '.',''),'_',''),'-','')) GLOB 'testbot*'
    AND lower(replace(replace(replace(trim(COALESCE(NEW.username,'')),
      '.',''),'_',''),'-','')) NOT GLOB '*[^a-z0-9]*'
    AND substr(lower(replace(replace(replace(trim(COALESCE(NEW.username,'')),
      '.',''),'_',''),'-','')),8) NOT GLOB '*[^0-9]*'
    OR lower(trim(COALESCE(NEW.email,''))) LIKE '%.invalid'))
BEGIN SELECT RAISE(ABORT,'register_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_users_register133_upd
BEFORE UPDATE ON users
WHEN NEW.birthdate IS NOT OLD.birthdate
 AND NEW.birthdate IS NOT NULL
 AND NOT (length(NEW.birthdate)=10
   AND NEW.birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
   AND date(NEW.birthdate)=NEW.birthdate)
BEGIN SELECT RAISE(ABORT,'register_invalid133'); END;

-- 8761: Swipe strikt, nie selbst, Bots nie Dating.
DELETE FROM swipes WHERE from_user_id=to_user_id
  OR from_user_id IN (SELECT id FROM users WHERE is_test_bot=1)
  OR to_user_id IN (SELECT id FROM users WHERE is_test_bot=1);
UPDATE swipes SET
  liked=CASE WHEN (typeof(liked) IN ('integer','real') AND liked>0)
    OR lower(trim(CAST(COALESCE(liked,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  super_like=CASE WHEN (typeof(super_like) IN ('integer','real')
      AND super_like>0)
    OR lower(trim(CAST(COALESCE(super_like,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END
 WHERE liked NOT IN (0,1) OR super_like NOT IN (0,1)
    OR typeof(liked)='text' OR typeof(super_like)='text';
UPDATE swipes SET super_like=0 WHERE liked=0 AND super_like<>0;
CREATE TRIGGER IF NOT EXISTS trg_swipes_guard133_ins
BEFORE INSERT ON swipes
WHEN NEW.from_user_id=NEW.to_user_id OR NEW.liked NOT IN (0,1)
  OR NEW.super_like NOT IN (0,1) OR (NEW.super_like=1 AND NEW.liked<>1)
  OR EXISTS(SELECT 1 FROM users u WHERE u.is_test_bot=1
       AND u.id IN (NEW.from_user_id,NEW.to_user_id))
BEGIN SELECT RAISE(ABORT,'swipe_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_swipes_guard133_upd
BEFORE UPDATE ON swipes
WHEN NEW.from_user_id=NEW.to_user_id OR NEW.liked NOT IN (0,1)
  OR NEW.super_like NOT IN (0,1) OR (NEW.super_like=1 AND NEW.liked<>1)
  OR EXISTS(SELECT 1 FROM users u WHERE u.is_test_bot=1
       AND u.id IN (NEW.from_user_id,NEW.to_user_id))
BEGIN SELECT RAISE(ABORT,'swipe_invalid133'); END;
CREATE INDEX IF NOT EXISTS idx_swipes_undo133
  ON swipes(from_user_id,COALESCE(updated_at,created_at) DESC,to_user_id DESC);

-- 8762: Filter kanonisch (Alter 18-120, Distanz-Stufen,
-- Geschlecht), Bot-Prefs weg. Undo = Swipe loeschen (Code).
DELETE FROM dating_preferences
 WHERE user_id IN (SELECT id FROM users WHERE is_test_bot=1);
UPDATE dating_preferences SET
  looking_for_gender=CASE lower(trim(COALESCE(looking_for_gender,'all')))
    WHEN 'weiblich' THEN 'weiblich' WHEN 'female' THEN 'weiblich'
    WHEN 'woman' THEN 'weiblich' WHEN 'frau' THEN 'weiblich'
    WHEN 'männlich' THEN 'männlich' WHEN 'maennlich' THEN 'männlich'
    WHEN 'male' THEN 'männlich' WHEN 'man' THEN 'männlich'
    WHEN 'mann' THEN 'männlich' WHEN 'divers' THEN 'divers'
    WHEN 'diverse' THEN 'divers' ELSE 'all' END,
  age_min=CASE WHEN typeof(age_min) IN ('integer','real')
      THEN MIN(120,MAX(18,CAST(age_min AS INTEGER))) ELSE 18 END,
  age_max=CASE WHEN typeof(age_max) IN ('integer','real')
      THEN MIN(120,MAX(18,CAST(age_max AS INTEGER))) ELSE 120 END,
  max_distance_km=CASE WHEN max_distance_km IN (0,5,10,25,50,100)
      THEN max_distance_km ELSE 50 END;
UPDATE dating_preferences SET age_max=age_min WHERE age_max<age_min;
CREATE TRIGGER IF NOT EXISTS trg_dating_prefs_guard133_ins
BEFORE INSERT ON dating_preferences
WHEN NEW.age_min NOT BETWEEN 18 AND 120
  OR NEW.age_max<NEW.age_min OR NEW.age_max>120
  OR NEW.max_distance_km NOT IN (0,5,10,25,50,100)
  OR NEW.looking_for_gender NOT IN ('all','weiblich','männlich','divers')
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1)
BEGIN SELECT RAISE(ABORT,'dating_filter_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_dating_prefs_guard133_upd
BEFORE UPDATE ON dating_preferences
WHEN NEW.age_min NOT BETWEEN 18 AND 120
  OR NEW.age_max<NEW.age_min OR NEW.age_max>120
  OR NEW.max_distance_km NOT IN (0,5,10,25,50,100)
  OR NEW.looking_for_gender NOT IN ('all','weiblich','männlich','divers')
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1)
BEGIN SELECT RAISE(ABORT,'dating_filter_invalid133'); END;

-- 8763: Matches kanonisch a<b, nie selbst/Bot aktiv,
-- Unmatch-Felder konsistent. Verdrehte Dublette wird
-- beendet, einzelne verdrehte Zeile gedreht (Chat bleibt).
DELETE FROM matches WHERE user_a_id=user_b_id;
UPDATE matches SET unmatched_at=COALESCE(unmatched_at,datetime('now')),
  unmatched_by=NULL
 WHERE unmatched_at IS NULL AND (
   user_a_id IN (SELECT id FROM users WHERE is_test_bot=1)
   OR user_b_id IN (SELECT id FROM users WHERE is_test_bot=1));
UPDATE matches SET unmatched_by=NULL
 WHERE unmatched_by IS NOT NULL
   AND (unmatched_at IS NULL
     OR unmatched_by NOT IN (user_a_id,user_b_id));
UPDATE matches SET unmatched_at=datetime('now'),unmatched_by=NULL
 WHERE user_a_id>user_b_id AND unmatched_at IS NULL
   AND EXISTS(SELECT 1 FROM matches o
     WHERE o.user_a_id=matches.user_b_id
       AND o.user_b_id=matches.user_a_id AND o.id<>matches.id);
UPDATE matches SET user_a_id=user_b_id,user_b_id=user_a_id
 WHERE user_a_id>user_b_id
   AND NOT EXISTS(SELECT 1 FROM matches o
     WHERE o.user_a_id=matches.user_b_id
       AND o.user_b_id=matches.user_a_id AND o.id<>matches.id);
CREATE TRIGGER IF NOT EXISTS trg_matches_guard133_ins
BEFORE INSERT ON matches
WHEN NEW.user_a_id>=NEW.user_b_id
  OR (NEW.unmatched_by IS NOT NULL
    AND (NEW.unmatched_at IS NULL
      OR NEW.unmatched_by NOT IN (NEW.user_a_id,NEW.user_b_id)))
  OR (NEW.unmatched_at IS NULL AND EXISTS(
    SELECT 1 FROM users u WHERE u.is_test_bot=1
      AND u.id IN (NEW.user_a_id,NEW.user_b_id)))
BEGIN SELECT RAISE(ABORT,'match_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_matches_guard133_upd
BEFORE UPDATE ON matches
WHEN NEW.user_a_id>=NEW.user_b_id
  OR (NEW.unmatched_by IS NOT NULL
    AND (NEW.unmatched_at IS NULL
      OR NEW.unmatched_by NOT IN (NEW.user_a_id,NEW.user_b_id)))
  OR (NEW.unmatched_at IS NULL AND EXISTS(
    SELECT 1 FROM users u WHERE u.is_test_bot=1
      AND u.id IN (NEW.user_a_id,NEW.user_b_id)))
BEGIN SELECT RAISE(ABORT,'match_invalid133'); END;
CREATE INDEX IF NOT EXISTS idx_matches_active133
  ON matches(user_a_id,user_b_id) WHERE unmatched_at IS NULL;

-- 8764: Standort nur grob (0,05-Raster) nur Dating.
-- Exakte Alt-Koordinaten werden gerundet, Junk/einseitig/
-- ausserhalb wird NULL-Paar. Bot: kein Dating/Standort.
UPDATE profiles SET
  dating_visible=CASE WHEN (typeof(dating_visible) IN ('integer','real')
      AND dating_visible>0)
    OR lower(trim(CAST(COALESCE(dating_visible,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  dating_suspended=CASE WHEN (typeof(dating_suspended) IN ('integer','real')
      AND dating_suspended>0)
    OR lower(trim(CAST(COALESCE(dating_suspended,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  show_city=CASE WHEN (typeof(show_city) IN ('integer','real') AND show_city>0)
    OR lower(trim(CAST(COALESCE(show_city,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  show_distance=CASE WHEN (typeof(show_distance) IN ('integer','real')
      AND show_distance>0)
    OR lower(trim(CAST(COALESCE(show_distance,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END;
UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL
 WHERE (coarse_lat IS NULL)<>(coarse_lon IS NULL)
    OR typeof(coarse_lat) NOT IN ('integer','real')
    OR typeof(coarse_lon) NOT IN ('integer','real')
    OR coarse_lat NOT BETWEEN -90 AND 90
    OR coarse_lon NOT BETWEEN -180 AND 180;
UPDATE profiles SET coarse_lat=round(coarse_lat*20)/20.0,
  coarse_lon=round(coarse_lon*20)/20.0
 WHERE coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL;
UPDATE profiles SET dating_visible=0,dating_profile_created_at=NULL,
  dating_bio=NULL,dating_photos=NULL,show_city=0,show_distance=0,
  coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL,
  account_visibility='public'
 WHERE user_id IN (SELECT id FROM users WHERE is_test_bot=1);
CREATE TRIGGER IF NOT EXISTS trg_profiles_dating_guard133_ins
BEFORE INSERT ON profiles
WHEN NEW.dating_visible NOT IN (0,1) OR NEW.dating_suspended NOT IN (0,1)
  OR NEW.show_city NOT IN (0,1) OR NEW.show_distance NOT IN (0,1)
  OR (NEW.coarse_lat IS NULL)<>(NEW.coarse_lon IS NULL)
  OR (NEW.coarse_lat IS NOT NULL AND (
    typeof(NEW.coarse_lat) NOT IN ('integer','real')
    OR typeof(NEW.coarse_lon) NOT IN ('integer','real')
    OR NEW.coarse_lat NOT BETWEEN -90 AND 90
    OR NEW.coarse_lon NOT BETWEEN -180 AND 180
    OR abs(NEW.coarse_lat*20-round(NEW.coarse_lat*20))>=0.001
    OR abs(NEW.coarse_lon*20-round(NEW.coarse_lon*20))>=0.001))
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1
       AND (NEW.dating_visible<>0 OR NEW.coarse_lat IS NOT NULL
         OR NEW.show_city<>0 OR NEW.show_distance<>0))
BEGIN SELECT RAISE(ABORT,'dating_location_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_profiles_dating_guard133_upd
BEFORE UPDATE ON profiles
WHEN NEW.dating_visible NOT IN (0,1) OR NEW.dating_suspended NOT IN (0,1)
  OR NEW.show_city NOT IN (0,1) OR NEW.show_distance NOT IN (0,1)
  OR (NEW.coarse_lat IS NULL)<>(NEW.coarse_lon IS NULL)
  OR (NEW.coarse_lat IS NOT NULL AND (
    typeof(NEW.coarse_lat) NOT IN ('integer','real')
    OR typeof(NEW.coarse_lon) NOT IN ('integer','real')
    OR NEW.coarse_lat NOT BETWEEN -90 AND 90
    OR NEW.coarse_lon NOT BETWEEN -180 AND 180
    OR abs(NEW.coarse_lat*20-round(NEW.coarse_lat*20))>=0.001
    OR abs(NEW.coarse_lon*20-round(NEW.coarse_lon*20))>=0.001))
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1
       AND (NEW.dating_visible<>0 OR NEW.coarse_lat IS NOT NULL
         OR NEW.show_city<>0 OR NEW.show_distance<>0))
BEGIN SELECT RAISE(ABORT,'dating_location_invalid133'); END;

-- 8766: Support-Seed-Titel nur exakter Bot, TEST-Dating-
-- Titel nur Haupt-Admin. Fake-Titel wird ehrlich umbenannt.
UPDATE support_bug_reports SET title=title || ' (Nutzer)'
 WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
   AND NOT EXISTS(SELECT 1 FROM users u
     WHERE u.id=support_bug_reports.user_id AND u.is_test_bot=1
       AND lower(trim(u.username))='testbot' ||
         substr(support_bug_reports.title,10,
           instr(support_bug_reports.title,' Meldung:')-10)
       AND lower(trim(COALESCE(u.email,'')))=
         lower(trim(u.username)) || '@flivanto-test.invalid');
CREATE TRIGGER IF NOT EXISTS trg_support_seed_guard133_ins
BEFORE INSERT ON support_bug_reports
WHEN (NEW.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND u.is_test_bot=1
      AND lower(trim(u.username))='testbot' ||
        substr(NEW.title,10,instr(NEW.title,' Meldung:')-10)
      AND lower(trim(COALESCE(u.email,'')))=
        lower(trim(u.username)) || '@flivanto-test.invalid'))
  OR (NEW.title='🤖 TEST Dating: Support prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND lower(trim(u.username))='mrflammenfurz'))
BEGIN SELECT RAISE(ABORT,'support_seed_reserved133'); END;
CREATE TRIGGER IF NOT EXISTS trg_support_seed_guard133_upd
BEFORE UPDATE ON support_bug_reports
WHEN NEW.title<>OLD.title AND (
  (NEW.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND u.is_test_bot=1
      AND lower(trim(u.username))='testbot' ||
        substr(NEW.title,10,instr(NEW.title,' Meldung:')-10)
      AND lower(trim(COALESCE(u.email,'')))=
        lower(trim(u.username)) || '@flivanto-test.invalid'))
  OR (NEW.title='🤖 TEST Dating: Support prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND lower(trim(u.username))='mrflammenfurz')))
BEGIN SELECT RAISE(ABORT,'support_seed_reserved133'); END;

-- 8767: Wallet alles bis 0, kein Schutz/Floor/Auffuellen.
-- Duplikat-Zeilen: Keeper auf Max je Waehrung, dann Dedupe
-- (Stand sinkt nie). Guards nur negativ/Text/Overflow.
UPDATE wallets SET
  coins=COALESCE((SELECT MAX(o.coins) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.coins) IN ('integer','real')),coins),
  diamonds=COALESCE((SELECT MAX(o.diamonds) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.diamonds) IN ('integer','real')),diamonds)
 WHERE user_id IS NOT NULL AND rowid=(SELECT MIN(o2.rowid)
   FROM wallets o2 WHERE o2.user_id=wallets.user_id);
DELETE FROM wallets WHERE user_id IS NOT NULL AND EXISTS(
  SELECT 1 FROM wallets o WHERE o.user_id=wallets.user_id
    AND o.rowid<wallets.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallets_user_unique133
  ON wallets(user_id);
DELETE FROM wallet_transactions WHERE idempotency_key IS NOT NULL
  AND EXISTS(SELECT 1 FROM wallet_transactions o
    WHERE o.user_id=wallet_transactions.user_id
      AND o.idempotency_key=wallet_transactions.idempotency_key
      AND o.rowid<wallet_transactions.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem133
  ON wallet_transactions(user_id,idempotency_key)
  WHERE idempotency_key IS NOT NULL;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard133_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow133'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard133_upd
BEFORE UPDATE ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow133'); END;

-- 8768: Premium nur Extras, Basis frei (kein Gate hier).
-- Junk wirkt nie, bezahlte gueltige Zeit unveraendert,
-- kaputtes cancelled_at ist keine Kuendigung.
UPDATE user_entitlements SET quantity=0
 WHERE typeof(quantity) NOT IN ('integer','real')
    OR quantity<0 OR quantity>9007199254740991;
UPDATE user_entitlements SET quantity=0
 WHERE category IN ('premium','boosts','profile_effects','live_effects')
   AND (expires_at IS NULL OR datetime(expires_at) IS NULL);
UPDATE user_entitlements SET quantity=0,expires_at=datetime('now')
 WHERE category='premium' AND quantity>0
   AND item_id NOT IN ('premium_7d','premium_30d','premium_90d');
UPDATE user_entitlements SET cancelled_at=NULL
 WHERE cancelled_at IS NOT NULL AND datetime(cancelled_at) IS NULL;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard133_ins
BEFORE INSERT ON user_entitlements
WHEN typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects')
      AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard133_upd
BEFORE UPDATE ON user_entitlements
WHEN typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects')
      AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid133'); END;

-- Zusatz: TEST-Dating-Guards (kurz, klar TEST).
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
CREATE INDEX IF NOT EXISTS idx_dating_test_match133
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg133
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal133
  ON dating_test_call_signals(match_id,id);
