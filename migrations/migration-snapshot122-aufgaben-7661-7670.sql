-- Flivanto Snapshot 122, Aufgaben 7661-7670 (KI7),
-- Zielversion 2027.01.01-118.
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht/geseedet.
-- Idempotent (CREATE/DROP ... IF EXISTS, 2x SQLite getestet),
-- D1-sicher (kein PRAGMA, kein ADD COLUMN), keine Secrets,
-- keine Datenloeschung, Bestand/Wallet unberuehrt (kein
-- Floor, alles bis 0, nie negativ: Code+CHECK in wallets).
-- Keine Nutzer/Bots anlegen: 50 Test-Bots seedet nur der
-- Haupt-Admin in der App (echt DB, bestaetigte .invalid-
-- Mail exakt je Bot, Zufallspasswort je Seed nur Hash +
-- einmal in Seed-Antwort, 🤖 erkennbar, Support-Meldung
-- je Bot, nie Dating/Anruf, nur Haupt-Admin seed/loeschbar,
-- Rotation loescht Sessions/Mail-Token/Social-Login).
-- Tabellen zuerst IF NOT EXISTS (Alt-DB ohne diese Tabellen
-- darf am Index nicht scheitern), dann exakte Duplikat-
-- Indizes entfernen (122/7669, nur Index, keine Daten) und
-- Indizes fuer Orphan-Cleanup der Bot-/Konto-Loeschung,
-- Admin-Audit-Zielsuche und Dating-Anrufer. DDL = Schema-
-- Spalten, vereinfacht ohne FK (App loescht Kinder selbst).
CREATE TABLE IF NOT EXISTS comments(
  id INTEGER PRIMARY KEY AUTOINCREMENT,video_id INTEGER,
  live_session_id INTEGER,user_id INTEGER NOT NULL,body TEXT,
  moderation_status TEXT NOT NULL DEFAULT 'visible',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS videos(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  title TEXT,description TEXT,video_url TEXT,thumbnail_url TEXT,
  views INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  visibility TEXT NOT NULL DEFAULT 'public',
  moderation_status TEXT NOT NULL DEFAULT 'visible');
CREATE TABLE IF NOT EXISTS live_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,
  user_id INTEGER NOT NULL,kind TEXT NOT NULL DEFAULT 'chat',
  body TEXT,gift_name TEXT,coins INTEGER NOT NULL DEFAULT 0,
  bubble_design TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_memberships(
  host_id INTEGER NOT NULL,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,expires_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  cancelled_at TEXT,payment_token TEXT,
  PRIMARY KEY(host_id,user_id,kind));
CREATE TABLE IF NOT EXISTS chat_room_bans(
  room_id INTEGER NOT NULL,user_id INTEGER NOT NULL,
  banned_by INTEGER,reason TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS chat_room_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,body TEXT,client_msg_id TEXT,
  deleted_at TEXT,deleted_by INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
  body TEXT,client_msg_id TEXT,bubble_design TEXT,read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS moderation_appeals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  text TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  decided_at TEXT);
CREATE TABLE IF NOT EXISTS follow_events(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  follower_id INTEGER NOT NULL,following_id INTEGER NOT NULL,
  delta INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS video_view_events(
  id INTEGER PRIMARY KEY AUTOINCREMENT,video_id INTEGER NOT NULL,
  viewer_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS admin_audit(
  id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER,
  action TEXT NOT NULL,target_user_id INTEGER,
  details TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS email_verification_tokens(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS dating_calls(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  caller_id INTEGER NOT NULL,callee_id INTEGER NOT NULL,
  kind TEXT,status TEXT,started_at TEXT,ended_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- 122/7669 exakte Duplikate (gleiche Spalten wie Alt-Index
-- bzw. PK) - nur Index weg, keine Daten, idempotent.
DROP INDEX IF EXISTS idx_sessions_expires;
DROP INDEX IF EXISTS idx_chat_room_members_user_room;
DROP INDEX IF EXISTS idx_email_tokens_user121;
DROP INDEX IF EXISTS idx_social_identities_user121;
DROP INDEX IF EXISTS idx_dating_call_match121;
DROP INDEX IF EXISTS idx_game_room_messages_room121;
DROP INDEX IF EXISTS idx_support_bug_user121;
DROP INDEX IF EXISTS idx_wallets_user121;
CREATE INDEX IF NOT EXISTS idx_comments_user122 ON comments(user_id,id);
CREATE INDEX IF NOT EXISTS idx_videos_user122 ON videos(user_id,id);
CREATE INDEX IF NOT EXISTS idx_live_messages_user122 ON live_messages(user_id,id);
CREATE INDEX IF NOT EXISTS idx_live_memberships_user122 ON live_memberships(user_id,host_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_bans_user122 ON chat_room_bans(user_id,room_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_sender122 ON chat_room_messages(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_messages_sender122 ON messages(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver122 ON messages(receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_moderation_appeals_user122 ON moderation_appeals(user_id,id);
CREATE INDEX IF NOT EXISTS idx_follow_events_follower122 ON follow_events(follower_id,id);
CREATE INDEX IF NOT EXISTS idx_video_view_viewer122 ON video_view_events(viewer_id,id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_target122 ON admin_audit(target_user_id,id);
CREATE INDEX IF NOT EXISTS idx_email_verif_user122 ON email_verification_tokens(user_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_calls_caller122 ON dating_calls(caller_id,id);
SELECT 1;
