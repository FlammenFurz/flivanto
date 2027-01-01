-- Snapshot96 idempotent, Wallet nur MAX nie senken
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(trim(username))='mrflammenfurz');
