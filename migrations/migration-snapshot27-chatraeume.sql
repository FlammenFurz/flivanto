-- Flivanto Snapshot 27 (KI1): Echte Text-Chaträume.
-- Idempotent: darf mehrfach laufen (nur CREATE ... IF NOT EXISTS und
-- MAX-anhebende Wallet-Floor-Updates). Erstellt keine Nutzer, keine
-- Testpersonen, keine Zahlung, senkt kein Guthaben.
-- Haupt-Admin-Wallet-Floor wie Snapshot 24/26: 6.711.409.396 Coins /
-- 55.500.000.000 Diamanten, nur MAX-anhebend, nie senkend.
-- Meldungen: eigene Tabelle chat_room_reports, weil reports.context
-- per CHECK auf ('dating','chat','profile') begrenzt ist und ein
-- Umbau der Bestandstabelle vermieden wird.

CREATE TABLE IF NOT EXISTS chat_rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 3 AND 60),
  description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=200),
  max_members INTEGER NOT NULL DEFAULT 200 CHECK(max_members BETWEEN 2 AND 200),
  last_message_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_last_message ON chat_rooms(last_message_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_creator ON chat_rooms(creator_id,id DESC);

CREATE TABLE IF NOT EXISTS chat_room_members (
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('creator','moderator','member')),
  last_read_message_id INTEGER NOT NULL DEFAULT 0,
  joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id)
);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_user ON chat_room_members(user_id,room_id);

CREATE TABLE IF NOT EXISTS chat_room_bans (
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  banned_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason TEXT CHECK(reason IS NULL OR length(reason)<=200),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id)
);

CREATE TABLE IF NOT EXISTS chat_room_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK((deleted_at IS NULL AND length(body) BETWEEN 1 AND 500)
    OR (deleted_at IS NOT NULL AND length(body)<=500)),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  deleted_at TEXT,
  deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room ON chat_room_messages(room_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_msg_client
  ON chat_room_messages(room_id,sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS chat_room_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  reported_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  message_id INTEGER REFERENCES chat_room_messages(id) ON DELETE SET NULL,
  reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other')),
  details TEXT CHECK(details IS NULL OR length(details)<=500),
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_chat_room_reports_status ON chat_room_reports(status,created_at);
CREATE INDEX IF NOT EXISTS idx_chat_room_reports_room ON chat_room_reports(room_id,id DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_reports_open_dedupe
  ON chat_room_reports(reporter_id,room_id,COALESCE(reported_user_id,0),COALESCE(message_id,0))
  WHERE status IN ('open','reviewing');

-- Bestehende Tabellen nur sicherstellen (Definitionen wie schema.sql),
-- falls eine Bestands-DB sie noch nicht hat. Keine Datenänderung.
CREATE TABLE IF NOT EXISTS blocks (
  blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(blocker_id,blocked_id),
  CHECK(blocker_id<>blocked_id)
);
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(bucket,window_start)
);

-- Haupt-Admin-Wallet-Floor erneut nur MAX-anhebend sichern
-- (nie senken, kein Nutzer wird erstellt; nur für bereits als
-- Haupt-Admin markierte Konten, wie Snapshot 24/26).
INSERT OR IGNORE INTO wallets(user_id, coins, diamonds)
 SELECT id, 6711409396, 55500000000 FROM users WHERE COALESCE(is_main_admin,0)=1;
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE COALESCE(is_main_admin,0)=1)
   AND (coins<6711409396 OR diamonds<55500000000);
