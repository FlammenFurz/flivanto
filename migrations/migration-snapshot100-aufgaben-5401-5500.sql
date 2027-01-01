-- Snapshot 100 Aufgaben 5401-5500 Version 2027.01.01-96
-- Wallet komplett frei: KEIN Floor/Mindestguthaben, alle Coins und
-- Diamanten benutzbar, Stand darf 0 werden, nie negativ, kein
-- Auto-Auffuellen. Diese Migration aendert KEINE Guthabenstaende
-- (kein MAX, kein Seed mit Betraegen) und erstellt keine Nutzer.
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO wallets(user_id, coins, diamonds)
 SELECT id, 0, 0 FROM users WHERE COALESCE(is_main_admin,0)=1 AND lower(username)='mrflammenfurz';
