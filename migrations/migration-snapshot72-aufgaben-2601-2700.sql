-- Snapshot 72 Aufgaben 2601-2700: Handy-Zurueck eins zurueck, kein neues Spiel, alle 8 fehlerfrei.
-- Idempotent, Wallet nur MAX, nie senken. Admin nur MrFlammenfurz (Flag an fremdem Namen gibt nichts).
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_id, blocker_id);
CREATE INDEX IF NOT EXISTS idx_live_participants_guest ON live_participants(room_id, role, publishing);
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz');
