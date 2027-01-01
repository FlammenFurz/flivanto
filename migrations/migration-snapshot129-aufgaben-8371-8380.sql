-- Flivanto Snapshot 129 (KI8, Aufgaben 8371-8380)
-- Zielversion 2027.01.01-125. NICHT ausgefuehrt, nur Datei.
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Diese Migration loescht KEINE Tabellen
-- und KEINE Daten: kein DROP, kein Datenverlust, keine
-- Nutzer/Bots anlegen (50 Test-Bots seedet/loescht nur der
-- Haupt-Admin in der App: echt DB, bestaetigte .invalid-Mail,
-- Zufallspasswort je Seed nur Hash, 🤖 erkennbar, Support-
-- Meldung je Bot nur Haupt-Admin sichtbar, nie Dating/Anruf).
-- Wallet-Stand wird nicht veraendert/gesenkt/geheilt (alles
-- bis 0, nie negativ, Overflow-Guard nur fuer neue Writes).
-- Admin versteckt in DB, Modus nur MrFlammenfurz; fremdes
-- Admin/Bot-Admin wird normalisiert+gedeckelt (wie 78/89).
-- Idempotent (IF NOT EXISTS, Normalisierung ist No-op wenn
-- sauber), 2x lokal SQLite getestet (AUDIT129-KI8.md).
-- users wird mit Admin-/Bot-Spalten vorausgesetzt (Code
-- heilt sie selbst, wie 127 users voraussetzte); alle
-- anderen betroffenen Tabellen werden hier korrigiert
-- angelegt, falls sie fehlen. CHECKs wirken auf Bestands-
-- tabellen nicht rueckwirkend (SQLite kein ADD CHECK, kein
-- Rebuild mit Datenrisiko): dort greifen Trigger+Indizes.
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for TEXT,
  interests TEXT,
  is_visible INTEGER NOT NULL DEFAULT 0,
  gender TEXT,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  -- Konto-Sichtbarkeit Feed/Follow (Runde 17): Default 'public' = kein
  -- Verhaltenswechsel; followers/private sind fuer Fremde nicht sichtbar/
  -- followbar, bis es Follow-Anfragen mit Freigabe gibt (keine UI bisher).
  -- is_visible oben ist ein totes Alt-Feld (Default 0 fuer alle) und wird
  -- bewusst nicht als Gate gelesen.
  account_visibility TEXT NOT NULL DEFAULT 'public'
    CHECK(account_visibility IN ('public','followers','private')),
  -- Stadt/Entfernung nur bei ausdruecklichem Opt-in (=1), Default AUS/privat.
  show_city INTEGER NOT NULL DEFAULT 0 CHECK(show_city IN (0,1)),
  show_distance INTEGER NOT NULL DEFAULT 0 CHECK(show_distance IN (0,1)),
  coarse_lat REAL,
  coarse_lon REAL,
  last_active_at TEXT,
  location_updated_at TEXT,
  -- NULL = kein Dating-Profil erstellt (Dating gesperrt). Gesetzt nur
  -- durch PUT /dating/profile mit vollstaendigen Pflichtfeldern.
  dating_profile_created_at TEXT,
  dating_bio TEXT,
  dating_photos TEXT
);
CREATE TABLE IF NOT EXISTS blocks (
  blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (blocker_id, blocked_id),
  CHECK (blocker_id <> blocked_id)
);
CREATE TABLE IF NOT EXISTS swipes (
  from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT,
  PRIMARY KEY (from_user_id, to_user_id),
  CHECK(from_user_id<>to_user_id),
  CHECK(super_like=0 OR liked=1)
);
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,
  unmatched_by INTEGER,
  UNIQUE (user_a_id, user_b_id),
  -- 127/8168: kanonisch a<b (Code bindet min/max), sonst waere
  -- dasselbe Paar verdreht ein zweites Match.
  CHECK(user_a_id<user_b_id),
  -- 129/8374: Unmatch nur durch einen der beiden, Rematch
  -- setzt unmatched_at/by gemeinsam auf NULL (Trigger unten).
  CHECK(unmatched_by IS NULL OR unmatched_by IN (user_a_id,user_b_id)),
  CHECK(unmatched_at IS NOT NULL OR unmatched_by IS NULL)
);
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(typeof(coins) IN ('integer','real') AND coins BETWEEN 0 AND 9007199254740991),diamonds REAL NOT NULL DEFAULT 0 CHECK(typeof(diamonds) IN ('integer','real') AND diamonds BETWEEN 0 AND 9007199254740991),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0 CHECK(typeof(coins_delta) IN ('integer','real') AND abs(coins_delta)<=9007199254740991),diamonds_delta INTEGER NOT NULL DEFAULT 0 CHECK(typeof(diamonds_delta) IN ('integer','real') AND abs(diamonds_delta)<=9007199254740991),coins_after INTEGER CHECK(coins_after IS NULL OR (typeof(coins_after) IN ('integer','real') AND coins_after BETWEEN 0 AND 9007199254740991)),diamonds_after INTEGER CHECK(diamonds_after IS NULL OR (typeof(diamonds_after) IN ('integer','real') AND diamonds_after BETWEEN 0 AND 9007199254740991)),idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now'))); -- 129/8373
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user ON wallet_transactions(user_id,id DESC);
CREATE TABLE IF NOT EXISTS live_rooms (id TEXT PRIMARY KEY,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL DEFAULT 'Flivanto Live',status TEXT NOT NULL DEFAULT 'live' CHECK(status IN ('live','ended')),likes_count INTEGER NOT NULL DEFAULT 0,gift_coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,heartbeat_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,ended_at TEXT);
CREATE TABLE IF NOT EXISTS live_participants (room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'viewer' CHECK(role IN ('host','guest','viewer')),publishing INTEGER NOT NULL DEFAULT 0 CHECK(publishing IN (0,1)),joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_guest_requests (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','declined')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  context TEXT NOT NULL CHECK(context IN ('dating','chat','profile')),
  reason TEXT NOT NULL,
  details TEXT,
  message_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id),
  target_user_id INTEGER,
  target_type TEXT NOT NULL DEFAULT 'user',
  target_id TEXT
);
CREATE TABLE IF NOT EXISTS shop_purchases (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,pay_currency TEXT NOT NULL CHECK(pay_currency IN ('coins','diamonds')),price_amount REAL NOT NULL CHECK(price_amount>0),grant_type TEXT NOT NULL,grant_amount REAL NOT NULL CHECK(grant_amount>0),idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS live_gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,coins INTEGER NOT NULL,diamonds REAL NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key));
CREATE TABLE IF NOT EXISTS gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key),CHECK(sender_id<>receiver_id));
CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
  live_session_id INTEGER,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  moderation_status TEXT NOT NULL DEFAULT 'visible'
    CHECK(moderation_status IN ('visible','hidden')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS chat_rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 3 AND 60),
  description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=200),
  max_members INTEGER NOT NULL DEFAULT 200 CHECK(max_members BETWEEN 2 AND 200),
  visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','private')),
  last_message_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS chat_room_members (
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('creator','moderator','member')),
  last_read_message_id INTEGER NOT NULL DEFAULT 0 CHECK(typeof(last_read_message_id)='integer' AND last_read_message_id BETWEEN 0 AND 9007199254740991), -- 129/8376
  last_read_voice_id INTEGER NOT NULL DEFAULT 0 CHECK(typeof(last_read_voice_id)='integer' AND last_read_voice_id BETWEEN 0 AND 9007199254740991), -- 114/129
  joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id)
);
CREATE TABLE IF NOT EXISTS live_polls (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,question TEXT NOT NULL,options TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',kind TEXT NOT NULL DEFAULT 'poll',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_questions (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,body TEXT NOT NULL,answer TEXT,status TEXT NOT NULL DEFAULT 'open',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_battles (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,opponent_room_id TEXT NOT NULL,mode TEXT NOT NULL DEFAULT 'solo',status TEXT NOT NULL DEFAULT 'pending',ends_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',
  -- 129/8372: Laengen wie Code (Titel 3-120, Text 5-2000),
  -- Kategorie/Status weiter ohne CHECK (Alt-Aliase, s. 127).
  title TEXT NOT NULL CHECK(length(title) BETWEEN 3 AND 120),
  description TEXT NOT NULL CHECK(length(description) BETWEEN 5 AND 2000),
  app_version TEXT CHECK(app_version IS NULL OR length(app_version)<=40),
  platform TEXT CHECK(platform IS NULL OR length(platform)<=40),
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);

