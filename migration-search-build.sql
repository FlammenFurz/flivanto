-- Flivanto Suche-Bau (2026-12-31): fehlende P0/P1-Funktionen.
-- Idempotent: Tabellen/Indizes mit IF NOT EXISTS.
-- Zusatzspalten (videos.pinned_at, users.deactivated_at,
-- profiles.activity_read_at, sessions.user_agent/last_seen_at,
-- live_memberships.cancelled_at) legt die API idempotent selbst an
-- (ensureSearchBuildTables / ensureLiveTables), weil SQLite kein
-- "ADD COLUMN IF NOT EXISTS" kennt. Diese Datei darf mehrfach laufen.

CREATE TABLE IF NOT EXISTS video_saves (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, video_id)
);

CREATE TABLE IF NOT EXISTS video_reposts (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, video_id)
);

CREATE TABLE IF NOT EXISTS video_shares (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_video_shares_video ON video_shares(video_id);

-- "Nicht interessiert" (30 Tage, je Creator) / Creator ausblenden (bis Ruecknahme).
CREATE TABLE IF NOT EXISTS feed_feedback (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  creator_id INTEGER NOT NULL,
  video_id INTEGER NOT NULL DEFAULT 0,
  kind TEXT NOT NULL CHECK(kind IN ('not_interested','hide_creator')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, kind, creator_id, video_id)
);

-- Zuschauer-Wuensche im Live: Punkte nur aus echten Geschenken.
CREATE TABLE IF NOT EXISTS live_wishes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,
  host_id INTEGER NOT NULL,
  label TEXT NOT NULL,
  gift_name TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','fulfilled','closed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fulfilled_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_live_wishes_room ON live_wishes(room_id, status, id);

-- Play-Together-Warteliste: Zuschauer melden sich, Host holt sie als Gast.
CREATE TABLE IF NOT EXISTS live_play_queue (
  room_id TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','invited','declined','left')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_live_play_queue_room ON live_play_queue(room_id, status, created_at);
