PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  email TEXT UNIQUE,
  password_hash TEXT,
  avatar_url TEXT,
  bio TEXT,
  -- Geburtstag strikt YYYY-MM-DD und echtes Kalenderdatum (date(x)=x faengt
  -- Rollover wie 2000-02-30 ab; IS NOT NULL noetig, weil ein CHECK mit
  -- NULL-Ergebnis in SQLite sonst durchlaesst, z. B. 1999-99-99). Bewusst KEIN Alters-CHECK mit
  -- date('now'): SQLite-'now' ist UTC, das wuerde eine Registrierung am
  -- 18. Geburtstag (Berlin) 1-2 Std. lang ablehnen und spaetere Updates
  -- eines ueber 120-Jaehrigen blockieren. Alter 18-120 nach Europe/Berlin
  -- pruefen Server (validateRegistrationBirthdate) und SQL-Fenster
  -- (eligibleTarget) bei jeder Abfrage. NULL bleibt fuer Altbestand
  -- erlaubt; solche Konten sind nirgends eligible. Gilt fuer neue DBs;
  -- Bestands-DBs brauchen keine Migration (Laufzeit-Regel gilt unabhaengig).
  birthdate TEXT CHECK(birthdate IS NULL OR (
    length(birthdate)=10
    AND birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND date(birthdate) IS NOT NULL AND date(birthdate)=birthdate)),
  -- Stadt: nur serverseitig automatisch (Cloudflare request.cf.city),
  -- kein Client-Wert, kein Default/Fallback. Server lehnt ohne Stadt ab (503),
  -- bevor ein Konto angelegt wird. Gilt fuer neue DBs; Bestands-DBs
  -- brauchen ggf. eine eigene Migration (Server-Regel gilt unabhaengig).
  city TEXT NOT NULL CHECK(length(trim(city)) BETWEEN 1 AND 80),
  email_verified_at TEXT,
  is_admin INTEGER NOT NULL DEFAULT 0,
  is_banned INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Dating-Profil: Opt-in (dating_visible, Standard AUS), nur Grob-Standort
-- (0,05-Grad-Raster). Exakte Koordinaten werden nicht gespeichert.
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for TEXT,
  interests TEXT,
  is_visible INTEGER NOT NULL DEFAULT 1,
  gender TEXT,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  show_city INTEGER NOT NULL DEFAULT 1,
  show_distance INTEGER NOT NULL DEFAULT 1,
  coarse_lat REAL,
  coarse_lon REAL,
  last_active_at TEXT,
  location_updated_at TEXT
);

CREATE TABLE IF NOT EXISTS videos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  views INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
  live_session_id INTEGER,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
-- Kommentar-Polling fragt immer ein echtes Video ab (neueste zuerst).
CREATE INDEX IF NOT EXISTS idx_comments_video_id ON comments(video_id,id DESC);

CREATE TABLE IF NOT EXISTS likes (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, video_id)
);

CREATE TABLE IF NOT EXISTS swipes (
  from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  liked INTEGER NOT NULL,
  super_like INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT,
  PRIMARY KEY (from_user_id, to_user_id)
);

CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,
  unmatched_by INTEGER,
  UNIQUE (user_a_id, user_b_id)
);

-- Chat nur nach gegenseitigem Match: match_id ist Pflicht, Empfaenger wird
-- serverseitig aus dem Match abgeleitet.
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  client_msg_id TEXT,
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client
  ON messages(sender_id, client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id, id);
CREATE INDEX IF NOT EXISTS idx_swipes_to ON swipes(to_user_id, liked);
CREATE INDEX IF NOT EXISTS idx_profiles_dating ON profiles(dating_visible, dating_suspended);

CREATE TABLE IF NOT EXISTS dating_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for_gender TEXT NOT NULL DEFAULT 'all',
  age_min INTEGER NOT NULL DEFAULT 18 CHECK(age_min>=18),
  age_max INTEGER NOT NULL DEFAULT 99 CHECK(age_max>=age_min),
  max_distance_km INTEGER NOT NULL DEFAULT 50,
  goal TEXT,
  interests TEXT,
  smoking TEXT,
  alcohol TEXT,
  children TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blocks (
  blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (blocker_id, blocked_id),
  CHECK (blocker_id <> blocked_id)
);

CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  context TEXT NOT NULL CHECK(context IN ('dating','chat','profile')),
  reason TEXT NOT NULL,
  details TEXT,
  message_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status, created_at);

CREATE TABLE IF NOT EXISTS rate_limit_counters (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  window_start TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, action, window_start)
);

CREATE TABLE IF NOT EXISTS live_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT,
  stream_key TEXT,
  playback_url TEXT,
  viewer_count INTEGER NOT NULL DEFAULT 0,
  started_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ended_at TEXT
);

CREATE TABLE IF NOT EXISTS gifts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  live_session_id INTEGER REFERENCES live_sessions(id) ON DELETE SET NULL,
  gift_type TEXT NOT NULL,
  coins INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Keine Testpersonen: nur echte registrierte Nutzer.

-- Runde 5: echte Server-Sessions (nur SHA-256-Hash des Tokens) + Admin-Audit.
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  admin_user_id INTEGER NOT NULL,
  action TEXT NOT NULL,
  target_user_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Runde 7: fehlende Tabellen fuer frische DB (Registrierung/E-Mail/Geraet/Wallet/Follow/Like/Login-Schutz)
CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS device_accounts (device_hash TEXT PRIMARY KEY,user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS registration_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,email TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS follows (follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(follower_id,following_id),CHECK(follower_id<>following_id));
CREATE TABLE IF NOT EXISTS video_likes (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id));

-- Runde 14: Geraetewechsel per E-Mail (Einmal-Token nur als SHA-256-Hash,
-- 30 Min. gueltig, Zielgeraet nur als Hash; Laufzeit legt die Tabelle per
-- ensureDeviceChangeTable auch in Bestands-DBs an, keine Migration noetig).
CREATE TABLE IF NOT EXISTS device_change_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,new_device_hash TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,attempts INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_device_change_user_created ON device_change_tokens(user_id,created_at);

-- Social Login / OAuth (vorbereitet, ohne Secrets ehrlich deaktiviert).
-- Provider-Access-Tokens werden nicht gespeichert; State/Pending nur als
-- SHA-256-Hash und kurzlebig. Laufzeit legt Tabellen auch in Bestands-DBs an.
CREATE TABLE IF NOT EXISTS social_identities (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,provider TEXT NOT NULL,provider_user_id TEXT NOT NULL,email_at_link TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_login_at TEXT,UNIQUE(provider,provider_user_id),UNIQUE(user_id,provider));
CREATE INDEX IF NOT EXISTS idx_social_identities_user ON social_identities(user_id);
CREATE TABLE IF NOT EXISTS oauth_states (state_hash TEXT PRIMARY KEY,provider TEXT NOT NULL,code_verifier TEXT,nonce TEXT,device_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_oauth_states_expires ON oauth_states(expires_at);
CREATE TABLE IF NOT EXISTS social_pending_logins (token_hash TEXT PRIMARY KEY,provider TEXT NOT NULL,provider_user_id TEXT NOT NULL,existing_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,email TEXT,email_verified INTEGER NOT NULL DEFAULT 0,display_name TEXT,username_hint TEXT,avatar_url TEXT,device_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_social_pending_expires ON social_pending_logins(expires_at);
