-- Flivanto Snapshot 114, Aufgaben 6801-6900, Version 2027.01.01-110
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht. Idempotent
-- (CREATE IF NOT EXISTS + Updates, die beim zweiten Lauf nichts
-- mehr aendern), D1-sicher (kein PRAGMA, kein ADD COLUMN ohne
-- IF NOT EXISTS - SQLite kennt das nicht, Spalten heilt der
-- Code per sqlite_master-Probe, u. a.
-- chat_room_members.last_read_voice_id fuer WhatsApp-
-- Gruppen-Ungelesen), keine Secrets, keine Datenloeschung,
-- kein Wallet-Stand wird angefasst (alles bis 0, kein
-- Schutz/Floor, nie negativ, Ueberziehung ehrlich ablehnen:
-- Code, keine DB-Aenderung).

-- ===== Abschnitt 6861-6870 (KI7 Backend) =====
-- 6861-6863: WhatsApp-Chatliste (GET /api/chat-rooms/whatsapp
-- + /poll mit ETag/304): Gruppenchats (chat_rooms, nur eigene
-- Mitgliedschaft) + Einzel-Chats (friend_voice_messages, nur
-- gegenseitige Freunde) + Dating-Match-Chats in einer Liste
-- mit Typ, letzter Voice (ohne Audio-Daten), Zeit, ungelesen
-- und Mitgliedern; POST .../whatsapp/groups erstellt private
-- Gruppe mit Mitgliedern, POST .../whatsapp/direct oeffnet
-- Einzel-Chat, POST .../whatsapp/read markiert gelesen.
-- Text wird ehrlich voice_only abgelehnt (Code). Tabellen nur
-- anlegen, wenn sie fehlen; Alt-Tabellen heilt der Code:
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
-- 6864: Dating wie WhatsApp-Match-Chat: Voice-only + Anruf-
-- Signalisierung, nur nach Match, Bots nie Dating, Standort
-- grob nur Swipe, Koordinaten nie in Antworten (Code):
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
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_call_match
  ON dating_call_signals(match_id,id);
-- 6865: 50 Test-Bots seedet NUR Haupt-Admin MrFlammenfurz
-- (Admin-Modus an) per POST /api/admin/test-bots/seed, echt
-- DB-registriert, ausgedachte bestaetigte .invalid-Mail,
-- Passwort als Bot erkennbar, oeffentlich is_test_bot +
-- Roboter-Anzeigename, einloggen/alles testen, jeder Bot eine
-- Support-Meldung (Seed meldet Erfolg nur mit Meldung in DB),
-- loeschbar nur Haupt-Admin, Bots nie Dating. Diese Migration
-- legt KEINE Bot-Zeilen an (Seed ausstehend, ehrlich).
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
-- 6866: Admin versteckt, Modus in DB, nur exakt MrFlammenfurz
-- ist Haupt-Admin, Modus-Schalter nur er, nie ausgesperrt/
-- Strike/Ban (Code). Fremder DB-Admin max. Moderator:
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin');
-- Kein Modus wird hier gesetzt, Haupt-Admin bleibt unberuehrt.
-- 6866/6867: Wallet alles bis 0, Registrierung 18-120 nur
-- Ich-bin-kein-Roboter, Bestaetigungslink direkt eingeloggt,
-- Auto-Live-Polling leicht mit ETag/304 (GET /api/status +
-- /api/live-status + Chatliste/Dating-Poll): Code, keine
-- DB-Aenderung. 6868: Version 2027.01.01-110.
-- 6869: Tests lokal, D1/Seed/Veroeffentlichung ausstehend.
SELECT 1;
