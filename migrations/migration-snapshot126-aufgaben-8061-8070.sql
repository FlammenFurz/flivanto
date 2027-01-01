-- Flivanto Snapshot 126 (KI7, Aufgaben 8061-8070)
-- Zielversion 2027.01.01-122. NICHT ausgefuehrt, nur Datei.
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Entfernte Funktionen (YouTube, Filter,
-- Vorlagen/Effekte, eigene Videos, Beitraege, Feed, Create,
-- extra Videochat, Social-Login, Textchat ausserhalb Live/
-- Spiele) sind im Code entfernt / Routen ehrlich 410 bzw.
-- voice_only. Support/Bug ist kein Chat (Kern-Route
-- /api/support/bug-reports), Anruf nur Dating-Match.
-- Diese Migration loescht KEINE Alt-Tabellen und KEINE
-- Daten: kein DROP, kein Datenverlust.
-- Nur idempotente Tabellen (IF NOT EXISTS) + Indizes fuer
-- Bot-/Nutzer-Suche, Support je Konto, Einzel-Chat-Freunde,
-- Dating-Voice-Ungelesen und Gruppen-Suche.
-- Keine Nutzer/Bots anlegen: 50 Test-Bots seedet/loescht nur
-- der Haupt-Admin in der App (echt DB, bestaetigte
-- .invalid-Mail, Zufallspasswort je Seed, 🤖 erkennbar,
-- Support-Meldung je Bot nur Haupt-Admin, nie Dating/Anruf).
-- Wallet ohne Floor, alles bis 0, nie negativ; Bestand und
-- Guthaben werden nicht veraendert. Admin versteckt in DB,
-- Modus nur eigenes Konto MrFlammenfurz.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS follows (
  follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(follower_id,following_id),
  CHECK(follower_id<>following_id));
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
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT, unmatched_by INTEGER,
  UNIQUE (user_a_id, user_b_id));
CREATE TABLE IF NOT EXISTS dating_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT, read_at TEXT, deleted_at TEXT,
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
CREATE INDEX IF NOT EXISTS idx_users_display_lower126
  ON users(lower(trim(display_name)),id);
CREATE INDEX IF NOT EXISTS idx_support_bug_user_status126
  ON support_bug_reports(user_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_follows_following_follower126
  ON follows(following_id,follower_id);
CREATE INDEX IF NOT EXISTS idx_dating_voice_receiver_deleted126
  ON dating_voice_messages(receiver_id,deleted_at,read_at,id);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_name_lower126
  ON chat_rooms(lower(trim(name)),id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_sender_deleted126
  ON friend_voice_messages(sender_id,deleted_at,id);
