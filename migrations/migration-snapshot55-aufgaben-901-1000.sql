-- Snapshot 55, Aufgaben 901-1000, zehn KIs. Idempotent.
-- Mensch aergere dich nicht komplett neu; alle anderen Spiele geloescht
-- (Engine/Liste/Live bieten nur noch ludo an, alte Raeume anderer Spiele
-- sind nicht mehr startbar: game_rebuilding). Keine Schema-Aenderung noetig,
-- Engine-Zustand bleibt JSON in game_room_state.
-- Wallet-Floor Haupt-Admin: nur MAX-anhebend, nie senkend.
INSERT INTO wallets (user_id, coins, diamonds)
SELECT id, 6711409396, 55500000000
FROM users
WHERE lower(username) = 'mrflammenfurz'
  AND (is_admin = 1 OR COALESCE(is_main_admin, 0) = 1
       OR role IN ('admin', 'superadmin'))
ON CONFLICT(user_id) DO UPDATE SET
  coins = MAX(wallets.coins, 6711409396),
  diamonds = MAX(wallets.diamonds, 55500000000),
  updated_at = CURRENT_TIMESTAMP;
-- KI-Staerke ehrlich begrenzen: Standard normal, keine ueberstarke KI.
UPDATE game_rooms SET ai_strength='normal'
 WHERE ai_strength IS NULL OR ai_strength NOT IN ('leicht','normal');
