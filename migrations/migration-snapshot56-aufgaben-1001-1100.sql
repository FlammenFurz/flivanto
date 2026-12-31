-- Snapshot 56, Aufgaben 1001-1100, zehn KIs. Idempotent.
-- Vier gewinnt (vier-gewinnt) komplett neu echt gebaut und hinzugefuegt;
-- Mensch aergere dich nicht (ludo) bleibt. Keine anderen Spiele
-- (Engine/Liste/Live bieten nur ludo + vier-gewinnt an, altes
-- Ratespiel im Live entfernt). Keine Schema-Aenderung noetig,
-- Engine-Zustand bleibt JSON in game_room_state / live_games.state.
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
