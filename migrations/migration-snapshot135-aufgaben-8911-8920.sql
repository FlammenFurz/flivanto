-- Snapshot 135 (KI2, Aufgaben 8911-8920): Spiele-Raeume.
-- Genau 1 aktiver Raum je Ersteller, Ersteller ist genau
-- ein Spieler-Mitglied, keine Doppelraeume. Mensch-Regeln
-- (ein Wuerfel, 10 s erst nach Animation, Pflichtschlagen/
-- Blitz/Arschtritt) sind Server-Code, keine DB-Spalten.
-- Idempotent (2x OK). NICHT live ausfuehren (Integrator).
-- Achtung Integrator: aeltere aktive Doppelraeume desselben
-- Erstellers werden mit Kindern geloescht (neuester bleibt),
-- auch wenn Gaeste drin sind - sonst ist der Unique-Index
-- nicht moeglich. Beendete Raeume/Chat bleiben stehen.
-- Voraussetzung: users-Tabelle (Code heilt Kernspalten).
CREATE TABLE IF NOT EXISTS game_rooms(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'code'
    CHECK(visibility IN ('public','code')),
  join_code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'waiting'
    CHECK(status IN ('waiting','playing','ended')),
  max_players INTEGER NOT NULL DEFAULT 4,
  ai_fillers INTEGER NOT NULL DEFAULT 0,
  ai_strength TEXT NOT NULL DEFAULT 'normal'
    CHECK(ai_strength IN ('leicht','normal')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  started_at TEXT,ended_at TEXT,client_room_id TEXT);
CREATE TABLE IF NOT EXISTS game_room_members(
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'player'
    CHECK(role IN ('player','spectator')),
  ai_slot INTEGER,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS game_room_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  client_msg_id TEXT);
CREATE TABLE IF NOT EXISTS game_room_state(
  room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,
  state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS game_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT
    CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- Verwaiste Kinder (Raum/Konto weg) raus, Kinder zuerst.
DELETE FROM game_voice_messages
 WHERE NOT EXISTS(SELECT 1 FROM game_rooms r
                   WHERE r.id=game_voice_messages.room_id);
DELETE FROM game_room_messages
 WHERE NOT EXISTS(SELECT 1 FROM game_rooms r
                   WHERE r.id=game_room_messages.room_id);
DELETE FROM game_room_state
 WHERE NOT EXISTS(SELECT 1 FROM game_rooms r
                   WHERE r.id=game_room_state.room_id);
DELETE FROM game_room_members
 WHERE NOT EXISTS(SELECT 1 FROM game_rooms r
                   WHERE r.id=game_room_members.room_id)
    OR NOT EXISTS(SELECT 1 FROM users u
                   WHERE u.id=game_room_members.user_id);

-- Aktiver Raum ohne Ersteller-Konto: beendet ist er schon
-- (Host weg), Kinder + Raum weg. Beendete bleiben Historie.
DELETE FROM game_voice_messages WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id));
DELETE FROM game_room_messages WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id));
DELETE FROM game_room_state WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id));
DELETE FROM game_room_members WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id));
DELETE FROM game_rooms
 WHERE status IN ('waiting','playing')
   AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=game_rooms.host_id);

-- Keine Doppelraeume: je Ersteller bleibt der neueste aktive
-- Raum, aeltere aktive mit Kindern weg (s. Kopf).
DELETE FROM game_voice_messages WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND EXISTS(SELECT 1 FROM game_rooms n
                 WHERE n.host_id=r.host_id AND n.id>r.id
                   AND n.status IN ('waiting','playing')));
DELETE FROM game_room_messages WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND EXISTS(SELECT 1 FROM game_rooms n
                 WHERE n.host_id=r.host_id AND n.id>r.id
                   AND n.status IN ('waiting','playing')));
DELETE FROM game_room_state WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND EXISTS(SELECT 1 FROM game_rooms n
                 WHERE n.host_id=r.host_id AND n.id>r.id
                   AND n.status IN ('waiting','playing')));
DELETE FROM game_room_members WHERE room_id IN(
  SELECT r.id FROM game_rooms r
   WHERE r.status IN ('waiting','playing')
     AND EXISTS(SELECT 1 FROM game_rooms n
                 WHERE n.host_id=r.host_id AND n.id>r.id
                   AND n.status IN ('waiting','playing')));
DELETE FROM game_rooms
 WHERE status IN ('waiting','playing')
   AND EXISTS(SELECT 1 FROM game_rooms n
               WHERE n.host_id=game_rooms.host_id
                 AND n.id>game_rooms.id
                 AND n.status IN ('waiting','playing'));

-- Ersteller genau ein Spieler-Mitglied (PK verhindert
-- Dubletten): fehlende Mitgliedschaft eintragen, Zuschauer-
-- Rolle des Erstellers in aktivem Raum auf Spieler heilen.
INSERT OR IGNORE INTO game_room_members(room_id,user_id,role)
SELECT r.id,r.host_id,'player' FROM game_rooms r
 WHERE r.status IN ('waiting','playing')
   AND EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id)
   AND NOT EXISTS(SELECT 1 FROM game_room_members m
                   WHERE m.room_id=r.id AND m.user_id=r.host_id);
UPDATE game_room_members SET role='player'
 WHERE role<>'player'
   AND EXISTS(SELECT 1 FROM game_rooms r
               WHERE r.id=game_room_members.room_id
                 AND r.host_id=game_room_members.user_id
                 AND r.status IN ('waiting','playing'));

-- Genau 1 aktiver Raum je Ersteller, hart in der DB.
-- (Beendete Raeume zaehlen nicht, Chat bleibt lesbar.)
CREATE UNIQUE INDEX IF NOT EXISTS idx_game_rooms_one_active_host135
  ON game_rooms(host_id) WHERE status IN ('waiting','playing');
CREATE INDEX IF NOT EXISTS idx_game_room_members_user135
  ON game_room_members(user_id,room_id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_host_status135
  ON game_rooms(host_id,status,id);
