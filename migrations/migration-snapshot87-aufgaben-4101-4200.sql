-- Snapshot 87, Aufgaben 4101-4200. Idempotent. Wallet nur MAX, nie senken.
-- Dating ausschliesslich Sprachnachricht: Tabelle spiegelt chatrooms.js.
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
  audio_hash TEXT,
  read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match ON dating_voice_messages(match_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_voice_client ON dating_voice_messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
-- Wallet-Floor Haupt-Admin nur anheben, nie senken (MAX-only):
UPDATE users SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
WHERE username='MrFlammenfurz';
