-- Snapshot 51: Aufgaben 501-600, zehn KIs + Spiele-Raeume mit Engine.
-- Idempotent (mehrfach ausfuehrbar). Engine-Zustand je Raum:
CREATE TABLE IF NOT EXISTS game_rooms(id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'code' CHECK(visibility IN ('public','code')),join_code TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','playing','ended')),max_players INTEGER NOT NULL DEFAULT 4,ai_fillers INTEGER NOT NULL DEFAULT 0,ai_strength TEXT NOT NULL DEFAULT 'normal' CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')),started_at TEXT,ended_at TEXT);
CREATE TABLE IF NOT EXISTS game_room_members(room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'player' CHECK(role IN ('player','spectator')),ai_slot INTEGER,joined_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(room_id,user_id));
-- Neue Installationen: Nachrichten gleich mit kind (chat/system).
-- Altbestand ohne kind baut app.js ensureGameTables beim ersten
-- Zugriff einmalig um (siehe migration-snapshot51-aufgaben-531-540.sql,
-- deren Umbau-Teil NICHT idempotent ist und nur einmal laufen darf;
-- diese Datei hier ist dagegen mehrfach ausfuehrbar).
CREATE TABLE IF NOT EXISTS game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id);
-- Wallet nie senken: nur MAX-anhebend (Floor Haupt-Admin).
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz') AND (coins<6711409396 OR diamonds<55500000000);
