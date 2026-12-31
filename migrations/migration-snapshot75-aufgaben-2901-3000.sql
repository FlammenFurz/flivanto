-- Snapshot 75 Aufgaben 2901-3000: kein neues Spiel, alle 8 fehlerfrei, ganze App.
-- Idempotent, Wallet nur MAX, nie senken. Admin nur MrFlammenfurz:
-- fremde Admin-Flaggen/Raenge auf moderator deckeln (Wallet unberuehrt).
UPDATE users SET role='moderator', is_admin=0, is_main_admin=0
 WHERE lower(username)<>'mrflammenfurz'
   AND (COALESCE(is_main_admin,0)=1 OR COALESCE(is_admin,0)=1 OR role IN ('admin','superadmin'));
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz');
