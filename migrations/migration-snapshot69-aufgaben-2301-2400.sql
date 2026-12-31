-- Snapshot 69 Aufgaben 2301-2400: kein neues Spiel, Mensch-Mitte Logo, Wuerfeln erst nach Zugende.
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_id, blocker_id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_public ON game_rooms(visibility, status, id DESC);
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE username='MrFlammenfurz');
