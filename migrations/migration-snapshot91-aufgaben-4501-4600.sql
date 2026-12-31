-- Snapshot 91, Aufgaben 4501-4600. Idempotent. Wallet nur MAX, nie senken.
-- Freunde-Voice-Backend (nur gegenseitige Freunde, Voice-only), Admin versteckt
-- (Modus ueber users.admin_mode, Admin nur MrFlammenfurz, fremdes DB-Admin max.
-- Moderator), alles Sprachnachricht ausser Live/Spiele (dort Text ODER Voice).
-- Standort nur grob nur Dating/Swipe; Premium nur Extras Basis gratis.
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
CREATE INDEX IF NOT EXISTS idx_friend_voice_pair ON friend_voice_messages(sender_id,receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_inbox ON friend_voice_messages(receiver_id,read_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_voice_client ON friend_voice_messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
-- Wallet-Floor Haupt-Admin nur anheben/reparieren, nie senken (MAX-only, wallets!):
UPDATE wallets SET
 coins=CASE WHEN typeof(coins) IN ('integer','real') THEN MAX(coins,6711409396) ELSE 6711409396 END,
 diamonds=CASE WHEN typeof(diamonds) IN ('integer','real') THEN MAX(diamonds,55500000000) ELSE 55500000000 END
WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
