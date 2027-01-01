-- Flivanto Snapshot 127 (KI7, Aufgaben 8161-8170)
-- Zielversion 2027.01.01-123. NICHT ausgefuehrt, nur Datei.
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Text ist echt (Einzel/Gruppe/Raum/
-- Dating-Match), Dating Swipe/Undo echt, Bots nie Dating.
-- Diese Migration loescht KEINE Alt-Tabellen und KEINE
-- Daten: kein DROP, kein Datenverlust, keine Nutzer/Bots.
-- 50 Test-Bots seedet/loescht nur der Haupt-Admin in der App
-- (echt DB, bestaetigte .invalid-Mail, Zufallspasswort je
-- Seed nur Hash, 🤖 erkennbar, Support-Meldung je Bot nur
-- Haupt-Admin sichtbar, nie Dating/Anruf).
-- Nur idempotente Tabellen (IF NOT EXISTS, korrigierte
-- Definitionen fuer fehlende Tabellen) + Indizes. CHECKs
-- lassen sich in SQLite/D1 nicht per ALTER an Bestandstabellen
-- nachruesten (kein Tabellen-Rebuild mit Datenrisiko): auf
-- einer Bestands-DB wirken hier die Indizes, die neuen CHECKs
-- gelten fuer frische DBs aus schema.sql bzw. hier neu
-- angelegte Tabellen. users wird vorausgesetzt (wie 126).
-- Wallet ohne Floor, alles bis 0, nie negativ; Bestand und
-- Guthaben werden nicht veraendert. Admin versteckt in DB,
-- Modus nur eigenes Konto MrFlammenfurz.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS swipes (
  from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT,
  PRIMARY KEY (from_user_id, to_user_id),
  CHECK(from_user_id<>to_user_id),
  CHECK(super_like=0 OR liked=1));
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT, unmatched_by INTEGER,
  UNIQUE (user_a_id, user_b_id),
  CHECK(user_a_id<user_b_id));
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  bubble_design TEXT, read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id));
CREATE TABLE IF NOT EXISTS friend_text_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id));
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
CREATE TABLE IF NOT EXISTS chat_room_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK((deleted_at IS NULL AND length(body) BETWEEN 1 AND 500)
    OR (deleted_at IS NOT NULL AND length(body)<=500)),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  deleted_at TEXT,
  deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client
  ON messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_text_client
  ON friend_text_messages(sender_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_msg_client
  ON chat_room_messages(room_id,sender_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_swipes_undo127
  ON swipes(from_user_id,COALESCE(updated_at,created_at) DESC,to_user_id DESC);
CREATE INDEX IF NOT EXISTS idx_swipes_likes127
  ON swipes(to_user_id,liked,super_like DESC,created_at DESC,from_user_id DESC);
CREATE INDEX IF NOT EXISTS idx_friend_text_unread127
  ON friend_text_messages(receiver_id,deleted_at,read_at,sender_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_text_sender127
  ON friend_text_messages(sender_id,deleted_at,receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_messages_unread127
  ON messages(receiver_id,read_at,match_id,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room_deleted127
  ON chat_room_messages(room_id,deleted_at,id);
