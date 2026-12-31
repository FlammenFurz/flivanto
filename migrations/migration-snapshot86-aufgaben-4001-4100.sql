-- Snapshot 86 Aufgaben 4001-4100: ganze Plattform, neues Logo, kein neues Spiel, alle 8 fehlerfrei.
-- Kein falscher Datenbank-Fehler (Router DDL/Gate Retry + Probe). Idempotent, Wallet nur MAX, nie senken.
UPDATE users SET role='moderator', is_admin=0, is_main_admin=0
 WHERE lower(username)<>'mrflammenfurz'
   AND (COALESCE(is_main_admin,0)=1 OR COALESCE(is_admin,0)=1 OR role IN ('admin','superadmin'));
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz');
