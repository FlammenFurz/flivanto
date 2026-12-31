-- Snapshot 44: interaktive Geschenke + Spiele-Raum. Idempotent.
CREATE TABLE IF NOT EXISTS live_gift_effects (id INTEGER PRIMARY KEY AUTOINCREMENT,gift_event_id INTEGER NOT NULL UNIQUE,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,effect_type TEXT NOT NULL CHECK(effect_type IN ('poll','vote','question','wheel','song','music_request')),payload TEXT NOT NULL DEFAULT '{}',status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','queued','done','closed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_live_gift_effects_room ON live_gift_effects(room_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_gift_effects_queue ON live_gift_effects(room_id,effect_type,status,id);
-- Wallet nie senken: nur MAX-anhebend (Floor Haupt-Admin).
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz') AND (coins<6711409396 OR diamonds<55500000000);
