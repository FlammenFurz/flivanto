-- Snapshot 48: Aufgaben 201-300, zehn KIs. Idempotent.
-- Wallet nie senken: nur MAX-anhebend (Floor Haupt-Admin).
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz') AND (coins<6711409396 OR diamonds<55500000000);
