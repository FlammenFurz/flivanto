-- Flivanto Snapshot 124 (KI9, Aufgaben 7881-7890)
-- Zielversion 2027.01.01-120. NICHT ausgefuehrt, nur Datei.
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Entfernte Funktionen (YouTube, Filter,
-- Vorlagen/Effekte, eigene Videos, Beitraege/Highlights, Feed,
-- Create, extra Videochat, Social-Login, Textchat ausserhalb
-- Live/Spiele) sind im Code entfernt / Routen ehrlich 410.
-- Diese Migration loescht KEINE Alt-Tabellen und KEINE Daten:
-- videos/comments/feed_*/social_*/studio_* bleiben in der
-- Bestands-DB unangetastet (kein DROP, kein Datenverlust).
-- Nur idempotente Tabellen (IF NOT EXISTS) + Indizes fuer
-- Bot-Orphan-Cleanup, Support und Wallet. Keine Nutzer/Bots
-- anlegen: 50 Test-Bots seedet nur der Haupt-Admin in der App
-- (echt DB, bestaetigte .invalid-Mail, Zufallspasswort je
-- Seed, erkennbar, Support-Meldung je Bot, nie Dating).
-- Wallet ohne Floor, alles bis 0, nie negativ; Bestand und
-- Guthaben werden nicht veraendert. Admin versteckt in DB.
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
    CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  started_at TEXT,ended_at TEXT,client_room_id TEXT);
CREATE TABLE IF NOT EXISTS live_rooms (
  id TEXT PRIMARY KEY,
  host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Flivanto Live',
  status TEXT NOT NULL DEFAULT 'live' CHECK(status IN ('live','ended')),
  likes_count INTEGER NOT NULL DEFAULT 0,
  gift_coins INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  heartbeat_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,ended_at TEXT);
CREATE TABLE IF NOT EXISTS reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL,reported_id INTEGER NOT NULL,
  context TEXT NOT NULL,reason TEXT NOT NULL,details TEXT,
  message_id INTEGER,status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,resolved_by INTEGER,target_user_id INTEGER,
  target_type TEXT NOT NULL DEFAULT 'profile',target_id TEXT);
CREATE TABLE IF NOT EXISTS admin_audit(
  id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER,
  action TEXT NOT NULL,target_user_id INTEGER,
  details TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS chat_room_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL,room_id INTEGER NOT NULL,
  reported_user_id INTEGER,message_id INTEGER,
  reason TEXT NOT NULL,details TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,resolved_by INTEGER,central_report_id INTEGER);
CREATE TABLE IF NOT EXISTS voice_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL,reported_user_id INTEGER NOT NULL,
  context TEXT NOT NULL,voice_id INTEGER NOT NULL,
  room_id INTEGER,match_id INTEGER,
  reason TEXT NOT NULL,details TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,resolved_by INTEGER,central_report_id INTEGER);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta INTEGER NOT NULL DEFAULT 0,
  idempotency_key TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_game_rooms_host124
  ON game_rooms(host_id,id);
CREATE INDEX IF NOT EXISTS idx_live_rooms_host124
  ON live_rooms(host_id,id);
CREATE INDEX IF NOT EXISTS idx_reports_resolved124
  ON reports(resolved_by,id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_actor124
  ON admin_audit(actor_id,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_reports_resolved124
  ON chat_room_reports(resolved_by,id);
CREATE INDEX IF NOT EXISTS idx_voice_reports_resolved124
  ON voice_reports(resolved_by,id);
CREATE INDEX IF NOT EXISTS idx_support_bug_status_user124
  ON support_bug_reports(status,user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_created124
  ON wallet_transactions(user_id,created_at DESC,id DESC);
