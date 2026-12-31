-- Snapshot 22: Nachrichtenblasen-Design fuer alle Chats des Nutzers,
-- wirksam nur fuer Nachrichten, die NACH dem Speichern gesendet werden.
--
-- Spalten (alle TEXT, NULL = Standard/Altbestand):
--   users.bubble_design               aktuelle Einstellung (kanonisches JSON)
--   users.bubble_design_valid_from    Zeitpunkt des letzten Speicherns
--   messages.bubble_design            Design-Kopie beim Senden (DM-Chat)
--   live_messages.bubble_design       Design-Kopie beim Senden (Live-Chat,
--                                     nur kind='chat')
-- Alte Nachrichten behalten ihr altes Design bzw. NULL und werden nie
-- nachtraeglich umgeschrieben.
--
-- SQLite/D1 kennt kein "ADD COLUMN IF NOT EXISTS". Die vier Spalten legt
-- die API deshalb idempotent selbst an (PRAGMA-Check vor ALTER TABLE):
-- src/router.js ensureCompat() beim ersten Request sowie
-- ensureBubbleDesignColumns() in src/legacy.js vor jedem Bubble-/Chat-
-- Zugriff. schema.sql enthaelt die Spalten fuer neue DBs. Diese Datei
-- selbst ist idempotent und darf mehrfach laufen; sie senkt nie ein
-- Guthaben und legt keine Nutzer/Testpersonen an.
CREATE TABLE IF NOT EXISTS operator_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Wallet-Grenze Haupt-Admin nur anhebend per MAX(...), nie senken:
-- Coins mind. 6711409396, Diamanten mind. 55500000000.
-- Greift nur, wenn das Konto mrflammenfurz existiert,
-- E-Mail-bestaetigt und is_admin=1 ist.
UPDATE wallets
   SET coins=MAX(coins,6711409396),
       diamonds=MAX(diamonds,55500000000),
       updated_at=CURRENT_TIMESTAMP
 WHERE user_id=(SELECT id FROM users
                 WHERE lower(username)='mrflammenfurz'
                   AND email_verified_at IS NOT NULL
                   AND is_admin=1);
INSERT OR IGNORE INTO operator_migrations (name) VALUES ('snapshot22-bubble-design');
-- Keine Zahlung, Stadt/Birthday unveraendert.
