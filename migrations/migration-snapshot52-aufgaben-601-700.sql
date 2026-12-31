-- Snapshot 52: Aufgaben 601-700, zehn KIs + 3D-Spielbretter + Profil maximal.
-- Idempotent (mehrfach ausfuehrbar). Keine neuen Tabellen noetig:
-- 3D-Bretter/Wuerfel/Animationen sind Anzeige, Zuege weiter ueber
-- bestehende Engine (game_rooms/game_room_state aus Snapshot 51).
-- Profilbild-Upload/Banner/Links brauchen noch Media-Speicher im
-- Backend (ehrlich im UI als nicht gespeichert gemeldet, kein Fake).
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id);
-- Wallet nie senken: nur MAX-anhebend (Floor Haupt-Admin).
UPDATE wallets SET coins=MAX(coins,6711409396),diamonds=MAX(diamonds,55500000000) WHERE user_id IN (SELECT id FROM users WHERE lower(username)='mrflammenfurz') AND (coins<6711409396 OR diamonds<55500000000);
