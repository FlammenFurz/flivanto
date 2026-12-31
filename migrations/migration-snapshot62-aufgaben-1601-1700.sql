-- Snapshot 62 Aufgaben 1601-1700 Quiz. Keine neue Tabelle noetig.
-- Wallet-Floor nur MAX-anhebend, nie senken.
UPDATE wallets SET coins = MAX(coins, 6711409396) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
UPDATE wallets SET diamonds = MAX(diamonds, 55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
