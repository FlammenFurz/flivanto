-- Snapshot 51: Aufgaben 531-540, Spiel-Engine an Spiele-Raeume ohne Stream.
-- Engine-Zustand (Sitze/Punkte/Runden/Gewinner) je Raum, versioniert.
CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')));
-- System-Nachrichten im Raum-Chat (user_id NULL, kind='system').
-- app.js ensureGameTables baut Altbestand beim ersten Zugriff um;
-- diese Migration macht dasselbe vorab. Nur einmal ausfuehren.
ALTER TABLE game_room_messages RENAME TO game_room_messages_old51;
CREATE TABLE game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')));
INSERT INTO game_room_messages(id,room_id,user_id,kind,body,created_at) SELECT id,room_id,user_id,'chat',body,created_at FROM game_room_messages_old51;
DROP TABLE game_room_messages_old51;
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id);
-- Wallet nie senken: nur MAX-anhebend (Floor Haupt-Admin).
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz') AND (coins<6711409396 OR diamonds<55500000000);
