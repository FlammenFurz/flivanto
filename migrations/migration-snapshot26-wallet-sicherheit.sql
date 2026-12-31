-- Flivanto Snapshot 26 (KI4): Wallet/Shop/Admin/Sicherheit.
-- Idempotent: darf mehrfach laufen. Erstellt keine Nutzer, senkt
-- kein Guthaben, keine Zahlung, kein Testkonto.
-- Haupt-Admin-Wallet-Floor: 6.711.409.396 Coins /
-- 55.500.000.000 Diamanten, nur MAX-anhebend.

-- Claim-Tabellen: bezahlte Live-Extras (boost/fog/hammer/time) und
-- Admin-Wallet-Adjustments werden atomar/idempotent gebucht
-- (applied 0->2->1 + claim_token). Kein Effekt ohne Abbuchung,
-- keine doppelte Abbuchung bei Retry.
CREATE TABLE IF NOT EXISTS live_extra_charges (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,room_id TEXT NOT NULL,action TEXT NOT NULL CHECK(action IN ('boost','fog','hammer','time')),coins INTEGER NOT NULL CHECK(coins>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS admin_wallet_adjustments (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER NOT NULL,target_user_id INTEGER NOT NULL,currency TEXT NOT NULL CHECK(currency IN ('coins','diamonds')),delta INTEGER NOT NULL CHECK(delta<>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(actor_id,idempotency_key));
CREATE INDEX IF NOT EXISTS idx_live_extra_charges_user ON live_extra_charges(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_admin_wallet_adjustments_target ON admin_wallet_adjustments(target_user_id,id DESC);

-- Haupt-Admin-Identitaet/Rang-Sync (wie Snapshot 24, nur fuer
-- bereits als Admin markierte Konten; der Name allein vergibt
-- nichts) und Wallet-Floor nur MAX-anhebend.
UPDATE users SET role='superadmin', is_admin=1, is_main_admin=1
 WHERE lower(username)='mrflammenfurz'
   AND (COALESCE(is_admin,0)=1 OR COALESCE(is_main_admin,0)=1 OR role IN ('admin','superadmin'));
UPDATE users SET role='superadmin', is_admin=1 WHERE COALESCE(is_main_admin,0)=1;
UPDATE users SET role='admin'
 WHERE COALESCE(is_admin,0)=1 AND COALESCE(role,'user') IN ('user','moderator')
   AND COALESCE(is_main_admin,0)=0;
UPDATE users SET is_admin=CASE WHEN role IN ('admin','superadmin') OR COALESCE(is_main_admin,0)=1 THEN 1 ELSE 0 END;
INSERT OR IGNORE INTO wallets(user_id, coins, diamonds)
 SELECT id, 6711409396, 55500000000 FROM users WHERE COALESCE(is_main_admin,0)=1;
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE COALESCE(is_main_admin,0)=1)
   AND (coins<6711409396 OR diamonds<55500000000);
