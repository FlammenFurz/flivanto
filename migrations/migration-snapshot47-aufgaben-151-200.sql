-- Snapshot 47: Aufgaben 151-200. Idempotent, nur Indizes.
-- Wallet nie senken: nur MAX-anhebend (Floor Haupt-Admin).
CREATE INDEX IF NOT EXISTS idx_live_gift_events_sender_applied ON live_gift_events(sender_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_gift_events_sender_applied ON gift_events(sender_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_treasure_claims_user ON live_treasure_claims(user_id,applied,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_id,blocker_id);
CREATE INDEX IF NOT EXISTS idx_mod_appeals_status ON moderation_appeals(status,id DESC);
CREATE INDEX IF NOT EXISTS idx_reports_open_id ON reports(status,id DESC);
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz') AND (coins<6711409396 OR diamonds<55500000000);
