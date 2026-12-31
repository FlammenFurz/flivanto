-- Snapshot 61 Aufgaben 1501-1600 Memory. Keine neue Tabelle nötig (Spielstand in bestehenden Tabellen).
-- Wallet-Floor nur anheben, nie senken:
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
