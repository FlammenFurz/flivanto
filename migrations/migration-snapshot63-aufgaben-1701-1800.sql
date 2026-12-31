-- Snapshot 63 Aufgaben 1701-1800: alle 8 Spiele fehlerfrei, kein neues Spiel.
-- Keine neue Tabelle noetig (Spielstand in bestehenden Tabellen).
-- Wallet-Floor nur anheben, nie senken:
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
