-- Flivanto Snapshot 125 (KI7, Aufgaben 7961-7970)
-- Zielversion 2027.01.01-121. NICHT ausgefuehrt, nur Datei.
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Entfernte Funktionen (YouTube, Filter,
-- Vorlagen/Effekte, eigene Videos, Beitraege, Feed, Create,
-- extra Videochat, Social-Login, Textchat ausserhalb Live/
-- Spiele) sind im Code entfernt / Routen ehrlich 410.
-- Diese Migration loescht KEINE Alt-Tabellen und KEINE Daten:
-- videos/comments/feed_*/social_*/studio_* bleiben in der
-- Bestands-DB unangetastet (kein DROP, kein Datenverlust).
-- Nur idempotente Tabellen (IF NOT EXISTS) + Indizes fuer
-- WhatsApp-Ungelesen, Dating-Call-Signale und Live-Signale.
-- Keine Nutzer/Bots anlegen: 50 Test-Bots seedet nur der
-- Haupt-Admin in der App (echt DB, bestaetigte .invalid-Mail,
-- Zufallspasswort je Seed, erkennbar, Support-Meldung je
-- Bot, nie Dating/Anruf). Wallet ohne Floor, alles bis 0,
-- nie negativ; Bestand und Guthaben werden nicht veraendert.
-- Admin versteckt in DB, Modus nur eigenes Konto.
CREATE TABLE IF NOT EXISTS chat_rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 3 AND 60),
  description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=200),
  max_members INTEGER NOT NULL DEFAULT 200 CHECK(max_members BETWEEN 2 AND 200),
  visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','private')),
  last_message_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS chat_room_members (
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('creator','moderator','member')),
  last_read_message_id INTEGER NOT NULL DEFAULT 0,
  last_read_voice_id INTEGER NOT NULL DEFAULT 0,
  joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS chatroom_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT, deleted_at TEXT,
  deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS friend_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT, read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id));
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,
  unmatched_by INTEGER,
  UNIQUE (user_a_id, user_b_id));
CREATE TABLE IF NOT EXISTS dating_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK(kind IN
    ('ring','offer','answer','ice','accept','decline','hangup','ended')),
  call_id TEXT NOT NULL,payload TEXT,
  media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_rooms (
  id TEXT PRIMARY KEY,
  host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Flivanto Live',
  status TEXT NOT NULL DEFAULT 'live' CHECK(status IN ('live','ended')),
  likes_count INTEGER NOT NULL DEFAULT 0,
  gift_coins INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  heartbeat_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,ended_at TEXT);
CREATE TABLE IF NOT EXISTS live_signals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL,recipient_id INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('offer','answer','ice')),
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_room_deleted125
  ON chatroom_voice_messages(room_id,deleted_at,id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_receiver_deleted125
  ON friend_voice_messages(receiver_id,deleted_at,read_at,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_user_read125
  ON chat_room_members(user_id,last_read_voice_id,room_id);
CREATE INDEX IF NOT EXISTS idx_dating_call_sender125
  ON dating_call_signals(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_live_signals_sender125
  ON live_signals(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_live_signals_created125
  ON live_signals(created_at,id);
