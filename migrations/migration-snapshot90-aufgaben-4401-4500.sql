-- Snapshot 90, Aufgaben 4401-4500. Idempotent. Wallet nur MAX, nie senken.
-- Admin versteckt: Modus ueber users.admin_mode (Router-Compat legt Spalte an),
-- Admin nur MrFlammenfurz, fremdes DB-Admin max. Moderator (Server-Gate).
-- Alles Sprachnachricht ausser Live/Spiele (dort Text ODER Voice).
-- Standort nur grob nur Dating/Swipe; Premium nur Extras Basis gratis.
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
CREATE TABLE IF NOT EXISTS game_voice_messages (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
         sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
         data_base64 TEXT NOT NULL DEFAULT '',
         byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
         duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
         client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
         audio_hash TEXT, deleted_at TEXT,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS comment_voice_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,target_type TEXT NOT NULL CHECK(target_type IN ('video')),target_id INTEGER NOT NULL,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),data_base64 TEXT NOT NULL DEFAULT '',byte_size INTEGER NOT NULL DEFAULT 0,duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),audio_hash TEXT,moderation_status TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden')),deleted_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Wallet-Floor Haupt-Admin nur anheben/reparieren, nie senken (MAX-only, wallets!):
UPDATE wallets SET
 coins=CASE WHEN typeof(coins) IN ('integer','real') THEN MAX(coins,6711409396) ELSE 6711409396 END,
 diamonds=CASE WHEN typeof(diamonds) IN ('integer','real') THEN MAX(diamonds,55500000000) ELSE 55500000000 END
WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
