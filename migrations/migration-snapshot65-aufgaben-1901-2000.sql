-- Snapshot 65 Aufgaben 1901-2000: kein neues Spiel, alle 8 Spiele fehlerfrei, ganze App.
-- Keine neue Tabelle noetig.
-- Wallet-Floor nur anheben, nie senken:
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
