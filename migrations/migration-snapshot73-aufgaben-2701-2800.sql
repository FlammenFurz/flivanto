-- Snapshot 73 Aufgaben 2701-2800: kein neues Spiel, alle 8 fehlerfrei, ganze App.
-- Idempotent, Wallet nur MAX, nie senken. Admin nur MrFlammenfurz.
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_id, blocker_id);
CREATE INDEX IF NOT EXISTS idx_live_participants_guest ON live_participants(room_id, role, publishing);
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz');
