-- Snapshot 66 Aufgaben 2001-2100: kein neues Spiel, alle 8 Spiele fehlerfrei, ganze App.
-- Keine neue Tabelle noetig. Indizes fuer Block-Pruefungen in Spielraeumen (idempotent).
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_id, blocker_id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_public ON game_rooms(visibility, status, id DESC);
-- Wallet-Floor nur anheben, nie senken:
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
