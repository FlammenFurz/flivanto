-- Flivanto Snapshot 121, Aufgaben 7561-7570 (KI7),
-- Zielversion 2027.01.01-117.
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
-- Tabellen zuerst IF NOT EXISTS (Alt-DB ohne Mail-Token/
-- Social/Dating-Signale/Spiel-Nachrichten/Support/Wallet
-- darf am Index nicht scheitern), dann Indizes fuer Bot-
-- Seed/Liste/Status (Mail lower), Rotations-Cleanup
-- (Mail-Token/Social je Nutzer), Dating-Signal-Polling,
-- Spiel-Chat und Wallet-Verlauf. DDL = Code-/Schema-Variante.
CREATE TABLE IF NOT EXISTS email_tokens(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  purpose TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,used_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS social_identities(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  provider TEXT NOT NULL,provider_user_id TEXT NOT NULL,
  email_at_link TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at TEXT,UNIQUE(provider,provider_user_id),
  UNIQUE(user_id,provider));
CREATE TABLE IF NOT EXISTS dating_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL,sender_id INTEGER NOT NULL,
  receiver_id INTEGER NOT NULL,kind TEXT NOT NULL,
  call_id TEXT NOT NULL,payload TEXT,
  media TEXT NOT NULL DEFAULT 'audio',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS game_room_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL,user_id INTEGER,
  kind TEXT NOT NULL DEFAULT 'chat',body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  client_msg_id TEXT);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS wallets(
  user_id INTEGER PRIMARY KEY,
  coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),
  diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_users_email_lower121
  ON users(lower(trim(email)));
CREATE INDEX IF NOT EXISTS idx_email_tokens_user121
  ON email_tokens(user_id,id);
CREATE INDEX IF NOT EXISTS idx_social_identities_user121
  ON social_identities(user_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_match121
  ON dating_call_signals(match_id,id);
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room121
  ON game_room_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_support_bug_user121
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_wallets_user121
  ON wallets(user_id);
SELECT 1;
