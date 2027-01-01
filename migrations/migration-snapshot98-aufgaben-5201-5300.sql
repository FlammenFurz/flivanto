-- Snapshot98 idempotent. Firewall-Tabellen (heilen sich auch selbst),
-- Wallet-Floor = Gesamtwerterhalt (coins*149+diamonds*100>=6550000000004),
-- Heilung nur Diamanten-Anhebung bei Gesamtwert unter Floor, nie senken,
-- keine Per-Waehrung-MAX (Alles-Tausch bleibt stehen).
CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts);
CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start);
UPDATE wallets SET diamonds=diamonds+CAST((6550000000004-(coins*149+diamonds*100)+99)/100 AS INTEGER),updated_at=datetime('now')
 WHERE user_id IN (SELECT id FROM users WHERE lower(trim(username))='mrflammenfurz')
   AND typeof(coins) IN ('integer','real') AND typeof(diamonds) IN ('integer','real')
   AND coins*149+diamonds*100<6550000000004;
