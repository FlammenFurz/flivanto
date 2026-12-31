-- Flivanto Snapshot 92 Aufgaben 4601-4700 Version 2027.01.01-88
-- Idempotent. Wallet nur MAX, nie senken: Coins mind. 6711409396, Diamanten mind. 55500000000 (nur Haupt-Admin).
CREATE TABLE IF NOT EXISTS wallets(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS sessions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
UPDATE users SET role=lower(trim(role)) WHERE role IS NOT NULL AND role<>lower(trim(role)) AND lower(trim(role)) IN ('user','moderator','admin','superadmin');
UPDATE users SET is_admin=CASE WHEN lower(trim(CAST(is_admin AS TEXT))) IN ('1','true') THEN 1 ELSE 0 END WHERE typeof(is_admin)<>'integer' OR is_admin NOT IN (0,1);
UPDATE users SET is_main_admin=CASE WHEN lower(trim(CAST(is_main_admin AS TEXT))) IN ('1','true') THEN 1 ELSE 0 END WHERE typeof(is_main_admin)<>'integer' OR is_main_admin NOT IN (0,1);
UPDATE users SET is_banned=CASE WHEN lower(trim(CAST(is_banned AS TEXT))) IN ('1','true') THEN 1 ELSE 0 END WHERE typeof(is_banned)<>'integer' OR is_banned NOT IN (0,1);
UPDATE users SET admin_mode=CASE WHEN lower(trim(CAST(admin_mode AS TEXT))) IN ('0','0.0','false','off','aus','no','nein') THEN 0 WHEN lower(trim(CAST(admin_mode AS TEXT))) IN ('1','true','on','an','yes','ja') THEN 1 ELSE admin_mode END WHERE typeof(admin_mode)<>'integer' OR admin_mode NOT IN (0,1);
UPDATE wallets SET coins=MAX(CASE WHEN typeof(coins) IN ('integer','real') THEN coins ELSE COALESCE(CAST(coins AS INTEGER),0) END,6711409396),diamonds=MAX(CASE WHEN typeof(diamonds) IN ('integer','real') THEN diamonds ELSE COALESCE(CAST(diamonds AS INTEGER),0) END,55500000000),updated_at=datetime('now') WHERE user_id IN (SELECT id FROM users WHERE lower(trim(username))='mrflammenfurz' AND (is_main_admin=1 OR is_admin=1 OR role IN ('admin','superadmin'))) AND (typeof(coins) NOT IN ('integer','real') OR coins<6711409396 OR typeof(diamonds) NOT IN ('integer','real') OR diamonds<55500000000);
CREATE TABLE IF NOT EXISTS voice_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  context TEXT NOT NULL CHECK(context IN ('room','dating','friend')),
  voice_id INTEGER NOT NULL,
  room_id INTEGER REFERENCES chat_rooms(id) ON DELETE SET NULL,
  match_id INTEGER,
  reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other')),
  details TEXT CHECK(details IS NULL OR length(details)<=500),
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
  central_report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  CHECK(reporter_id<>reported_user_id));
CREATE INDEX IF NOT EXISTS idx_voice_reports_status ON voice_reports(status,created_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_voice_reports_open_dedupe
  ON voice_reports(reporter_id,context,voice_id) WHERE status IN ('open','reviewing');
CREATE TABLE IF NOT EXISTS voice_report_audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id INTEGER NOT NULL REFERENCES voice_reports(id) ON DELETE CASCADE,
  actor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action TEXT NOT NULL CHECK(action IN ('created','dismiss','reviewing','actioned','audio_access','blocked_sender')),
  old_status TEXT, new_status TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_voice_report_audit_report ON voice_report_audit(report_id,id);
