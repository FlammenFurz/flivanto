-- Snapshot 64 Aufgaben 1801-1900: Anfang Willkommen/erste Schritte, kein neues Spiel, 8 Spiele fehlerfrei.
-- Keine neue Tabelle noetig (Onboarding gesehen geraete-lokal, Einladung ehrlicher App-Link).
-- Wallet-Floor nur anheben, nie senken:
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
