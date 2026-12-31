-- Snapshot 28: YouTube statt Upload, private Chaträume, Bilder,
-- Admin-Meldungen, Live-Zuschauer/Gäste. Idempotent; Spalten legt die
-- API zusätzlich selbst per PRAGMA-Prüfung an. Wallet nur MAX-anhebend.
CREATE TABLE IF NOT EXISTS operator_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS chat_room_invites (room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,invited_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE INDEX IF NOT EXISTS idx_chat_room_invites_user ON chat_room_invites(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS chat_room_join_requests (room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE INDEX IF NOT EXISTS idx_chat_room_join_requests_room ON chat_room_join_requests(room_id,created_at);
CREATE TABLE IF NOT EXISTS chat_room_message_images (message_id INTEGER PRIMARY KEY REFERENCES chat_room_messages(id) ON DELETE CASCADE,mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp')),data_base64 TEXT NOT NULL CHECK(length(data_base64) BETWEEN 16 AND 349528),width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 12 AND 262144),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS youtube_saved (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id TEXT NOT NULL CHECK(length(video_id)=11),title TEXT,author TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id));
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz')
   AND (coins<6711409396 OR diamonds<55500000000);
INSERT OR IGNORE INTO operator_migrations (name) VALUES ('snapshot28-youtube-chatraeume');
