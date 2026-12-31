-- Flivanto Snapshot 30: Anmelde-/Registrier-Animation (nur Frontend).
-- Idempotent, keine neuen Tabellen, Wallet nur MAX-anhebend, nie senken.
CREATE TABLE IF NOT EXISTS operator_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz')
   AND (coins<6711409396 OR diamonds<55500000000);
INSERT OR IGNORE INTO operator_migrations (name) VALUES ('snapshot30-anmelde-animation');
