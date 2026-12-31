-- Snapshot 54 (KI8): Backend/API/Sicherheit, Aufgaben 871-880.
-- Idempotent, mehrfach ausfuehrbar. Keine Testpersonen, keine Seeds:
-- diese Migration legt KEINE Nutzer an und senkt nichts.
--
-- Haupt-Admin MrFlammenfurz (Aufgabe 878): nur ein bereits bestehendes
-- Konto mit Admin-Flag/Rang in der DB wird auf Superadmin angehoben
-- (Name allein vergibt keine Rechte, kein Auto-Admin bei Registrierung).
-- Nie degradieren/sperren/loeschen - hier steht kein solches Statement.
UPDATE users
SET role = 'superadmin', is_admin = 1, is_main_admin = 1
WHERE lower(username) = 'mrflammenfurz'
  AND (is_admin = 1 OR COALESCE(is_main_admin, 0) = 1
       OR role IN ('admin', 'superadmin'));

-- Wallet-Floor Haupt-Admin (Aufgabe 879): Coins >= 6.711.409.396,
-- Diamanten >= 55.500.000.000. Nur MAX-anhebend, nie senkend; fehlt
-- die Wallet-Zeile des Haupt-Admins, wird sie mit dem Floor angelegt.
INSERT INTO wallets (user_id, coins, diamonds)
SELECT id, 6711409396, 55500000000
FROM users
WHERE lower(username) = 'mrflammenfurz'
  AND (is_admin = 1 OR COALESCE(is_main_admin, 0) = 1
       OR role IN ('admin', 'superadmin'))
ON CONFLICT(user_id) DO UPDATE SET
  coins = MAX(wallets.coins, 6711409396),
  diamonds = MAX(wallets.diamonds, 55500000000),
  updated_at = CURRENT_TIMESTAMP;

-- Rate-Limits + E-Mail-Token (Aufgaben 872/876): Tabellen, die der
-- Router (ensureCompat) ohnehin anlegt - hier explizit fuer den
-- Operator, damit ein frischer DB-Stand ohne ersten Request bereit ist.
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (bucket, window_start)
);

CREATE TABLE IF NOT EXISTS email_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL CHECK (purpose IN ('verify', 'password_reset')),
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_email_tokens_user
  ON email_tokens (user_id, purpose);

-- Multi-Device (Aufgabe 874): Sessions je Konto schnell finden;
-- keine Geraete-Bindung, keine Ein-Geraet-Regel in dieser Migration.
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id);
