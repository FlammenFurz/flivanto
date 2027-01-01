-- Flivanto Snapshot 115, Aufgaben 6901-7000, Version 2027.01.01-111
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

-- ===== Abschnitt 6961-6970 (KI7 Backend) =====
-- 6961-6963: WhatsApp-Chatliste (GET /api/chat-rooms/whatsapp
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
-- 6964: Dating wie WhatsApp-Match-Chat: Voice-only + Anruf-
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
  media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_call_match
  ON dating_call_signals(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_receiver
  ON dating_call_signals(receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_room
  ON chatroom_voice_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_inbox
  ON friend_voice_messages(receiver_id,read_at,id);
-- 6965: 50 Test-Bots seedet NUR Haupt-Admin MrFlammenfurz
-- (Admin-Modus an) per POST /api/admin/test-bots/seed, echt
-- DB-registriert, ausgedachte bestaetigte .invalid-Mail,
-- oeffentlich is_test_bot + Roboter-Anzeigename, einloggen/
-- alles testen, jeder Bot eine
-- Support-Meldung (Seed meldet Erfolg nur mit Meldung in DB),
-- loeschbar nur Haupt-Admin, Bots nie Dating. Diese Migration
-- legt KEINE Bot-Zeilen an (Seed ausstehend, ehrlich).
-- AUDIT-P1-FIX (114): Bot-Passwort NICHT mehr aus Code/Bot-
-- Nummer ableitbar. Jeder Seed erzeugt je Bot ein neues
-- Zufallspasswort (nur PBKDF2-Hash in DB, Klartext einmal in
-- der Seed-Antwort an den Haupt-Admin) und loescht alle Bot-
-- Sessions (Rotation). Kein Secret in Code/Migration/Env.
-- WICHTIG: Migration allein rotiert NICHTS - Bots mit altem
-- Passwort gelten als kompromittiert, bis Haupt-Admin nach
-- Deploy einmal neu seedet oder Bots loescht. Anruf: nur
-- Signalisierung audio|video, ehrlich kein TURN/STUN-Server
-- (turn_available:false), direkte Verbindung kann scheitern.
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
-- 6966: Admin versteckt, Modus in DB, nur exakt MrFlammenfurz
-- ist Haupt-Admin, Modus-Schalter nur er, nie ausgesperrt/
-- Strike/Ban (Code). Fremder DB-Admin max. Moderator:
UPDATE users SET role='moderator'
 WHERE lower(trim(username)) <> 'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) IN
     ('admin','superadmin','super-admin','super_admin',
      'super admin','administrator','hauptadmin','mainadmin',
      'haupt-admin','haupt_admin','main-admin','main_admin');
-- Kein Modus wird hier gesetzt, Haupt-Admin bleibt unberuehrt.
-- 6966/6967: Wallet alles bis 0, Registrierung 18-120 nur
-- Ich-bin-kein-Roboter, Bestaetigungslink direkt eingeloggt,
-- Auto-Live-Polling leicht mit ETag/304 (GET /api/status +
-- /api/live-status + Chatliste/Dating-Poll): Code, keine
-- DB-Aenderung. 6968: Version 2027.01.01-111.
-- 6969/6970: Tests lokal, D1/Seed/Veroeffentlichung ausstehend.
SELECT 1;

-- KI9 6981-6990: YouTube komplett entfernt
-- Flivanto Snapshot 115, KI9, Aufgaben 6981-6990
-- Ziel-Version 2027.01.01-111. Nur Datei, NICHT ausgefuehrt,
-- NICHT veroeffentlicht (Integrator entscheidet/merged).
-- Bereich Moderation/Legacy:
-- 6981 Warnung 1/2, 3. Strike 1->7->30->permanent
--      (schwer/Wiederholung Schwelle 2): Code, Tabellen unten
--      nur idempotent sichern, keine Staende aendern.
-- 6982 CSAM sofort permanent + Sessions loeschen: Code.
-- 6983 Haupt-Admin (MrFlammenfurz) nie Warnung/Strike/Bann: Code.
-- 6984 Support-/Melder-/Einspruch-Kanal nie bestraft: Code.
-- 6985 Test-Bots nie Dating, kein Strike: Code.
-- 6986-6988 YouTube/Filter/Vorlagen komplett raus, ehrlich 410:
--      Code; Alt-Tabellen unten fallen (nur gemerkte Video-IDs/
--      Titel + Such-Cache, keine Nutzer-/Wallet-Daten).
-- 6989 Keine Fake-Erfolge (410 statt Erfolg, Einspruch-Fehler
--      ehrlich 503): Code.
-- 6990 Sauberer Code Richtung 10.000-Euro-Zielwert (ehrlich:
--      Wert machen echte Nutzer/Umsatz, keine Garantie).
CREATE TABLE IF NOT EXISTS moderation_warnings(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,
  source TEXT NOT NULL DEFAULT 'other',
  status TEXT NOT NULL DEFAULT 'active',seen_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_mod_warn_user
  ON moderation_warnings(user_id,status,id DESC);
CREATE TABLE IF NOT EXISTS moderation_strikes(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,
  days INTEGER,permanent INTEGER NOT NULL DEFAULT 0,until TEXT,
  revoked_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_mod_strike_user
  ON moderation_strikes(user_id,id DESC);
CREATE TABLE IF NOT EXISTS moderation_events(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,
  category TEXT,action TEXT NOT NULL,source TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS moderation_appeals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  text TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT);
-- YouTube komplett entfernt (6986): Alt-Daten der entfernten
-- Funktion loeschen statt weiter pflegen. Idempotent.
DROP TABLE IF EXISTS youtube_search_cache;
DROP TABLE IF EXISTS youtube_saved;
SELECT 1;
