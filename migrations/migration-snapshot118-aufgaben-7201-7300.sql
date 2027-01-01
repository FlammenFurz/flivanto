-- Flivanto Snapshot 118, Aufgaben 7201-7300, Version 2027.01.01-114
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht/geseedet.
-- Idempotent (CREATE ... IF NOT EXISTS + Updates, die beim
-- zweiten Lauf nichts mehr aendern), D1-sicher (kein PRAGMA,
-- kein ADD COLUMN ohne IF NOT EXISTS - SQLite kennt das nicht,
-- Spalten heilt der Code per sqlite_master-Probe), keine
-- Secrets, keine Datenloeschung, kein Wallet-Stand wird
-- angefasst (alles bis 0, kein Floor, nie negativ: Code).

-- ===== Abschnitt 7261-7270 (KI7 Backend) =====
-- 7261-7263 WhatsApp-Chatliste Gruppen+Einzel (auch leer)+
-- Dating, Dating-Gate vor Limit, Ungelesen-Count = volles
-- Gate, Mitglieder-Vorschau je Raum, Offset/next_offset,
-- ETag ganze Antwort. Text ehrlich voice_only (Code).
-- Tabellen nur wenn fehlend:
CREATE TABLE IF NOT EXISTS chatroom_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL,sender_id INTEGER NOT NULL,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT,audio_hash TEXT,deleted_at TEXT,deleted_by INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS friend_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT,audio_hash TEXT,read_at TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id));
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_room
  ON chatroom_voice_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_sender
  ON chatroom_voice_messages(sender_id,room_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_inbox
  ON friend_voice_messages(receiver_id,read_at,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_user_room
  ON chat_room_members(user_id,room_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_room_role
  ON chat_room_members(room_id,role,user_id);
-- 7264 Dating Match Voice-only + Anruf audio|video, nur Match
-- UND beidseitig Dating-Profil/Stadt/grob/sichtbar/nicht
-- suspendiert (Gate app=chatrooms), Bots nie, Standort grob
-- nur Swipe, Koordinaten nie, alte Signale >10 Min. kein
-- Replay, STUN wie Live/Chat (Code), kein TURN ehrlich
-- (turn_available:false, stun_available:true):
CREATE TABLE IF NOT EXISTS matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,UNIQUE(user_a_id,user_b_id));
CREATE TABLE IF NOT EXISTS dating_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL,sender_id INTEGER NOT NULL,
  receiver_id INTEGER NOT NULL,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT,audio_hash TEXT,read_at TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS dating_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL,sender_id INTEGER NOT NULL,
  receiver_id INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN
    ('ring','offer','answer','ice','accept','decline','hangup','ended')),
  call_id TEXT NOT NULL,payload TEXT,
  media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_call_match
  ON dating_call_signals(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_match_created
  ON dating_call_signals(match_id,created_at,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_receiver
  ON dating_call_signals(receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match
  ON dating_voice_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_voice_inbox
  ON dating_voice_messages(receiver_id,read_at,id);
CREATE INDEX IF NOT EXISTS idx_matches_active_a
  ON matches(user_a_id,id DESC) WHERE unmatched_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_matches_active_b
  ON matches(user_b_id,id DESC) WHERE unmatched_at IS NULL;
-- 7265 50 Test-Bots nur Haupt-Admin seed/loeschbar, echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, is_test_bot +
-- Roboter-Name, einloggen/alles testen (Profil+Wallet in
-- DB verifiziert), Support-Meldung je Bot, nie Dating.
-- Passwort Zufall je Seed, nur Hash, Klartext einmal in
-- Seed-Antwort, Rotation loescht Sessions, kein Secret in
-- Code/Migration/Env. Migration legt KEINE Bots an:
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status
  ON support_bug_reports(status,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_user_title
  ON support_bug_reports(user_id,title,id);
CREATE INDEX IF NOT EXISTS idx_users_test_bot ON users(is_test_bot,id);
CREATE INDEX IF NOT EXISTS idx_users_username_lower
  ON users(lower(trim(username)));
-- 7266 Admin versteckt DB, nur MrFlammenfurz Haupt-Admin,
-- Modus nur er, nie ausgesperrt; Fremd-Admin max. Moderator
-- inkl. Flags bereinigen (zweiter Lauf: 0 Zeilen):
UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND (lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin')
     OR COALESCE(is_admin,0) IN (1,'1')
     OR lower(trim(CAST(COALESCE(is_admin,'') AS TEXT)))='true'
     OR COALESCE(is_main_admin,0) IN (1,'1')
     OR lower(trim(CAST(COALESCE(is_main_admin,'') AS TEXT)))='true');
CREATE INDEX IF NOT EXISTS idx_users_admin
  ON users(is_main_admin,is_admin,role);
-- 7267 Wallet bis 0 nie negativ, Premium-Extras per Coins/
-- Diamanten ehrlich, Echtgeld aus (Code);
-- 7268 Auto-Status nur exakte TestBot1..50 + Version
-- 2027.01.01-114; Registrierung 18-120 nur Ich-bin-kein-
-- Roboter, Bestaetigung direkt eingeloggt, Polling
-- ETag/304: Code. 7269/7270 Tests lokal, D1/Seed/Deploy
-- ausstehend (nicht veroeffentlicht, keine Live-DB).
CREATE INDEX IF NOT EXISTS idx_friend_voice_pair_rev
  ON friend_voice_messages(receiver_id,sender_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_receiver_created
  ON dating_call_signals(receiver_id,created_at,id);
CREATE INDEX IF NOT EXISTS idx_dating_voice_sender
  ON dating_voice_messages(sender_id,match_id,id);
SELECT 1;
