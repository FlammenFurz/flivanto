-- Snapshot 24 (KI4 Wallet/Shop/Geschenke/Admin/Sicherheit), idempotent:
-- mehrfach ausfuehrbar, senkt nie ein Guthaben, erstellt keine Nutzer.
-- Voraussetzung: users/wallets existieren (schema.sql bzw. Bestand).
-- Haupt-Admin nur fuer das bereits designierte Konto (is_admin/is_main_admin/
-- Admin-Rang in der DB); der Name allein vergibt nichts, kein Testkonto.
UPDATE users SET role='superadmin', is_admin=1, is_main_admin=1
 WHERE lower(username)='mrflammenfurz'
   AND (COALESCE(is_admin,0)=1 OR COALESCE(is_main_admin,0)=1 OR role IN ('admin','superadmin'));
UPDATE users SET role='superadmin', is_admin=1 WHERE COALESCE(is_main_admin,0)=1;
-- Legacy-Flag synchron: is_admin-Konten ohne Rang werden admin, danach
-- spiegelt is_admin exakt admin/superadmin (Degradierung wirkt ueberall).
UPDATE users SET role='admin'
 WHERE COALESCE(is_admin,0)=1 AND COALESCE(role,'user') IN ('user','moderator')
   AND COALESCE(is_main_admin,0)=0;
UPDATE users SET is_admin=CASE WHEN role IN ('admin','superadmin') OR COALESCE(is_main_admin,0)=1 THEN 1 ELSE 0 END;
-- Wallet des Haupt-Admins: Zeile sichern, Floor nur MAX-anhebend
-- (6.711.409.396 Coins / 55.500.000.000 Diamanten, nie darunter).
INSERT OR IGNORE INTO wallets(user_id, coins, diamonds)
 SELECT id, 6711409396, 55500000000 FROM users WHERE COALESCE(is_main_admin,0)=1;
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE COALESCE(is_main_admin,0)=1)
   AND (coins<6711409396 OR diamonds<55500000000);
-- Indizes fuer Idempotenz-/Rate-Limit-/Gastfreigabe-Pfade (falls fehlend).
CREATE INDEX IF NOT EXISTS idx_live_gift_events_host_applied ON live_gift_events(host_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_shop_purchases_applied ON shop_purchases(user_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_guest_requests_status ON live_guest_requests(room_id,status);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_rate_limits_window ON rate_limits(window_start);
