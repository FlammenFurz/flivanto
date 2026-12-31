-- Flivanto Snapshot 25: Gesichtsfilter-Tracking + Oberflaeche (Frontend).
-- Keine neuen Tabellen noetig. Idempotent, Wallet wird nur MAX-angehoben,
-- niemals gesenkt. Haupt-Admin-Floor bleibt bestehen.
UPDATE wallets SET coins=MAX(coins,6711409396), diamonds=MAX(diamonds,55500000000)
 WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz')
   AND (coins<6711409396 OR diamonds<55500000000);
