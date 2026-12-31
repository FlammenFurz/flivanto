-- Snapshot 88, Aufgaben 4201-4300. Idempotent. Wallet nur MAX, nie senken.
-- Admin-Modus-Schalter nur MrFlammenfurz, alles ueber die Datenbank:
-- Spalte legt der Router-Compat-Lauf an (users.admin_mode INTEGER
-- NOT NULL DEFAULT 1, schema.sql), hier kein ALTER (nicht idempotent).
-- Admin in DB eintragen (users.role/is_admin) darf nur Haupt-Admin
-- MrFlammenfurz (Server-Gate), kein Admin-Badge oeffentlich.
-- Live Text ODER Sprachnachricht:
CREATE TABLE IF NOT EXISTS live_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,
  user_id INTEGER NOT NULL,mime TEXT NOT NULL,data_base64 TEXT NOT NULL,
  byte_size INTEGER NOT NULL,duration_ms INTEGER NOT NULL,
  client_msg_id TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(room_id,user_id,client_msg_id));
-- Dating nur Sprachnachricht (Tabelle spiegelt chatrooms.js):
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
CREATE INDEX IF NOT EXISTS idx_dating_voice_match ON dating_voice_messages(match_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_voice_client ON dating_voice_messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_swipes_to_liked ON swipes(to_user_id,liked,super_like,created_at);
-- Standort nur fuer Dating: wer Dating aus hat, behaelt keinen groben Standort.
UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL
WHERE COALESCE(dating_visible,0)=0 AND (coarse_lat IS NOT NULL OR coarse_lon IS NOT NULL);
-- Wallet-Floor Haupt-Admin nur anheben, nie senken (MAX-only, wallets!):
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