-- Snapshot 129 (KI8, 8371-8380, Zielversion 2027.01.01-125):
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Keine Nutzer/Bots anlegen (50 Test-Bots
-- seedet/loescht nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail, Zufallspasswort je Seed nur Hash,
-- 🤖 erkennbar, Support-Meldung je Bot nur Haupt-Admin
-- sichtbar, nie Dating/Anruf). Wallet ohne Floor, alles bis
-- 0, nie negativ, Overflow-sicher (8373). Admin versteckt in
-- DB, Modus nur eigenes Konto MrFlammenfurz (8371).
-- Normalisierung wie Snapshot 78/89 (fremdes Admin max.
-- Moderator, Bot nie Admin) + Trigger, damit ein spaeterer
-- Schreibzugriff das nicht wieder aufweicht. Deckeln statt
-- ABORT: Router-/Legacy-Heilung darf nie an der DB scheitern.
-- Wallet-Stand wird NIE geaendert/gesenkt/geheilt.
UPDATE users SET role='moderator', is_admin=0, is_main_admin=0
 WHERE COALESCE(lower(trim(username)),'')<>'mrflammenfurz'
   AND (COALESCE(is_main_admin,0)<>0 OR COALESCE(is_admin,0)<>0
        OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin'));
UPDATE users SET role='user', is_admin=0, is_main_admin=0,
  admin_mode=0, show_city=0, show_distance=0
 WHERE (is_test_bot=1
   OR lower(trim(CAST(COALESCE(is_test_bot,'') AS TEXT)))
      IN ('true','yes','ja','on'))
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0);
-- 8371: fremdes Admin/Admin-Rang wird sofort gedeckelt
-- (Moderator bleibt), Haupt-Admin MrFlammenfurz unveraendert.
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap129_ins
AFTER INSERT ON users
WHEN COALESCE(lower(trim(NEW.username)),'')<>'mrflammenfurz'
 AND ((typeof(NEW.is_admin) IN ('integer','real') AND NEW.is_admin>0)
   OR (typeof(NEW.is_main_admin) IN ('integer','real')
       AND NEW.is_main_admin>0)
   OR lower(trim(CAST(COALESCE(NEW.is_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(CAST(COALESCE(NEW.is_main_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(COALESCE(NEW.role,''))) IN ('admin','superadmin'))
BEGIN
  UPDATE users SET
    role=CASE WHEN lower(trim(COALESCE(role,'')))
      IN ('admin','superadmin') THEN 'moderator' ELSE role END,
    is_admin=0, is_main_admin=0
  WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap129_upd
AFTER UPDATE ON users
WHEN COALESCE(lower(trim(NEW.username)),'')<>'mrflammenfurz'
 AND ((typeof(NEW.is_admin) IN ('integer','real') AND NEW.is_admin>0)
   OR (typeof(NEW.is_main_admin) IN ('integer','real')
       AND NEW.is_main_admin>0)
   OR lower(trim(CAST(COALESCE(NEW.is_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(CAST(COALESCE(NEW.is_main_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(COALESCE(NEW.role,''))) IN ('admin','superadmin'))
BEGIN
  UPDATE users SET
    role=CASE WHEN lower(trim(COALESCE(role,'')))
      IN ('admin','superadmin') THEN 'moderator' ELSE role END,
    is_admin=0, is_main_admin=0
  WHERE id=NEW.id;
END;
-- 8372: Test-Bot nie Admin/Modus/Stadt-Anzeige, Rolle user.
CREATE TRIGGER IF NOT EXISTS trg_users_bot_cap129_ins
AFTER INSERT ON users
WHEN (NEW.is_test_bot=1
   OR lower(trim(CAST(COALESCE(NEW.is_test_bot,'') AS TEXT)))
      IN ('true','yes','ja','on'))
 AND (COALESCE(NEW.role,'')<>'user'
   OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR COALESCE(NEW.admin_mode,0)<>0
   OR COALESCE(NEW.show_city,0)<>0
   OR COALESCE(NEW.show_distance,0)<>0)
BEGIN
  UPDATE users SET role='user', is_admin=0, is_main_admin=0,
    admin_mode=0, show_city=0, show_distance=0
  WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_bot_cap129_upd
AFTER UPDATE ON users
WHEN (NEW.is_test_bot=1
   OR lower(trim(CAST(COALESCE(NEW.is_test_bot,'') AS TEXT)))
      IN ('true','yes','ja','on'))
 AND (COALESCE(NEW.role,'')<>'user'
   OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR COALESCE(NEW.admin_mode,0)<>0
   OR COALESCE(NEW.show_city,0)<>0
   OR COALESCE(NEW.show_distance,0)<>0)
BEGIN
  UPDATE users SET role='user', is_admin=0, is_main_admin=0,
    admin_mode=0, show_city=0, show_distance=0
  WHERE id=NEW.id;
END;
-- 8373: Wallet Overflow-sicher auch auf Bestands-DB (CHECK
-- laesst sich nicht nachruesten). Ungueltiger Schreibzugriff
-- wird abgelehnt, Bestand bleibt unveraendert (nie senken).
-- Code bucht nur 0..MAX_SAFE (app.js/legacy.js), Trigger
-- feuert im Normalbetrieb nie. Text/Inf/Int64-Riesen raus.
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard129_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow129'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard129_upd
BEFORE UPDATE ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow129'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard129_ins
BEFORE INSERT ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after<0 OR NEW.coins_after>9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after<0
      OR NEW.diamonds_after>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow129'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard129_upd
BEFORE UPDATE ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after<0 OR NEW.coins_after>9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after<0
      OR NEW.diamonds_after>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow129'); END;
-- 8374: Rematch nach Undo. Undo loescht die Entscheidung,
-- erneutes Like ist ein INSERT; die alte Match-Zeile
-- (UNIQUE Paar, unmatched gesetzt) wurde nie reaktiviert
-- (AUDIT128-KI2 F2). Trigger reaktiviert NUR fail-closed:
-- Gegen-Like steht, kein Block, kein Bot, beide Dating-Gate
-- strikt (Profil sichtbar/Stadt/grob 0,05-Raster/nicht
-- suspendiert/nicht privat, bestaetigt, nicht gesperrt/
-- deaktiviert, Stadt vorhanden, 18-120 grob UTC). Zweifel
-- (Alt-Flag-Formen) = kein Rematch, Code bleibt Autoritaet.
-- Unmatch ohne neuen Swipe-INSERT heilt nur der Code
-- (ON CONFLICT DO UPDATE), ehrlich offen im Audit.
CREATE TRIGGER IF NOT EXISTS trg_swipes_rematch129
AFTER INSERT ON swipes
WHEN NEW.liked=1
BEGIN
  UPDATE matches
  SET unmatched_at=NULL, unmatched_by=NULL,
      created_at=CURRENT_TIMESTAMP
  WHERE user_a_id=min(NEW.from_user_id,NEW.to_user_id)
    AND user_b_id=max(NEW.from_user_id,NEW.to_user_id)
    AND unmatched_at IS NOT NULL
    AND EXISTS (SELECT 1 FROM swipes s
      WHERE s.from_user_id=NEW.to_user_id
        AND s.to_user_id=NEW.from_user_id AND s.liked=1)
    AND NOT EXISTS (SELECT 1 FROM blocks b
      WHERE (b.blocker_id=NEW.from_user_id
             AND b.blocked_id=NEW.to_user_id)
         OR (b.blocker_id=NEW.to_user_id
             AND b.blocked_id=NEW.from_user_id))
    AND NOT EXISTS (SELECT 1 FROM users u
      WHERE u.id IN (NEW.from_user_id,NEW.to_user_id)
        AND (u.is_test_bot=1
          OR lower(trim(CAST(COALESCE(u.is_test_bot,'') AS TEXT)))
             IN ('true','yes','ja','on')
          OR COALESCE(u.is_banned,0)<>0
          OR u.deactivated_at IS NOT NULL
          OR u.email_verified_at IS NULL
          OR length(trim(COALESCE(u.city,'')))<1
          OR u.birthdate IS NULL
          OR date(u.birthdate) IS NULL
          OR date(u.birthdate)>date('now','-18 years')
          OR date(u.birthdate)<date('now','-121 years')))
    AND EXISTS (SELECT 1 FROM profiles p
      WHERE p.user_id=NEW.from_user_id
        AND p.dating_visible=1 AND p.show_city=1
        AND COALESCE(p.dating_suspended,0)=0
        AND COALESCE(p.account_visibility,'public')<>'private'
        AND datetime(p.dating_profile_created_at)>='2000-01-01'
        AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL
        AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001
        AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001)
    AND EXISTS (SELECT 1 FROM profiles p
      WHERE p.user_id=NEW.to_user_id
        AND p.dating_visible=1 AND p.show_city=1
        AND COALESCE(p.dating_suspended,0)=0
        AND COALESCE(p.account_visibility,'public')<>'private'
        AND datetime(p.dating_profile_created_at)>='2000-01-01'
        AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL
        AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001
        AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001);
END;
-- 8377: Chat-Entwurf serverseitig vorbereitet (bisher nur
-- Client-Speicher, Entwurf weg bei Geraetewechsel/Reload-
-- Loeschung). Tabelle allein ist KEINE Nutzerfunktion:
-- Code muss sie erst verdrahten (Gate je Chat wie Senden,
-- leerer Entwurf = Zeile loeschen). Ziel je Art: friend=
-- Nutzer-ID, match=Match-ID, room=Raum-ID.
CREATE TABLE IF NOT EXISTS chat_drafts (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chat_kind TEXT NOT NULL CHECK(chat_kind IN ('friend','match','room')),
  target_id INTEGER NOT NULL
    CHECK(typeof(target_id)='integer' AND target_id>0),
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, chat_kind, target_id)
);
-- 8372/8376/8378/8379: Pagination-/Read-/Gastplatz-Indizes
-- exakt fuer die Code-Queries (EXPLAIN im Audit), nur
-- idempotent, keine Daten aendern.
CREATE INDEX IF NOT EXISTS idx_users_bot_name129
  ON users(is_test_bot,lower(trim(username)),id);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_kind129
  ON wallet_transactions(user_id,kind,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_rooms_status_created129
  ON live_rooms(status,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_guest_requests_pending129
  ON live_guest_requests(room_id,status,created_at,user_id);
CREATE INDEX IF NOT EXISTS idx_live_participants_guest129
  ON live_participants(room_id,role,publishing,last_seen_at,user_id);
CREATE INDEX IF NOT EXISTS idx_reports_open129
  ON reports(lower(trim(status)),id DESC);
CREATE INDEX IF NOT EXISTS idx_blocks_blocker_created129
  ON blocks(blocker_id,created_at DESC,blocked_id);
CREATE INDEX IF NOT EXISTS idx_shop_purchases_applied_created129
  ON shop_purchases(user_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_gift_host_applied_created129
  ON live_gift_events(host_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_gift_sender_applied_created129
  ON live_gift_events(sender_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_gift_receiver_applied_created129
  ON gift_events(receiver_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_gift_sender_applied_created129
  ON gift_events(sender_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_comments_user_created129
  ON comments(user_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_read129
  ON chat_room_members(user_id,room_id,
    last_read_message_id,last_read_voice_id);
CREATE INDEX IF NOT EXISTS idx_live_polls_room_status129
  ON live_polls(room_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_questions_room129
  ON live_questions(room_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_battles_room_status129
  ON live_battles(room_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_battles_opp_status129
  ON live_battles(opponent_room_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_drafts_user_updated129
  ON chat_drafts(user_id,updated_at DESC,chat_kind,target_id);
