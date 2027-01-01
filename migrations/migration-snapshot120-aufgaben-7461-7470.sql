-- Flivanto Snapshot 120, Aufgaben 7461-7470 (KI7),
-- Zielversion 2027.01.01-116.
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht/geseedet.
-- Idempotent (CREATE ... IF NOT EXISTS, 2x SQLite getestet),
-- D1-sicher (kein PRAGMA, kein ADD COLUMN), keine Secrets,
-- keine Datenloeschung, Bestand/Wallet unberuehrt (kein
-- Floor, alles bis 0, nie negativ: Code+CHECK in wallets).
-- Keine Nutzer/Bots anlegen: 50 Test-Bots seedet nur der
-- Haupt-Admin in der App (echt DB, bestaetigte .invalid-
-- Mail exakt je Bot, Zufallspasswort je Seed nur Hash +
-- einmal in Seed-Antwort, 🤖 erkennbar, Support-Meldung
-- je Bot, nie Dating/Anruf, nur Haupt-Admin seed/loeschbar).
-- Tabellen zuerst IF NOT EXISTS (Alt-DB ohne Support/Live-
-- Voice/Voice-Reports darf am Index nicht scheitern), dann
-- Indizes fuer Support-Pagination/Filter + Bot-Delete-
-- Orphan-Cleanup. DDL = Code-/Schema-Variante.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS live_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,user_id INTEGER NOT NULL,
  mime TEXT NOT NULL,data_base64 TEXT NOT NULL,
  byte_size INTEGER NOT NULL,duration_ms INTEGER NOT NULL,
  client_msg_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(room_id,user_id,client_msg_id));
CREATE TABLE IF NOT EXISTS game_room_members(
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'player'
    CHECK(role IN ('player','spectator')),
  ai_slot INTEGER,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS voice_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  context TEXT NOT NULL CHECK(context IN ('room','dating','friend')),
  voice_id INTEGER NOT NULL,
  room_id INTEGER REFERENCES chat_rooms(id) ON DELETE SET NULL,
  match_id INTEGER,
  reason TEXT NOT NULL CHECK(reason IN
    ('spam','harassment','fake_profile','underage_suspected',
     'sexual_content','scam','other')),
  details TEXT CHECK(details IS NULL OR length(details)<=500),
  status TEXT NOT NULL DEFAULT 'open'
    CHECK(status IN ('open','reviewing','actioned','dismissed')),
  central_report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  CHECK(reporter_id<>reported_user_id));
CREATE INDEX IF NOT EXISTS idx_support_bug_user
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status
  ON support_bug_reports(status,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_cat_status
  ON support_bug_reports(category,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_game_room_members_user
  ON game_room_members(user_id,room_id);
CREATE INDEX IF NOT EXISTS idx_live_voice_user
  ON live_voice_messages(user_id,id);
CREATE INDEX IF NOT EXISTS idx_voice_reports_reporter
  ON voice_reports(reporter_id,id);
CREATE INDEX IF NOT EXISTS idx_voice_reports_reported
  ON voice_reports(reported_user_id,id);
SELECT 1;
