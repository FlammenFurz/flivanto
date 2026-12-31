-- Snapshot 41: alles funktionsfaehig geprueft/repariert + News-Bereich (UI).
-- Idempotent, Wallet nur MAX-anhebend, nie senken.
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz')
   AND (coins<6711409396 OR diamonds<55500000000);
