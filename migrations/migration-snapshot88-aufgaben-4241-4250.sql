-- Snapshot 88, Aufgaben 4241-4250 (KI5). Idempotent. Wallet nur MAX, nie senken.
-- Premium Dating "Wer mag mich": Likes schnell finden.
CREATE INDEX IF NOT EXISTS idx_swipes_to_liked ON swipes(to_user_id,liked,super_like,created_at);
-- Standort nur fuer Dating: wer Dating aus hat, behaelt keinen groben Standort.
UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL
WHERE COALESCE(dating_visible,0)=0 AND (coarse_lat IS NOT NULL OR coarse_lon IS NOT NULL);
-- Wallet-Floor Haupt-Admin nur anheben, nie senken (MAX-only):
UPDATE users SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
WHERE username='MrFlammenfurz';
