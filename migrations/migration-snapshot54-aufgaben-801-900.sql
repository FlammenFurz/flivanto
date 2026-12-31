-- Snapshot 54, Aufgaben 801-900, zehn KIs. Idempotent. Wallet nur MAX-anhebend, nie senken.
-- Teil 1: Spiel-Engine 831-840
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

-- Teil 2: Backend/Sicherheit 871-880
-- Snapshot 54 (KI8): Backend/API/Sicherheit, Aufgaben 871-880.
-- Idempotent, mehrfach ausfuehrbar. Keine Testpersonen, keine Seeds:
-- diese Migration legt KEINE Nutzer an und senkt nichts.
--
-- Haupt-Admin MrFlammenfurz (Aufgabe 878): nur ein bereits bestehendes
-- Konto mit Admin-Flag/Rang in der DB wird auf Superadmin angehoben
-- (Name allein vergibt keine Rechte, kein Auto-Admin bei Registrierung).
-- Nie degradieren/sperren/loeschen - hier steht kein solches Statement.
UPDATE users
SET role = 'superadmin', is_admin = 1, is_main_admin = 1
WHERE lower(username) = 'mrflammenfurz'
  AND (is_admin = 1 OR COALESCE(is_main_admin, 0) = 1
       OR role IN ('admin', 'superadmin'));

-- Wallet-Floor Haupt-Admin (Aufgabe 879): Coins >= 6.711.409.396,
-- Diamanten >= 55.500.000.000. Nur MAX-anhebend, nie senkend; fehlt
-- die Wallet-Zeile des Haupt-Admins, wird sie mit dem Floor angelegt.
INSERT INTO wallets (user_id, coins, diamonds)
SELECT id, 6711409396, 55500000000
FROM users
WHERE lower(username) = 'mrflammenfurz'
  AND (is_admin = 1 OR COALESCE(is_main_admin, 0) = 1
       OR role IN ('admin', 'superadmin'))
ON CONFLICT(user_id) DO UPDATE SET
  coins = MAX(wallets.coins, 6711409396),
  diamonds = MAX(wallets.diamonds, 55500000000),
  updated_at = CURRENT_TIMESTAMP;

-- Rate-Limits + E-Mail-Token (Aufgaben 872/876): Tabellen, die der
-- Router (ensureCompat) ohnehin anlegt - hier explizit fuer den
-- Operator, damit ein frischer DB-Stand ohne ersten Request bereit ist.
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (bucket, window_start)
);

CREATE TABLE IF NOT EXISTS email_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL CHECK (purpose IN ('verify', 'password_reset')),
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_email_tokens_user
  ON email_tokens (user_id, purpose);

-- Multi-Device (Aufgabe 874): Sessions je Konto schnell finden;
-- keine Geraete-Bindung, keine Ein-Geraet-Regel in dieser Migration.
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id);
