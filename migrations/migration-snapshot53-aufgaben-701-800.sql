-- Snapshot 53 (KI2): Profilbild/Banner/Links (Aufgaben 711-720).
-- Idempotent, mehrfach ausfuehrbar. Die App legt dieselben Tabellen
-- beim ersten Gebrauch selbst an (ensureProfileTables in src/app.js),
-- diese Migration ist nur die explizite Operator-Variante.
-- Bilddaten als Base64 in profile_media (wie Chat-Bilder), getrennt
-- von der User-Zeile, damit /api/me und Listen keine Bilddaten laden.
-- Kappen nach Kompression: Avatar 300 KB, Banner 600 KB (Server
-- erzwingt; CHECK hier nur die groessere Banner-Grenze).
-- users.avatar_url existiert bereits im Schema und wird von der App
-- synchron auf /api/profile/avatar/<username>?v=<etag> gehalten;
-- fehlt die Spalte in einer Alt-DB, ergaenzt die App sie per
-- PRAGMA-Pruefung (SQLite kennt kein ADD COLUMN IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS profile_media (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK(kind IN ('avatar','banner')),
  mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp','image/gif')),
  data_base64 TEXT NOT NULL,
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 16 AND 614400),
  width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),
  height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),
  etag TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY(user_id, kind)
);

CREATE TABLE IF NOT EXISTS profile_links (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  links_json TEXT NOT NULL DEFAULT '[]' CHECK(length(links_json) <= 4096),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
