-- Snapshot 60 Aufgaben 1401-1500 Domino. Keine neue Tabelle nötig (Spielstand in bestehenden Tabellen).
-- Wallet-Floor nur anheben, nie senken:
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
