-- Snapshot 58, Aufgaben 1201-1300, zehn KIs. Idempotent.
-- Kniffel (kniffel) komplett neu echt gebaut und hinzugefuegt;
-- Mensch aergere dich nicht (ludo), Vier gewinnt (vier-gewinnt) und
-- Tic-Tac-Toe (tic-tac-toe) bleiben. Genau 4 Spiele ueberall,
-- alte Spiel-IDs werden abgelehnt. Keine Schema-Aenderung noetig,
-- Engine-Zustand (Wuerfel je Spieler, Wertungsblock) bleibt JSON in
-- game_room_state / live_games.state.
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
