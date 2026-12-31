-- Snapshot 54 (KI4): Spiel-Engine Backend (Aufgaben 831-840).
-- Idempotent, mehrfach ausfuehrbar. Der Engine-Zustand (Zuege, Punkte,
-- Runden, Gewinner, versteckte Loesungen/Karten/Schiffe, Bot-Sitze)
-- liegt als JSON in game_room_state.state; neue Engine-Felder
-- (game_over, discard_pile, seen, wrong_cells, taps_scored) brauchen
-- keine Spalten. Diese Migration stellt nur die Raum-Tabellen sicher
-- (Raum ohne Stream per Code/Link, Zuschauer, Spiel-Chat) und haelt
-- die KI-Staerke auf leicht|normal (Standard normal). Wallet wird
-- nicht angefasst.

CREATE TABLE IF NOT EXISTS game_rooms(id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'code' CHECK(visibility IN ('public','code')),join_code TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','playing','ended')),max_players INTEGER NOT NULL DEFAULT 4,ai_fillers INTEGER NOT NULL DEFAULT 0,ai_strength TEXT NOT NULL DEFAULT 'normal' CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')),started_at TEXT,ended_at TEXT);
CREATE TABLE IF NOT EXISTS game_room_members(room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'player' CHECK(role IN ('player','spectator')),ai_slot INTEGER,joined_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_game_rooms_join_code ON game_rooms(join_code);

-- Staerke ehrlich begrenzen: alles ausser leicht wird normal
-- (Standard = normales Spielerniveau, keine ueberstarke KI).
UPDATE game_rooms SET ai_strength='normal'
 WHERE ai_strength IS NULL OR ai_strength NOT IN ('leicht','normal');
