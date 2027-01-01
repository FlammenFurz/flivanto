-- Snapshot 107 Aufgaben 6101-6200 (KI7 Backend 6161-6170)
-- Nur Datei, NICHT ausgefuehrt/veroeffentlicht.
-- Registrierung: echter Grund (reason) + retryable/
-- retry_after_seconds/account_created, Mail-Retry nur bei
-- transientem Fehler (429/5xx/Netz), Anbieter-Auth/Ablehnung
-- ehrlich ohne Retry-Versprechen - reine Code-Aenderung.
-- Login: DB-Fehler ehrlich 503 statt 401/500 - Code.
-- 50 Test-Bots: seedet nur der Haupt-Admin per
-- POST /api/admin/test-bots/seed (echt DB-registriert,
-- bestaetigte .invalid-Mail, Passwort als Bot erkennbar,
-- oeffentlich is_test_bot, einloggen + alles testen, Seed
-- verifiziert die DB-Zeilen zurueck und uebernimmt nie ein
-- Nicht-Bot-Konto). Diese Migration legt KEINE Bot-Zeilen an.
-- Support-Meldungen loeschbar (einzeln+Bulk) NUR Haupt-Admin
-- mit Admin-Modus an, sonst versteckt 404; Support/Bug-Reports
-- in support_bug_reports (unten idempotent angelegt).
-- Wallet: alles bis 0 benutzbar, nie negativ, kein Floor/
-- Auffuellen - diese Migration aendert KEINEN Wallet-Stand.
-- Admin nur MrFlammenfurz, Modus ueber DB (users.admin_mode),
-- oeffentlich versteckt; Firewall sperrt den Haupt-Admin mit
-- korrektem Passwort/gueltiger Session nie aus - Code +
-- fw-Tabellen unten. Kein Admin wird hier vergeben.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC);
CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts);
CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start);
-- users.is_test_bot/admin_mode/suspended_until und fehlende
-- Spalten/Unique-Indizes heilt der App-Code per ALTER/Dedupe
-- (SQLite kennt kein ADD COLUMN IF NOT EXISTS); Unique-Indizes
-- hier bewusst nicht, weil Alt-Duplikate erst der Code
-- zusammenfuehrt.
