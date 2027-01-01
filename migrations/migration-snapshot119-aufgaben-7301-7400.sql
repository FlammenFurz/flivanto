-- Flivanto Snapshot 119, Aufgaben 7301-7400 (KI10 7391-7400),
-- Version 2027.01.01-115.
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht/geseedet.
-- Idempotent (CREATE ... IF NOT EXISTS + ein Update, das beim
-- zweiten Lauf 0 Zeilen aendert), D1-sicher (kein PRAGMA, kein
-- ADD COLUMN ohne IF NOT EXISTS - SQLite kennt das nicht,
-- Spalten heilt der Code per sqlite_master-Probe), keine
-- Secrets, keine Datenloeschung, kein Wallet-Stand wird
-- angefasst (alles bis 0, kein Floor, nie negativ: Code +
-- CHECK coins/diamonds>=0 in wallets).
--
-- Ehrlicher Anlass (keine No-op): schema.sql fehlten 10
-- Tabellen, die der Code bisher nur selbst per CREATE TABLE
-- IF NOT EXISTS anlegt (src/app.js, src/chatrooms.js,
-- src/game-engine.js, src/legacy.js, src/moderation.js,
-- src/router.js). Frische DB aus schema.sql war damit
-- unvollstaendig; Snapshot 119 traegt sie in schema.sql nach
-- und diese Migration legt sie auf Bestands-DBs nur an, falls
-- sie fehlen. DDL = vollste Code-Variante (game_rooms mit
-- client_room_id, game_room_messages mit kind/client_msg_id).
-- Indizes idx_game_rooms_client/idx_game_room_msg_client
-- bewusst NICHT hier: Alt-Tabellen koennen client_room_id/
-- client_msg_id noch nicht haben, der Index wuerde dann
-- scheitern; der Code heilt Spalte+Index selbst (app.js).
-- Keine Nutzer/Bots anlegen (50 Test-Bots seedet nur der
-- Haupt-Admin in der App: echt DB, bestaetigte .invalid-Mail
-- exakt je Bot, Zufallspasswort je Seed nur Hash + einmal in
-- Seed-Antwort, 🤖 erkennbar, Support-Meldung je Bot, nie
-- Dating). Genau 8 Spiele unveraendert (game_type frei TEXT,
-- Katalog/Engine entscheiden). YouTube/Filter/Vorlagen
-- bleiben raus (410 im Code, keine Tabelle dafuer; einzige
-- Alt-Referenz youtube_saved nur im Konto-Loeschpfad).
-- Registrierung nur Ich-bin-kein-Roboter, kein Captcha
-- (Code). Admin versteckt DB, kein Badge (Code/UI).

CREATE TABLE IF NOT EXISTS game_rooms(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'code'
    CHECK(visibility IN ('public','code')),
  join_code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'waiting'
    CHECK(status IN ('waiting','playing','ended')),
  max_players INTEGER NOT NULL DEFAULT 4,
  ai_fillers INTEGER NOT NULL DEFAULT 0,
  ai_strength TEXT NOT NULL DEFAULT 'normal'
    CHECK(ai_strength IN ('leicht','normal')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  started_at TEXT,ended_at TEXT,client_room_id TEXT);
CREATE TABLE IF NOT EXISTS game_room_members(
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'player'
    CHECK(role IN ('player','spectator')),
  ai_slot INTEGER,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS game_room_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  client_msg_id TEXT);
CREATE TABLE IF NOT EXISTS game_room_state(
  room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,
  state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room
  ON game_room_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_status
  ON game_rooms(status,visibility,id);

CREATE TABLE IF NOT EXISTS game_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT
    CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_game_voice_room
  ON game_voice_messages(room_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_game_voice_client
  ON game_voice_messages(room_id,sender_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS comment_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target_type TEXT NOT NULL CHECK(target_type IN ('video')),
  target_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT
    CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT,
  moderation_status TEXT NOT NULL DEFAULT 'visible'
    CHECK(moderation_status IN ('visible','hidden')),
  deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_comment_voice_target
  ON comment_voice_messages(target_type,target_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_comment_voice_client
  ON comment_voice_messages(user_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS live_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,user_id INTEGER NOT NULL,
  mime TEXT NOT NULL,data_base64 TEXT NOT NULL,
  byte_size INTEGER NOT NULL,duration_ms INTEGER NOT NULL,
  client_msg_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(room_id,user_id,client_msg_id));

CREATE TABLE IF NOT EXISTS voice_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  context TEXT NOT NULL CHECK(context IN ('room','dating','friend')),
  voice_id INTEGER NOT NULL,
  room_id INTEGER REFERENCES chat_rooms(id) ON DELETE SET NULL,
  match_id INTEGER,
  reason TEXT NOT NULL CHECK(reason IN
    ('spam','harassment','fake_profile','underage_suspected',
     'sexual_content','scam','other')),
  details TEXT CHECK(details IS NULL OR length(details)<=500),
  status TEXT NOT NULL DEFAULT 'open'
    CHECK(status IN ('open','reviewing','actioned','dismissed')),
  central_report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  CHECK(reporter_id<>reported_user_id));
CREATE INDEX IF NOT EXISTS idx_voice_reports_status
  ON voice_reports(status,created_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_voice_reports_open_dedupe
  ON voice_reports(reporter_id,context,voice_id)
  WHERE status IN ('open','reviewing');
CREATE TABLE IF NOT EXISTS voice_report_audit(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id INTEGER NOT NULL REFERENCES voice_reports(id) ON DELETE CASCADE,
  actor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action TEXT NOT NULL CHECK(action IN
    ('created','dismiss','reviewing','actioned','audio_access',
     'blocked_sender')),
  old_status TEXT,new_status TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_voice_report_audit_report
  ON voice_report_audit(report_id,id);

CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- Admin versteckt DB, nur MrFlammenfurz Haupt-Admin, Modus nur
-- er, nie ausgesperrt; Fremd-Admin max. Moderator inkl. Flags
-- bereinigen (wie 118, zweiter Lauf: 0 Zeilen):
UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND (lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin')
     OR COALESCE(is_admin,0) IN (1,'1')
     OR lower(trim(CAST(COALESCE(is_admin,'') AS TEXT)))='true'
     OR COALESCE(is_main_admin,0) IN (1,'1')
     OR lower(trim(CAST(COALESCE(is_main_admin,'') AS TEXT)))='true');
CREATE INDEX IF NOT EXISTS idx_users_admin
  ON users(is_main_admin,is_admin,role);
SELECT 1;
