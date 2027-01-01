-- Snapshot 126 TEXT+DATING (Hats): Text wie WhatsApp in
-- Einzel/Gruppe/Raum/Dating-Match. Idempotent, NICHT
-- automatisch ausgefuehrt (Koordinator/D1 manuell).
-- Bestand: messages (Match-Text), chat_room_messages
-- (Raum/Gruppe-Text) existieren schon. Neu nur Einzel-Text.
CREATE TABLE IF NOT EXISTS friend_text_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id)
);
CREATE INDEX IF NOT EXISTS idx_friend_text_pair
  ON friend_text_messages(sender_id,receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_text_inbox
  ON friend_text_messages(receiver_id,read_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_text_client
  ON friend_text_messages(sender_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
-- Match-/Raum-Text-Indizes idempotent sicherstellen.
CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client
  ON messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room
  ON chat_room_messages(room_id,id);
-- Dating Undo/Boost/Filter/Super-Like: Bestandstabellen
-- swipes(super_like)/dating_preferences/user_entitlements,
-- kein neues Schema noetig.
