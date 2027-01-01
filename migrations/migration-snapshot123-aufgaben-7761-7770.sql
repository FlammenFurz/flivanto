-- Flivanto Snapshot 123, Aufgaben 7761-7770 (KI7),
-- Zielversion 2027.01.01-119.
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht/geseedet.
-- Idempotent (CREATE ... IF NOT EXISTS, 2x SQLite getestet),
-- D1-sicher (kein PRAGMA, kein ADD COLUMN), keine Secrets,
-- keine Datenloeschung, Bestand/Wallet unberuehrt (kein
-- Floor, alles bis 0, nie negativ: Code+CHECK in wallets).
-- Keine Nutzer/Bots anlegen: 50 Test-Bots seedet nur der
-- Haupt-Admin in der App (echt DB, bestaetigte .invalid-
-- Mail exakt je Bot, Zufallspasswort je Seed nur Hash +
-- einmal in Seed-Antwort, 🤖 erkennbar, Support-Meldung
-- je Bot, nie Dating/Anruf, nur Haupt-Admin seed/loeschbar,
-- Rotation loescht Sessions/Mail-Token/Social-Login).
-- Router 123 (ETag konto-gebunden, dating/matches Voice-
-- only, Call-Signal kein Text-Kanal, 410-Aliase) braucht
-- kein neues Schema; nur Indizes fuer Session-Rotation,
-- Dating-Voice-Polling-Cursor und Dating-Discover (grob,
-- nur Swipe). Tabellen zuerst IF NOT EXISTS (Alt-DB ohne
-- diese Tabellen darf am Index nicht scheitern), DDL =
-- Schema-Spalten vereinfacht ohne FK (App heilt Spalten).
CREATE TABLE IF NOT EXISTS sessions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS dating_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
  mime TEXT NOT NULL,data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL,client_msg_id TEXT,
  audio_hash TEXT,read_at TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS profiles(
  user_id INTEGER PRIMARY KEY,
  account_visibility TEXT NOT NULL DEFAULT 'public',
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  coarse_lat REAL,coarse_lon REAL);
CREATE INDEX IF NOT EXISTS idx_sessions_user_expires123
  ON sessions(user_id,expires_at);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match_deleted123
  ON dating_voice_messages(match_id,deleted_at,id);
CREATE INDEX IF NOT EXISTS idx_profiles_dating_coarse123
  ON profiles(dating_visible,dating_suspended,coarse_lat,coarse_lon);
SELECT 1;
