-- 110/6468: Kein PRAGMA (D1 lehnt PRAGMA ab, SQLITE_AUTH) -
-- Schema laeuft D1-sicher ohne PRAGMA-Gate. FK-Cascade wird
-- nirgends vorausgesetzt (App loescht Kind-Zeilen selbst).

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
  is_admin INTEGER NOT NULL DEFAULT 0 CHECK(is_admin IN (0,1)),
  -- Rang: user < moderator < admin < superadmin. is_admin ist nur
  -- Kompatibilitaets-Flag fuer admin/superadmin und wird synchron gehalten.
  role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','moderator','admin','superadmin')),
  is_banned INTEGER NOT NULL DEFAULT 0 CHECK(is_banned IN (0,1)),
  suspended_until TEXT, -- 117/7164 frisch im Schema (Alt-DB heilt Code)
  suspension_kind TEXT,
  deactivated_at TEXT,
  is_main_admin INTEGER NOT NULL DEFAULT 0 CHECK(is_main_admin IN (0,1)),
  -- 127/8162: Flag strikt 0/1 (Alt-DB normalisiert Router selbst;
  -- CHECK gilt fuer frische DB, Migration kann ihn nicht nachruesten).
  is_test_bot INTEGER NOT NULL DEFAULT 0 CHECK(is_test_bot IN (0,1)), -- 110/6461: 50 Test-Bots erkennbar
  admin_mode INTEGER NOT NULL DEFAULT 1 CHECK(admin_mode IN (0,1)),
  show_city INTEGER NOT NULL DEFAULT 0 CHECK(show_city IN (0,1)), -- 129/8371
  show_distance INTEGER NOT NULL DEFAULT 0 CHECK(show_distance IN (0,1)), -- 129/8371
  visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','followers','private')),
  ban_reason TEXT,
  -- Nachrichtenblasen-Design (Snapshot 22): kanonisches JSON oder NULL
  -- (= Standard). Gilt fuer alle Chats, aber nur fuer Nachrichten, die
  -- nach bubble_design_valid_from gesendet werden; jede solche Nachricht
  -- traegt ihre eigene Kopie (messages/live_messages.bubble_design).
  bubble_design TEXT,
  bubble_design_valid_from TEXT,
  -- 146/10002: AGB/Datenschutz-Zustimmung echt mit Zeitstempel
  -- (NULL = Altbestand ohne gespeicherte Zustimmung, nie faken).
  terms_accepted_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Dating-Profil (Runde 28): entsteht erst durch den ausdruecklichen
-- Erstellen-Schritt des Nutzers (dating_profile_created_at gesetzt),
-- nie automatisch bei Registrierung. Ohne erstelltes Dating-Profil ist
-- Dating komplett gesperrt (Server-Gate 403 dating_profile_required).
-- Opt-in (dating_visible, Standard AUS), nur Grob-Standort
-- (0,05-Grad-Raster). Exakte Koordinaten werden nicht gespeichert.
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for TEXT,
  interests TEXT,
  is_visible INTEGER NOT NULL DEFAULT 0,
  gender TEXT,
  dating_visible INTEGER NOT NULL DEFAULT 0 CHECK(dating_visible IN (0,1)), -- 133/8764
  dating_suspended INTEGER NOT NULL DEFAULT 0 CHECK(dating_suspended IN (0,1)),
  -- Konto-Sichtbarkeit Feed/Follow (Runde 17): Default 'public' = kein
  -- Verhaltenswechsel; followers/private sind fuer Fremde nicht sichtbar/
  -- followbar, bis es Follow-Anfragen mit Freigabe gibt (keine UI bisher).
  -- is_visible oben ist ein totes Alt-Feld (Default 0 fuer alle) und wird
  -- bewusst nicht als Gate gelesen.
  account_visibility TEXT NOT NULL DEFAULT 'public'
    CHECK(account_visibility IN ('public','followers','private')),
  -- Stadt/Entfernung nur bei ausdruecklichem Opt-in (=1), Default AUS/privat.
  show_city INTEGER NOT NULL DEFAULT 0 CHECK(show_city IN (0,1)),
  show_distance INTEGER NOT NULL DEFAULT 0 CHECK(show_distance IN (0,1)),
  coarse_lat REAL CHECK(coarse_lat IS NULL OR (typeof(coarse_lat) IN ('integer','real') AND coarse_lat BETWEEN -90 AND 90 AND abs(coarse_lat*20-round(coarse_lat*20))<0.001)), -- 133/8764 nur 0,05-Raster
  coarse_lon REAL CHECK(coarse_lon IS NULL OR (typeof(coarse_lon) IN ('integer','real') AND coarse_lon BETWEEN -180 AND 180 AND abs(coarse_lon*20-round(coarse_lon*20))<0.001)),
  last_active_at TEXT,
  location_updated_at TEXT,
  -- NULL = kein Dating-Profil erstellt (Dating gesperrt). Gesetzt nur
  -- durch PUT /dating/profile mit vollstaendigen Pflichtfeldern.
  dating_profile_created_at TEXT,
  dating_bio TEXT,
  dating_photos TEXT
);

CREATE TABLE IF NOT EXISTS videos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  views INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Video-Sichtbarkeit (Runde 17): public/followers/friends (=gegenseitig
  -- folgen)/private (=nur Creator). Default public.
  visibility TEXT NOT NULL DEFAULT 'public'
    CHECK(visibility IN ('public','followers','friends','private')),
  moderation_status TEXT NOT NULL DEFAULT 'visible'
    CHECK(moderation_status IN ('visible','hidden'))
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
  live_session_id INTEGER,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  moderation_status TEXT NOT NULL DEFAULT 'visible'
    CHECK(moderation_status IN ('visible','hidden')),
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

-- 127/8168: Swipe strikt 0/1, nie Selbst-Swipe, Super-Like nur
-- mit Like (Code schreibt nur so; frische DB, s. Migration).
CREATE TABLE IF NOT EXISTS swipes (
  from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT,
  PRIMARY KEY (from_user_id, to_user_id),
  CHECK(from_user_id<>to_user_id),
  CHECK(super_like=0 OR liked=1)
);

CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,
  unmatched_by INTEGER,
  UNIQUE (user_a_id, user_b_id),
  -- 127/8168: kanonisch a<b (Code bindet min/max), sonst waere
  -- dasselbe Paar verdreht ein zweites Match.
  CHECK(user_a_id<user_b_id),
  -- 129/8374: Unmatch nur durch einen der beiden, Rematch
  -- setzt unmatched_at/by gemeinsam auf NULL (Trigger unten).
  CHECK(unmatched_by IS NULL OR unmatched_by IN (user_a_id,user_b_id)),
  CHECK(unmatched_at IS NOT NULL OR unmatched_by IS NULL)
);

-- Chat nur nach gegenseitigem Match: match_id ist Pflicht, Empfaenger wird
-- serverseitig aus dem Match abgeleitet.
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  -- 127/8165: wie chatrooms-Ensure + Code-Limit (war im frischen
  -- Schema unbegrenzt: 2000 Zeichen + Selbst-Nachricht gingen).
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  -- Design-Snapshot des Absenders beim Senden (Snapshot 22);
  -- NULL = Standard/Altbestand, wird nie nachtraeglich geaendert.
  bubble_design TEXT,
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client
  ON messages(sender_id, client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id, id);
CREATE INDEX IF NOT EXISTS idx_swipes_to ON swipes(to_user_id, liked);
CREATE INDEX IF NOT EXISTS idx_profiles_dating ON profiles(dating_profile_created_at, dating_visible, dating_suspended);

CREATE TABLE IF NOT EXISTS dating_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for_gender TEXT NOT NULL DEFAULT 'all' CHECK(looking_for_gender IN ('all','weiblich','männlich','divers')), -- 133/8762
  age_min INTEGER NOT NULL DEFAULT 18 CHECK(age_min>=18 AND age_min<=120),
  age_max INTEGER NOT NULL DEFAULT 120 CHECK(age_max>=age_min AND age_max<=120),
  max_distance_km INTEGER NOT NULL DEFAULT 50 CHECK(max_distance_km IN (0,5,10,25,50,100)), -- 133/8762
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
  resolved_by INTEGER REFERENCES users(id),
  target_user_id INTEGER,
  target_type TEXT NOT NULL DEFAULT 'user',
  target_id TEXT
);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status, created_at);
CREATE INDEX IF NOT EXISTS idx_reports_pair_status ON reports(reporter_id, reported_id, status);
CREATE INDEX IF NOT EXISTS idx_reports_reported_reason ON reports(reported_id, reason, status, created_at);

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

-- Runde 22: Shop-Kauf nur mit vorhandenem Coins-/Diamanten-Guthaben
-- (shop_purchases/user_entitlements unten). Echtgeld-Aufladung und
-- Auszahlungen bleiben deaktiviert, bis PayPal/Stripe echt verbunden sind.

-- Keine Testpersonen: nur echte registrierte Nutzer.

-- Runde 5: echte Server-Sessions (nur SHA-256-Hash des Tokens) + Admin-Audit.
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',
  last_seen_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  admin_user_id INTEGER NOT NULL,
  action TEXT NOT NULL,
  target_user_id INTEGER,
  details TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON admin_audit_log(created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_videos_moderation ON videos(moderation_status,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_moderation ON comments(moderation_status,created_at DESC);

-- Runde 7: fehlende Tabellen fuer frische DB (Registrierung/E-Mail/Wallet/Follow/Like/Login-Schutz)
-- device_accounts ist Altbestand (2026-12-31: 1 Geraet pro Account entfernt,
-- Mehrgeraete-Anmeldung erlaubt). Tabelle bleibt nur fuer Bestands-DBs
-- bestehen und wird nicht mehr gelesen/geschrieben; keine Migration noetig.
CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE UNIQUE INDEX IF NOT EXISTS idx_email_verification_token_hash ON email_verification_tokens(token_hash);
CREATE TABLE IF NOT EXISTS device_accounts (device_hash TEXT PRIMARY KEY,user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS registration_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,email TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Snapshot 99: KEIN Guthaben-Floor/Mindestguthaben mehr. Alle Coins
-- und Diamanten sind benutzbar, Stand darf 0 werden, nie negativ,
-- kein Auto-Auffuellen. Bestehende Staende bleiben unveraendert.
-- 129/8373: typeof+Safe-Bereich, sonst gingen Text ('abc'>=0
-- in SQLite), Int64-Riesen und Inf (9e999) durch den CHECK.
-- Alles bis 0 benutzbar, nie negativ, kein Floor/Auffuellen.
CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(typeof(coins) IN ('integer','real') AND coins BETWEEN 0 AND 9007199254740991),diamonds REAL NOT NULL DEFAULT 0 CHECK(typeof(diamonds) IN ('integer','real') AND diamonds BETWEEN 0 AND 9007199254740991),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS follows (follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(follower_id,following_id),CHECK(follower_id<>following_id));
CREATE TABLE IF NOT EXISTS video_likes (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id));

-- Altbestand Runde 14: Geraetewechsel-Token. Seit 2026-12-31 nicht mehr
-- benutzt (keine Geraetewechsel-E-Mail); Tabelle bleibt fuer Bestands-DBs,
-- alte Links sind harmlos und widerrufen keine Sessions.
CREATE TABLE IF NOT EXISTS device_change_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,new_device_hash TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,attempts INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_device_change_user_created ON device_change_tokens(user_id,created_at);

-- Social Login / OAuth (vorbereitet, ohne Secrets ehrlich deaktiviert).
-- Provider-Access-Tokens werden nicht gespeichert; State/Pending nur als
-- SHA-256-Hash und kurzlebig. Laufzeit legt Tabellen auch in Bestands-DBs
-- an und verifiziert Spalten fail-closed (Runde 21, P0-3); bestehende
-- Alt-Tabellen werden von CREATE TABLE IF NOT EXISTS nicht umgebaut -
-- dafuer Audit + migration-round21-social-login-hardening.sql.
-- Aktivierung nur mit Anbieter-Secrets + E-Mail-Versand + APP_ORIGIN.
CREATE TABLE IF NOT EXISTS social_identities (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,provider TEXT NOT NULL CHECK(provider IN ('google','facebook','apple','tiktok','instagram','microsoft','github','discord','x')),provider_user_id TEXT NOT NULL CHECK(length(provider_user_id) BETWEEN 1 AND 255),email_at_link TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_login_at TEXT,UNIQUE(provider,provider_user_id),UNIQUE(user_id,provider));
CREATE INDEX IF NOT EXISTS idx_social_identities_user ON social_identities(user_id);
CREATE TABLE IF NOT EXISTS oauth_states (state_hash TEXT PRIMARY KEY CHECK(length(state_hash)=64 AND state_hash NOT GLOB '*[^0-9a-f]*'),provider TEXT NOT NULL CHECK(provider IN ('google','facebook','apple','tiktok','instagram','microsoft','github','discord','x')),code_verifier TEXT,nonce TEXT,device_hash TEXT NOT NULL CHECK(length(device_hash)=64 AND device_hash NOT GLOB '*[^0-9a-f]*'),expires_at TEXT NOT NULL CHECK(datetime(expires_at) IS NOT NULL),used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_oauth_states_expires ON oauth_states(expires_at);
CREATE TABLE IF NOT EXISTS social_pending_logins (token_hash TEXT PRIMARY KEY CHECK(length(token_hash)=64 AND token_hash NOT GLOB '*[^0-9a-f]*'),provider TEXT NOT NULL CHECK(provider IN ('google','facebook','apple','tiktok','instagram','microsoft','github','discord','x')),provider_user_id TEXT NOT NULL CHECK(length(provider_user_id) BETWEEN 1 AND 255),existing_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,email TEXT,email_verified INTEGER NOT NULL DEFAULT 0 CHECK(email_verified IN (0,1)),display_name TEXT,username_hint TEXT,avatar_url TEXT,device_hash TEXT NOT NULL CHECK(length(device_hash)=64 AND device_hash NOT GLOB '*[^0-9a-f]*'),expires_at TEXT NOT NULL CHECK(datetime(expires_at) IS NOT NULL),used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_social_pending_expires ON social_pending_logins(expires_at);
-- Audit fuer Verknuepfungen (Runde 21), bewusst ohne PII/Token.
CREATE TABLE IF NOT EXISTS social_link_events (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,provider TEXT NOT NULL CHECK(provider IN ('google','facebook','apple','tiktok','instagram','microsoft','github','discord','x')),event TEXT NOT NULL CHECK(event IN ('linked','created','unlinked')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_social_link_events_user ON social_link_events(user_id,created_at);
-- Rate-Limit-Zaehlindizes (Runde 21, P1-3).
CREATE INDEX IF NOT EXISTS idx_login_attempts_hash_created ON login_attempts(login_hash,created_at);
CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_created ON login_attempts(ip_hash,created_at);
CREATE INDEX IF NOT EXISTS idx_registration_attempts_ip_created ON registration_attempts(ip_hash,created_at);
CREATE INDEX IF NOT EXISTS idx_registration_attempts_email_created ON registration_attempts(email,created_at);

-- Runde 17: Zaehler-Indizes Like/Follow (PKs beginnen mit User/Follower).
CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id);
CREATE INDEX IF NOT EXISTS idx_video_likes_video ON video_likes(video_id);

-- Shop / Konto-Guthaben: Kauf nur mit Coins/Diamanten vom Server-Wallet.
-- Echtgeld-Aufladung erst nach echter PayPal/Stripe-Anbindung + Webhooks.
CREATE TABLE IF NOT EXISTS shop_purchases (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,pay_currency TEXT NOT NULL CHECK(pay_currency IN ('coins','diamonds')),price_amount REAL NOT NULL CHECK(price_amount>0),grant_type TEXT NOT NULL,grant_amount REAL NOT NULL CHECK(grant_amount>0),idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key));
CREATE INDEX IF NOT EXISTS idx_shop_purchases_user_created ON shop_purchases(user_id,created_at);
CREATE TABLE IF NOT EXISTS user_entitlements (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,quantity INTEGER NOT NULL DEFAULT 0 CHECK(typeof(quantity) IN ('integer','real') AND quantity BETWEEN 0 AND 9007199254740991),expires_at TEXT,cancelled_at TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,item_id)); -- 132/8667
-- Runde 25: echter Geschenke-Versand (Verbrauch aus user_entitlements,
-- idempotent ueber applied). Kein Waehrungs-Transfer/Auszahlung.
CREATE TABLE IF NOT EXISTS gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key),CHECK(sender_id<>receiver_id));
CREATE INDEX IF NOT EXISTS idx_gift_events_receiver_created ON gift_events(receiver_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_user_entitlements_expiry ON user_entitlements(expires_at);

-- Runde 27: Follow-Anfragen (Backend hinter Flag AUS, Routen antworten
-- 503 visibility_not_activated, bis UI/Teaser/Listen/Tests stehen).
-- Block loescht Anfragen beider Richtungen, Unfollow zieht eigene zurueck.
CREATE TABLE IF NOT EXISTS follow_requests (requester_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,target_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','declined')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT,PRIMARY KEY(requester_id,target_id),CHECK(requester_id<>target_id));
CREATE INDEX IF NOT EXISTS idx_follow_requests_target ON follow_requests(target_id,status,created_at);

-- Echtes Multi-User-Live: WebRTC-Mesh, D1 nur Signaling/Praesenz/Chat.
CREATE TABLE IF NOT EXISTS live_rooms (id TEXT PRIMARY KEY,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL DEFAULT 'Flivanto Live',status TEXT NOT NULL DEFAULT 'live' CHECK(status IN ('live','ended')),likes_count INTEGER NOT NULL DEFAULT 0,gift_coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,heartbeat_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,ended_at TEXT);
CREATE TABLE IF NOT EXISTS live_participants (room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'viewer' CHECK(role IN ('host','guest','viewer')),publishing INTEGER NOT NULL DEFAULT 0 CHECK(publishing IN (0,1)),joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_signals (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,sender_id INTEGER NOT NULL,recipient_id INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('offer','answer','ice')),payload TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- bubble_design: Design-Snapshot des Absenders beim Senden (Snapshot 22,
-- nur kind='chat'); NULL = Standard/Altbestand, nie nachtraeglich geaendert.
CREATE TABLE IF NOT EXISTS live_messages (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','like','gift','join')),body TEXT,gift_name TEXT,coins INTEGER NOT NULL DEFAULT 0,bubble_design TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,coins INTEGER NOT NULL,diamonds REAL NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key));
CREATE INDEX IF NOT EXISTS idx_live_rooms_status ON live_rooms(status,heartbeat_at);
CREATE INDEX IF NOT EXISTS idx_live_participants_seen ON live_participants(room_id,last_seen_at);
CREATE INDEX IF NOT EXISTS idx_live_signals_recipient ON live_signals(room_id,recipient_id,id);
CREATE INDEX IF NOT EXISTS idx_live_messages_room ON live_messages(room_id,id);

CREATE TABLE IF NOT EXISTS live_room_settings (room_id TEXT PRIMARY KEY,goal_label TEXT NOT NULL DEFAULT 'Creator-Ziel',goal_coins INTEGER NOT NULL DEFAULT 500,keywords TEXT NOT NULL DEFAULT '',pinned_message_id INTEGER,guest_mode TEXT NOT NULL DEFAULT 'request');
CREATE TABLE IF NOT EXISTS live_moderators (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_mutes (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,until_at TEXT NOT NULL,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_guest_requests (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','declined')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_battles (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,opponent_room_id TEXT NOT NULL,mode TEXT NOT NULL DEFAULT 'solo',status TEXT NOT NULL DEFAULT 'pending',ends_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_polls (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,question TEXT NOT NULL,options TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',kind TEXT NOT NULL DEFAULT 'poll',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_poll_votes (poll_id INTEGER NOT NULL,user_id INTEGER NOT NULL,choice INTEGER NOT NULL,PRIMARY KEY(poll_id,user_id));
CREATE TABLE IF NOT EXISTS live_questions (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,body TEXT NOT NULL,answer TEXT,status TEXT NOT NULL DEFAULT 'open',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- Snapshot 44: interaktive Live-Geschenke (Umfrage/Abstimmung/Frage/
-- Gluecksrad/Song/Musikwunsch) loesen serverseitig echte Wirkungen
-- aus; UNIQUE(gift_event_id) = genau ein Effekt pro Buchung.
CREATE TABLE IF NOT EXISTS live_gift_effects (id INTEGER PRIMARY KEY AUTOINCREMENT,gift_event_id INTEGER NOT NULL UNIQUE,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,effect_type TEXT NOT NULL CHECK(effect_type IN ('poll','vote','question','wheel','song','music_request')),payload TEXT NOT NULL DEFAULT '{}',status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','queued','done','closed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_live_gift_effects_room ON live_gift_effects(room_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_gift_effects_queue ON live_gift_effects(room_id,effect_type,status,id);
CREATE TABLE IF NOT EXISTS live_events (id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL,title TEXT NOT NULL,starts_at TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_event_reminders (event_id INTEGER NOT NULL,user_id INTEGER NOT NULL,PRIMARY KEY(event_id,user_id));
CREATE TABLE IF NOT EXISTS live_memberships (host_id INTEGER NOT NULL,user_id INTEGER NOT NULL,kind TEXT NOT NULL,expires_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,cancelled_at TEXT,payment_token TEXT,PRIMARY KEY(host_id,user_id,kind));
CREATE TABLE IF NOT EXISTS live_games (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,host_id INTEGER NOT NULL,type TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'lobby' CHECK(status IN ('lobby','active','ended')),state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_game_scores (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,wins INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE INDEX IF NOT EXISTS idx_live_games_room ON live_games(room_id,status,id);
CREATE TABLE IF NOT EXISTS live_reports (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,reporter_id INTEGER NOT NULL,reported_user_id INTEGER,reason TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- Flivanto Studio: echte 7-Tage-Analyse und Teilnahme/Interesse.
CREATE TABLE IF NOT EXISTS video_view_events (id INTEGER PRIMARY KEY AUTOINCREMENT,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,viewer_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_video_view_events_video_created ON video_view_events(video_id,created_at);
CREATE TABLE IF NOT EXISTS follow_events (id INTEGER PRIMARY KEY AUTOINCREMENT,follower_id INTEGER NOT NULL,following_id INTEGER NOT NULL,delta INTEGER NOT NULL CHECK(delta IN (-1,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_follow_events_following_created ON follow_events(following_id,created_at);
CREATE TABLE IF NOT EXISTS studio_interests (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('creator_shop','marketplace','start_week','friendly_community')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,kind));
CREATE TRIGGER IF NOT EXISTS trg_follow_event_insert AFTER INSERT ON follows BEGIN INSERT INTO follow_events (follower_id,following_id,delta) VALUES (NEW.follower_id,NEW.following_id,1); END;
CREATE TRIGGER IF NOT EXISTS trg_follow_event_delete AFTER DELETE ON follows BEGIN INSERT INTO follow_events (follower_id,following_id,delta) VALUES (OLD.follower_id,OLD.following_id,-1); END;

-- Live-Extras/Battle: Punkte, Team-Battle, Alerts, Schatztruhe.
CREATE TABLE IF NOT EXISTS live_room_extras (room_id TEXT PRIMARY KEY,state TEXT NOT NULL DEFAULT '{}',updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS live_battle_scores (battle_id INTEGER NOT NULL,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(battle_id,room_id,user_id));
CREATE TABLE IF NOT EXISTS live_team_members (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,team TEXT NOT NULL CHECK(team IN ('A','B')),PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_alerts (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,kind TEXT NOT NULL,body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_live_alerts_room ON live_alerts(room_id,id);
CREATE TABLE IF NOT EXISTS live_treasure_claims (room_id TEXT NOT NULL,treasure_id TEXT NOT NULL,user_id INTEGER NOT NULL,coins INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,applied INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(room_id,treasure_id,user_id));
-- Flivanto Suche-Bau (2026-12-31): fehlende P0/P1-Funktionen.
-- Idempotent: Tabellen/Indizes mit IF NOT EXISTS.
-- Zusatzspalten (videos.pinned_at, users.deactivated_at,
-- profiles.activity_read_at, sessions.user_agent/last_seen_at,
-- live_memberships.cancelled_at) legt die API idempotent selbst an
-- (ensureSearchBuildTables / ensureLiveTables), weil SQLite kein
-- "ADD COLUMN IF NOT EXISTS" kennt. Diese Datei darf mehrfach laufen.

CREATE TABLE IF NOT EXISTS video_saves (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, video_id)
);

CREATE TABLE IF NOT EXISTS video_reposts (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, video_id)
);

CREATE TABLE IF NOT EXISTS video_shares (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_video_shares_video ON video_shares(video_id);

-- "Nicht interessiert" (30 Tage, je Creator) / Creator ausblenden (bis Ruecknahme).
CREATE TABLE IF NOT EXISTS feed_feedback (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  creator_id INTEGER NOT NULL,
  video_id INTEGER NOT NULL DEFAULT 0,
  kind TEXT NOT NULL CHECK(kind IN ('not_interested','hide_creator')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, kind, creator_id, video_id)
);

-- Zuschauer-Wuensche im Live: Punkte nur aus echten Geschenken.
CREATE TABLE IF NOT EXISTS live_wishes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,
  host_id INTEGER NOT NULL,
  label TEXT NOT NULL,
  gift_name TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','fulfilled','closed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fulfilled_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_live_wishes_room ON live_wishes(room_id, status, id);

-- Play-Together-Warteliste: Zuschauer melden sich, Host holt sie als Gast.
CREATE TABLE IF NOT EXISTS live_play_queue (
  room_id TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','invited','declined','left')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_live_play_queue_room ON live_play_queue(room_id, status, created_at);

-- Neue Konto-API (Snapshot 14): E-Mail-Tokens, Rate-Limits, Wallet-Buchungen, Admin-Audit.
CREATE TABLE IF NOT EXISTS email_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,purpose TEXT NOT NULL CHECK(purpose IN ('verify','password_reset')),token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id,purpose);
CREATE TABLE IF NOT EXISTS rate_limits (bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS wallet_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0 CHECK(typeof(coins_delta) IN ('integer','real') AND abs(coins_delta)<=9007199254740991),diamonds_delta INTEGER NOT NULL DEFAULT 0 CHECK(typeof(diamonds_delta) IN ('integer','real') AND abs(diamonds_delta)<=9007199254740991),coins_after INTEGER CHECK(coins_after IS NULL OR (typeof(coins_after) IN ('integer','real') AND coins_after BETWEEN 0 AND 9007199254740991)),diamonds_after INTEGER CHECK(diamonds_after IS NULL OR (typeof(diamonds_after) IN ('integer','real') AND diamonds_after BETWEEN 0 AND 9007199254740991)),idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now'))); -- 129/8373
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user ON wallet_transactions(user_id,id DESC);
CREATE TABLE IF NOT EXISTS admin_audit (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_admin_audit_id ON admin_audit(id DESC);

-- Snapshot 24 (KI4): Haupt-Admin-Identitaet/Rang-Sync + Wallet-Floor
-- (nur MAX-anhebend, nie senkend, kein Nutzer wird erstellt) und
-- Indizes fuer Idempotenz/Rate-Limits/Gastfreigabe. Idempotent,
-- identisch zu work/snapshot24/migration-snapshot24-wallet-sicherheit.sql.
UPDATE users SET role='superadmin', is_admin=1, is_main_admin=1
 WHERE lower(username)='mrflammenfurz'
   AND (COALESCE(is_admin,0)=1 OR COALESCE(is_main_admin,0)=1 OR role IN ('admin','superadmin'));
UPDATE users SET role='superadmin', is_admin=1 WHERE COALESCE(is_main_admin,0)=1 AND lower(username)='mrflammenfurz'; -- Snapshot 72: Admin nur MrFlammenfurz
-- Snapshot 78 (KI8, 3280): Admin nur MrFlammenfurz - fremde
-- is_admin/is_main_admin/Admin-Raenge hier wie in legacy.js
-- (Snapshot 75) auf moderator deckeln statt role='admin' zu
-- schenken; is_admin bleibt nur beim Haupt-Admin gesetzt.
UPDATE users SET role='moderator', is_admin=0, is_main_admin=0
 WHERE lower(username)<>'mrflammenfurz'
   AND (COALESCE(is_main_admin,0)=1 OR COALESCE(is_admin,0)=1
        OR role IN ('admin','superadmin'));
UPDATE users SET is_admin=CASE WHEN lower(username)='mrflammenfurz'
  AND (role IN ('admin','superadmin') OR COALESCE(is_main_admin,0)=1)
  THEN 1 ELSE 0 END;
INSERT OR IGNORE INTO wallets(user_id, coins, diamonds) SELECT id, 0, 0 FROM users WHERE COALESCE(is_main_admin,0)=1 AND lower(username)='mrflammenfurz'; -- Snapshot 99: kein Floor, kein Auffuellen
CREATE INDEX IF NOT EXISTS idx_live_gift_events_host_applied ON live_gift_events(host_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_shop_purchases_applied ON shop_purchases(user_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_guest_requests_status ON live_guest_requests(room_id,status);
CREATE INDEX IF NOT EXISTS idx_rate_limits_window ON rate_limits(window_start);

-- Snapshot 26 (KI4): Claim-Tabellen fuer bezahlte Live-Extras
-- (boost/fog/hammer/time) und Admin-Wallet-Adjustments. applied
-- 0->2->1 + claim_token: Abbuchung und Wirkung atomar/idempotent,
-- kein Effekt ohne Abbuchung (Zeitmacher-Bug), kein Doppelkauf bei
-- Retry. Idempotent, identisch zu
-- migrations/migration-snapshot26-wallet-sicherheit.sql.
CREATE TABLE IF NOT EXISTS live_extra_charges (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,room_id TEXT NOT NULL,action TEXT NOT NULL CHECK(action IN ('boost','fog','hammer','time')),coins INTEGER NOT NULL CHECK(coins>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS admin_wallet_adjustments (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER NOT NULL,target_user_id INTEGER NOT NULL,currency TEXT NOT NULL CHECK(currency IN ('coins','diamonds')),delta INTEGER NOT NULL CHECK(delta<>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(actor_id,idempotency_key));
CREATE INDEX IF NOT EXISTS idx_live_extra_charges_user ON live_extra_charges(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_admin_wallet_adjustments_target ON admin_wallet_adjustments(target_user_id,id DESC);
-- Snapshot 99: kein Wallet-Floor, kein Auffuellen (kein Nutzer erstellt).
INSERT OR IGNORE INTO wallets(user_id, coins, diamonds) SELECT id, 0, 0 FROM users WHERE COALESCE(is_main_admin,0)=1 AND lower(username)='mrflammenfurz'; -- Snapshot 99: kein Floor, kein Auffuellen

-- Snapshot 27: Chatraeume
-- Snapshot 27 (KI1): Echte Text-Chaträume.
-- An das Ende von schema.sql anhängen (Koordinator). Idempotent
-- (IF NOT EXISTS), darf mehrfach laufen. Erstellt keine Nutzer,
-- keine Testpersonen, senkt kein Guthaben.
-- Genutzt werden außerdem die bestehenden Tabellen users, sessions,
-- blocks und rate_limits (bereits in schema.sql vorhanden).
-- Meldungen laufen über die eigene Tabelle chat_room_reports statt
-- reports.context zu erweitern: reports hat
-- CHECK(context IN ('dating','chat','profile')), eine Erweiterung
-- würde einen Umbau der Bestandstabelle erfordern.
-- Regeln der API (src/chatrooms.js): nur registrierte,
-- E-Mail-verifizierte Nutzer 18-120 (Europe/Berlin), Raumname 3-60,
-- Beschreibung max. 200, Nachricht max. 500 Zeichen, max. 200
-- Mitglieder, Idempotenz über (room_id,sender_id,client_msg_id),
-- blockierte Absender (blocks) werden für den Blockierenden
-- ausgeblendet, Raum löschen nur Ersteller/Admin, Entfernen/Sperren
-- durch Ersteller/Raum-Moderator/globalen Moderator/Admin.

CREATE TABLE IF NOT EXISTS chat_rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 3 AND 60),
  description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=200),
  max_members INTEGER NOT NULL DEFAULT 200 CHECK(max_members BETWEEN 2 AND 200),
  visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','private')),
  last_message_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_last_message ON chat_rooms(last_message_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_creator ON chat_rooms(creator_id,id DESC);

CREATE TABLE IF NOT EXISTS chat_room_members (
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('creator','moderator','member')),
  last_read_message_id INTEGER NOT NULL DEFAULT 0 CHECK(typeof(last_read_message_id)='integer' AND last_read_message_id BETWEEN 0 AND 9007199254740991), -- 129/8376
  last_read_voice_id INTEGER NOT NULL DEFAULT 0 CHECK(typeof(last_read_voice_id)='integer' AND last_read_voice_id BETWEEN 0 AND 9007199254740991), -- 114/129
  joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id)
);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_user ON chat_room_members(user_id,room_id);

CREATE TABLE IF NOT EXISTS chat_room_bans (
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  banned_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason TEXT CHECK(reason IS NULL OR length(reason)<=200),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(room_id,user_id)
);

-- Soft-Delete: deleted_at gesetzt + body='' (Polling-Clients sehen
-- deleted:true). Der CHECK erlaubt den leeren Body nur dann.
CREATE TABLE IF NOT EXISTS chat_room_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK((deleted_at IS NULL AND length(body) BETWEEN 1 AND 500)
    OR (deleted_at IS NOT NULL AND length(body)<=500)),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  deleted_at TEXT,
  deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room ON chat_room_messages(room_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_msg_client
  ON chat_room_messages(room_id,sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS chat_room_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  reported_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  message_id INTEGER REFERENCES chat_room_messages(id) ON DELETE SET NULL,
  reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other')),
  details TEXT CHECK(details IS NULL OR length(details)<=500),
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  central_report_id INTEGER
);
CREATE INDEX IF NOT EXISTS idx_chat_room_reports_status ON chat_room_reports(status,created_at);
CREATE INDEX IF NOT EXISTS idx_chat_room_reports_room ON chat_room_reports(room_id,id DESC);
-- Dedupe: pro Melder/Raum/Ziel/Nachricht nur eine offene Meldung.
CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_reports_open_dedupe
  ON chat_room_reports(reporter_id,room_id,COALESCE(reported_user_id,0),COALESCE(message_id,0))
  WHERE status IN ('open','reviewing');

-- Snapshot 28: private Chaträume, Bilder, Admin-Meldungen. (115: YouTube komplett entfernt, keine youtube_saved-Tabelle mehr.)
CREATE TABLE IF NOT EXISTS chat_room_invites (room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,invited_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE INDEX IF NOT EXISTS idx_chat_room_invites_user ON chat_room_invites(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS chat_room_join_requests (room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE INDEX IF NOT EXISTS idx_chat_room_join_requests_room ON chat_room_join_requests(room_id,created_at);
CREATE TABLE IF NOT EXISTS chat_room_message_images (message_id INTEGER PRIMARY KEY REFERENCES chat_room_messages(id) ON DELETE CASCADE,mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp')),data_base64 TEXT NOT NULL CHECK(length(data_base64) BETWEEN 16 AND 349528),width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 12 AND 262144),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- Snapshot 29: Moderation Verwarnungen/Strikes (users.suspended_until/
-- suspension_kind legt die API idempotent selbst an, SQLite kennt kein
-- ADD COLUMN IF NOT EXISTS).
CREATE TABLE IF NOT EXISTS moderation_warnings (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,source TEXT NOT NULL DEFAULT 'other',status TEXT NOT NULL DEFAULT 'active',seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,expires_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_mod_warn_user ON moderation_warnings(user_id,status,id DESC);
CREATE TABLE IF NOT EXISTS moderation_strikes (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,days INTEGER,permanent INTEGER NOT NULL DEFAULT 0,until TEXT,revoked_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_mod_strike_user ON moderation_strikes(user_id,id DESC);
CREATE TABLE IF NOT EXISTS moderation_events (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,category TEXT,action TEXT NOT NULL,source TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS moderation_appeals (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,text TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT);

-- Snapshot 47 (KI5): Indizes fuer Profil/Wallet/Shop/Admin-Abfragen,
-- die bisher ohne passenden Index liefen (Buchungen gesendet,
-- Geschenke gesendet, Truhen-Claims je Nutzer, Blockierte-Liste,
-- offene Einsprueche). Nur Indizes, idempotent, keine Daten aendern,
-- kein Guthaben senken, keine Nutzer erstellen.
CREATE INDEX IF NOT EXISTS idx_live_gift_events_sender_applied ON live_gift_events(sender_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_gift_events_sender_applied ON gift_events(sender_id,applied,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_treasure_claims_user ON live_treasure_claims(user_id,applied,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_id,blocker_id);
CREATE INDEX IF NOT EXISTS idx_mod_appeals_status ON moderation_appeals(status,id DESC);
CREATE INDEX IF NOT EXISTS idx_reports_open_id ON reports(status,id DESC);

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
-- sqlite_master-Probe (SQLite kennt kein ADD COLUMN IF NOT EXISTS,
-- D1 kein PRAGMA).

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

-- Snapshot 110 (KI7, 6461-6470): Support-Bug-Reports + Firewall-
-- Tabellen auch im frischen Schema (App heilt sie sonst selbst).
-- Keine rohe IP: fw_events/fw_bans/fw_buckets nur SHA-256-Hash.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',
  -- 129/8372: Laengen wie Code (Titel 3-120, Text 5-2000),
  -- Kategorie/Status weiter ohne CHECK (Alt-Aliase, s. 127).
  title TEXT NOT NULL CHECK(length(title) BETWEEN 3 AND 120),
  description TEXT NOT NULL CHECK(length(description) BETWEEN 5 AND 2000),
  app_version TEXT CHECK(app_version IS NULL OR length(app_version)<=40),
  platform TEXT CHECK(platform IS NULL OR length(platform)<=40),
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC);
CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts);
CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start);

-- Snapshot 112 (KI9, Aufgaben 6681-6690, Version 2027.01.01-108):
-- Nur idempotente Ergaenzungen (CREATE ... IF NOT EXISTS), keine
-- echten Nutzerdaten aendern, keine Nutzer/Bots anlegen (die 50
-- Test-Bots seedet die App und setzt is_test_bot=1, erkennbar
-- ueber den Index unten; Bots nie Dating ist App-Regel ueber
-- is_test_bot, ein Tabellen-CHECK kann das nicht leisten).
-- Support-Tabelle (support_bug_reports oben) + Admin-DB-Felder
-- (users.is_admin/role/is_main_admin/admin_mode oben, nur
-- Haupt-Admin MrFlammenfurz, Admin-Modus nur in seinem Konto)
-- bekommen Indizes; Wallet bleibt OHNE Floor/Schutz/Auto-
-- Auffuellen (keine Floor-Spalte, alles benutzbar bis 0, nie
-- negativ per CHECK oben). Dating-Voice-Tabelle fehlte im
-- frischen Schema (App heilte sie selbst) - jetzt wie in
-- legacy.js/chatrooms.js. Dating-Anruf-Felder als eigene
-- Tabelle (nur Match-Bezug, keine Koordinaten, keine private
-- Adresse, kein Suchtext); Match-Indizes fuer beide Seiten.
CREATE INDEX IF NOT EXISTS idx_users_test_bot ON users(is_test_bot,id);
CREATE INDEX IF NOT EXISTS idx_users_admin ON users(is_main_admin,is_admin,role);
CREATE INDEX IF NOT EXISTS idx_matches_user_a ON matches(user_a_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_matches_user_b ON matches(user_b_id,unmatched_at,id DESC);
CREATE TABLE IF NOT EXISTS dating_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT, read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match ON dating_voice_messages(match_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_voice_client
  ON dating_voice_messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS dating_calls (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  caller_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  callee_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'voice' CHECK(kind IN ('voice','video')),
  status TEXT NOT NULL DEFAULT 'ringing'
    CHECK(status IN ('ringing','accepted','declined','missed','ended','cancelled')),
  started_at TEXT, ended_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(caller_id<>callee_id)
);
CREATE INDEX IF NOT EXISTS idx_dating_calls_match ON dating_calls(match_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_calls_callee ON dating_calls(callee_id,status,id DESC);

-- Snapshot 114 (KI7, 6861-6870): WhatsApp-Chatliste frisch im
-- Schema (App heilt Alt-DBs selbst, last_read_voice_id oben).
-- Gruppen=chat_rooms/chat_room_members, Einzel=
-- friend_voice_messages (nur gegenseitige Freunde), Dating=
-- matches+dating_voice_messages+dating_call_signals (nur
-- Match, Bots nie, Voice-only, Anruf-Signalisierung).
-- Keine Koordinaten/Adresse/Mail in Chat-Antworten.
CREATE TABLE IF NOT EXISTS chatroom_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT, deleted_at TEXT,
  deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_room ON chatroom_voice_messages(room_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_chatroom_voice_client
  ON chatroom_voice_messages(room_id,sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS friend_voice_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT, read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id)
);
CREATE INDEX IF NOT EXISTS idx_friend_voice_pair ON friend_voice_messages(sender_id,receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_inbox ON friend_voice_messages(receiver_id,read_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_voice_client
  ON friend_voice_messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL;
-- Snapshot 126 TEXT: Einzel-Text (gegenseitige Freunde,
-- wie friend_voice_messages; Match=messages, Raum=
-- chat_room_messages). Limit 1000, Idempotenz client_msg_id.
CREATE TABLE IF NOT EXISTS friend_text_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  read_at TEXT, deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(sender_id<>receiver_id)
);
CREATE INDEX IF NOT EXISTS idx_friend_text_pair
  ON friend_text_messages(sender_id,receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_text_inbox
  ON friend_text_messages(receiver_id,read_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_text_client
  ON friend_text_messages(sender_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS dating_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK(kind IN
    ('ring','offer','answer','ice','accept','decline','hangup','ended')),
  call_id TEXT NOT NULL,payload TEXT,
  -- 115/6964: Audio-/Video-Anruf; nur Signalisierung, kein TURN/STUN
  media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_call_match ON dating_call_signals(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_receiver ON dating_call_signals(receiver_id,id);
-- 115/6965: Bot-Passwoerter Zufall je Seed, nur Hash in DB, Rotation loescht Sessions.

-- Snapshot 116 (KI7, 7061-7070, Version 2027.01.01-112):
-- WhatsApp-Ungelesen echt ueber alle Chats + Dating-Gate
-- gleich in app/chatrooms (beide Dating-Profil, Bots nie,
-- Standort grob nur Swipe, Koordinaten nie). Indizes fuer
-- Ungelesen-Counts + Anruf-Signale der letzten 10 Minuten
-- (kein Replay alter Ring-Signale). 50 Test-Bots seedet nur
-- Haupt-Admin (Zufallspasswort je Seed, nur Hash, Rotation
-- loescht Sessions, .invalid bestaetigt, 🤖, Support je Bot,
-- nie Dating); Schema legt keine Bots an. Wallet ohne
-- Floor, alles bis 0, nie negativ (Code). Admin DB versteckt.
CREATE INDEX IF NOT EXISTS idx_dating_voice_inbox
  ON dating_voice_messages(receiver_id,read_at,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_match_created
  ON dating_call_signals(match_id,created_at,id);
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_sender
  ON chatroom_voice_messages(sender_id,room_id,id);

-- Snapshot 117 (KI7, 7161-7170, Version 2027.01.01-113):
-- Nur idempotente Indizes, keine Nutzer/Bots anlegen (50
-- Test-Bots seedet nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, Zufallspasswort
-- nur Hash, 🤖 erkennbar, Support-Meldung je Bot, nie
-- Dating). Wallet ohne Floor, alles bis 0, nie negativ
-- (Code). Admin DB versteckt, nur MrFlammenfurz.
CREATE INDEX IF NOT EXISTS idx_support_bug_user_title
  ON support_bug_reports(user_id,title,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_room_role
  ON chat_room_members(room_id,role,user_id);
CREATE INDEX IF NOT EXISTS idx_matches_active_a
  ON matches(user_a_id,id DESC) WHERE unmatched_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_matches_active_b
  ON matches(user_b_id,id DESC) WHERE unmatched_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_users_username_lower
  ON users(lower(trim(username)));

-- Snapshot 118 (KI7, 7261-7270, Version 2027.01.01-114):
-- Nur idempotente Indizes, keine Nutzer/Bots anlegen (50
-- Test-Bots seedet nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, Zufallspasswort
-- je Seed nur Hash + einmal in Seed-Antwort, 🤖 erkennbar,
-- Support-Meldung je Bot, nie Dating). Chatliste Gruppen+
-- Einzel+Dating, Dating Voice/Anruf mit STUN, kein TURN
-- (Code ehrlich). Wallet ohne Floor, alles bis 0, nie
-- negativ (Code+CHECK). Admin DB versteckt, Modus nur
-- Haupt-Admin MrFlammenfurz. Registrierung ehrlich.
CREATE INDEX IF NOT EXISTS idx_friend_voice_pair_rev
  ON friend_voice_messages(receiver_id,sender_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_call_receiver_created
  ON dating_call_signals(receiver_id,created_at,id);
CREATE INDEX IF NOT EXISTS idx_dating_voice_sender
  ON dating_voice_messages(sender_id,match_id,id);

-- Snapshot 119 (KI10, 7391-7400, Version 2027.01.01-115):
-- 10 Tabellen nachgetragen, die der Code bisher nur selbst
-- per CREATE TABLE IF NOT EXISTS anlegte (app/chatrooms/
-- game-engine/legacy/moderation/router) - frische DB aus
-- schema.sql war damit unvollstaendig. DDL = vollste Code-
-- Variante. Keine Nutzer/Bots anlegen (50 Test-Bots seedet
-- nur Haupt-Admin in der App, nie Dating). Genau 8 Spiele
-- (Katalog/Engine), Wallet ohne Floor bis 0 nie negativ,
-- Admin DB versteckt nur MrFlammenfurz, kein Captcha.
CREATE TABLE IF NOT EXISTS game_rooms(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'code'
    CHECK(visibility IN ('public','code')),
  join_code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'waiting'
    CHECK(status IN ('waiting','playing','ended')),
  max_players INTEGER NOT NULL DEFAULT 4,
  ai_fillers INTEGER NOT NULL DEFAULT 0,
  ai_strength TEXT NOT NULL DEFAULT 'normal'
    CHECK(ai_strength IN ('leicht','normal')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  started_at TEXT,ended_at TEXT,client_room_id TEXT);
CREATE TABLE IF NOT EXISTS game_room_members(
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'player'
    CHECK(role IN ('player','spectator')),
  ai_slot INTEGER,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS game_room_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  client_msg_id TEXT);
CREATE TABLE IF NOT EXISTS game_room_state(
  room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,
  state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_game_room_messages_room
  ON game_room_messages(room_id,id);
CREATE INDEX IF NOT EXISTS idx_game_rooms_status
  ON game_rooms(status,visibility,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_game_rooms_client
  ON game_rooms(host_id,client_room_id) WHERE client_room_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_game_room_msg_client
  ON game_room_messages(room_id,user_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS game_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT
    CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_game_voice_room
  ON game_voice_messages(room_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_game_voice_client
  ON game_voice_messages(room_id,sender_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS comment_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target_type TEXT NOT NULL CHECK(target_type IN ('video')),
  target_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
  client_msg_id TEXT
    CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
  audio_hash TEXT,
  moderation_status TEXT NOT NULL DEFAULT 'visible'
    CHECK(moderation_status IN ('visible','hidden')),
  deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_comment_voice_target
  ON comment_voice_messages(target_type,target_id,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_comment_voice_client
  ON comment_voice_messages(user_id,client_msg_id)
  WHERE client_msg_id IS NOT NULL;
CREATE TABLE IF NOT EXISTS live_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,user_id INTEGER NOT NULL,
  mime TEXT NOT NULL,data_base64 TEXT NOT NULL,
  byte_size INTEGER NOT NULL,duration_ms INTEGER NOT NULL,
  client_msg_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(room_id,user_id,client_msg_id));
CREATE TABLE IF NOT EXISTS voice_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  context TEXT NOT NULL CHECK(context IN ('room','dating','friend')),
  voice_id INTEGER NOT NULL,
  room_id INTEGER REFERENCES chat_rooms(id) ON DELETE SET NULL,
  match_id INTEGER,
  reason TEXT NOT NULL CHECK(reason IN
    ('spam','harassment','fake_profile','underage_suspected',
     'sexual_content','scam','other')),
  details TEXT CHECK(details IS NULL OR length(details)<=500),
  status TEXT NOT NULL DEFAULT 'open'
    CHECK(status IN ('open','reviewing','actioned','dismissed')),
  central_report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  CHECK(reporter_id<>reported_user_id));
CREATE INDEX IF NOT EXISTS idx_voice_reports_status
  ON voice_reports(status,created_at,id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_voice_reports_open_dedupe
  ON voice_reports(reporter_id,context,voice_id)
  WHERE status IN ('open','reviewing');
CREATE TABLE IF NOT EXISTS voice_report_audit(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id INTEGER NOT NULL REFERENCES voice_reports(id) ON DELETE CASCADE,
  actor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action TEXT NOT NULL CHECK(action IN
    ('created','dismiss','reviewing','actioned','audio_access',
     'blocked_sender')),
  old_status TEXT,new_status TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_voice_report_audit_report
  ON voice_report_audit(report_id,id);
CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- Snapshot 120 (KI7, 7461-7470, Zielversion 2027.01.01-116):
-- Nur idempotente Indizes, keine Nutzer/Bots anlegen (50
-- Test-Bots seedet nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, Zufallspasswort
-- je Seed nur Hash + einmal in Seed-Antwort, 🤖 erkennbar,
-- Support-Meldung je Bot, nie Dating/Anruf). Support-
-- Pagination/Filter (Kategorie+Status+Cursor), Bot-Delete-
-- Orphan-Cleanup (Spiel-Mitglieder/Live-Voice/Voice-Reports
-- je Nutzer). Wallet ohne Floor, alles bis 0, nie negativ
-- (Code+CHECK). Bestand/Wallet wird nicht geaendert.
CREATE INDEX IF NOT EXISTS idx_support_bug_cat_status
  ON support_bug_reports(category,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_game_room_members_user
  ON game_room_members(user_id,room_id);
CREATE INDEX IF NOT EXISTS idx_live_voice_user
  ON live_voice_messages(user_id,id);
CREATE INDEX IF NOT EXISTS idx_voice_reports_reporter
  ON voice_reports(reporter_id,id);
CREATE INDEX IF NOT EXISTS idx_voice_reports_reported
  ON voice_reports(reported_user_id,id);

-- Snapshot 121 (KI7, 7561-7570, Zielversion 2027.01.01-117):
-- Nur idempotente Indizes, keine Nutzer/Bots anlegen (50
-- Test-Bots seedet nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, Zufallspasswort
-- je Seed nur Hash + einmal in Seed-Antwort, 🤖 erkennbar,
-- Support-Meldung je Bot, nie Dating/Anruf, Rotation
-- loescht Sessions/Mail-Token/Social-Login). Bot-Seed/
-- Liste/Status (Mail lower), Rotations-Cleanup, Dating-
-- Signal-Polling, Spiel-Chat, Wallet-Verlauf. Wallet ohne
-- Floor, alles bis 0, nie negativ (Code+CHECK).
-- Bestand/Wallet wird nicht geaendert.
CREATE INDEX IF NOT EXISTS idx_users_email_lower121
  ON users(lower(trim(email)));
-- 122/7669: exakte Duplikate (121) entfernt - idx_email_tokens_
-- user/social_identities_user/dating_call_match/game_room_
-- messages_room/support_bug_user decken das ab, wallets ist PK.

-- Snapshot 122 (KI7, 7661-7670, Zielversion 2027.01.01-118):
-- Nur idempotente Indizes, keine Nutzer/Bots anlegen (50
-- Test-Bots seedet nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, Zufallspasswort
-- je Seed nur Hash + einmal in Seed-Antwort, 🤖 erkennbar,
-- Support-Meldung je Bot, nie Dating/Anruf, Rotation
-- loescht Sessions/Mail-Token/Social-Login, Bot-Loeschung
-- nur Haupt-Admin raeumt Orphans). Indizes fuer Orphan-
-- Cleanup (Bot-/Konto-Loeschung), Admin-Audit-Ziel und
-- Dating-Anrufer. Wallet ohne Floor, alles bis 0, nie
-- negativ (Code+CHECK). Bestand/Wallet unveraendert.
CREATE INDEX IF NOT EXISTS idx_comments_user122
  ON comments(user_id,id);
CREATE INDEX IF NOT EXISTS idx_videos_user122
  ON videos(user_id,id);
CREATE INDEX IF NOT EXISTS idx_live_messages_user122
  ON live_messages(user_id,id);
CREATE INDEX IF NOT EXISTS idx_live_memberships_user122
  ON live_memberships(user_id,host_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_bans_user122
  ON chat_room_bans(user_id,room_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_sender122
  ON chat_room_messages(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_messages_sender122
  ON messages(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver122
  ON messages(receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_moderation_appeals_user122
  ON moderation_appeals(user_id,id);
CREATE INDEX IF NOT EXISTS idx_follow_events_follower122
  ON follow_events(follower_id,id);
CREATE INDEX IF NOT EXISTS idx_video_view_viewer122
  ON video_view_events(viewer_id,id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_target122
  ON admin_audit(target_user_id,id);
CREATE INDEX IF NOT EXISTS idx_email_verif_user122
  ON email_verification_tokens(user_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_calls_caller122
  ON dating_calls(caller_id,id);

-- Snapshot 123 (KI7, 7761-7770, Zielversion 2027.01.01-119):
-- Nur idempotente Indizes, keine Nutzer/Bots anlegen (50
-- Test-Bots seedet nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail exakt je Bot, Zufallspasswort
-- je Seed nur Hash + einmal in Seed-Antwort, 🤖 erkennbar,
-- Support-Meldung je Bot, nie Dating/Anruf, Rotation
-- loescht Sessions/Mail-Token/Social-Login). Indizes fuer
-- Session-Rotation (user+expiry), Dating-Voice-Polling
-- (match+deleted+Cursor, keine Duplikate/Luecken) und
-- Dating-Discover (sichtbar+grob, Standort nur Swipe).
-- Wallet ohne Floor, alles bis 0, nie negativ (Code+CHECK).
-- Bestand/Wallet unveraendert, Koordinaten nie in Antworten
-- (Router-Scrubber), ETag konto-gebunden im Router.
CREATE INDEX IF NOT EXISTS idx_sessions_user_expires123
  ON sessions(user_id,expires_at);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match_deleted123
  ON dating_voice_messages(match_id,deleted_at,id);
CREATE INDEX IF NOT EXISTS idx_profiles_dating_coarse123
  ON profiles(dating_visible,dating_suspended,coarse_lat,coarse_lon);

-- Snapshot 124 (KI9, 7881-7890, Zielversion 2027.01.01-120):
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. YouTube/Filter/Vorlagen/eigene Videos/
-- Beitraege/Highlights/Feed/Create/Social-Login sind im Code
-- entfernt (Routen 410); Alt-Tabellen (videos/comments/feed_*/
-- social_*/studio_*) werden hier NICHT geloescht: Bestands-
-- Daten bleiben unangetastet, kein DROP in Schema/Migration.
-- Nur idempotente Indizes fuer Bot-Orphan-Cleanup (Bot-Raeume
-- ohne echte Mitglieder, *_by-Referenzen), Support-Liste des
-- Haupt-Admins und Wallet-Transaktionen. Keine Nutzer/Bots
-- anlegen (50 Test-Bots seedet nur Haupt-Admin: echt DB,
-- bestaetigte .invalid-Mail, Zufallspasswort je Seed, 🤖,
-- Support-Meldung je Bot, nie Dating). Wallet ohne Floor,
-- alles bis 0, nie negativ. Admin versteckt in DB, Modus nur
-- eigenes Konto MrFlammenfurz, andere nie Admin erkennbar.
CREATE INDEX IF NOT EXISTS idx_game_rooms_host124
  ON game_rooms(host_id,id);
CREATE INDEX IF NOT EXISTS idx_live_rooms_host124
  ON live_rooms(host_id,id);
CREATE INDEX IF NOT EXISTS idx_reports_resolved124
  ON reports(resolved_by,id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_actor124
  ON admin_audit(actor_id,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_reports_resolved124
  ON chat_room_reports(resolved_by,id);
CREATE INDEX IF NOT EXISTS idx_voice_reports_resolved124
  ON voice_reports(resolved_by,id);
CREATE INDEX IF NOT EXISTS idx_support_bug_status_user124
  ON support_bug_reports(status,user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_created124
  ON wallet_transactions(user_id,created_at DESC,id DESC);

-- Snapshot 125 (KI7, 7961-7970, Zielversion 2027.01.01-121):
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. YouTube/Filter/Vorlagen/eigene Videos/
-- Beitraege/Feed/Create/Videochat/Social-Login/Text ausser-
-- halb Live+Spiele sind im Code entfernt (Routen 410); Alt-
-- Tabellen werden NICHT geloescht, keine Daten angefasst.
-- Nur idempotente Indizes: WhatsApp-Ungelesen (Gruppen-
-- Voice je Raum ohne Geloeschte, Einzel-Voice Empfaenger,
-- last_read_voice_id), Dating-Call-Signal-Absender (Orphan-
-- Cleanup), Live-Signal-Absender + Ablauf-Cleanup. Keine
-- Nutzer/Bots anlegen (50 Test-Bots seedet nur Haupt-Admin:
-- echt DB, bestaetigte .invalid-Mail, Zufallspasswort je
-- Seed, erkennbar, Support-Meldung je Bot, nie Dating).
-- Wallet ohne Floor, alles bis 0, nie negativ. Admin ver-
-- steckt in DB, Modus nur eigenes Konto MrFlammenfurz.
CREATE INDEX IF NOT EXISTS idx_chatroom_voice_room_deleted125
  ON chatroom_voice_messages(room_id,deleted_at,id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_receiver_deleted125
  ON friend_voice_messages(receiver_id,deleted_at,read_at,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_user_read125
  ON chat_room_members(user_id,last_read_voice_id,room_id);
CREATE INDEX IF NOT EXISTS idx_dating_call_sender125
  ON dating_call_signals(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_live_signals_sender125
  ON live_signals(sender_id,id);
CREATE INDEX IF NOT EXISTS idx_live_signals_created125
  ON live_signals(created_at,id);

-- Snapshot 126 (KI7, 8061-8070, Zielversion 2027.01.01-122):
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Entfernte Funktionen bleiben entfernt
-- (Routen 410/voice_only), Alt-Tabellen werden NICHT
-- geloescht, keine Daten angefasst. Nur idempotente Indizes:
-- Bot-/Nutzer-Suche ueber Anzeigename, Support je Konto+Status
-- (Bot-Support-Meldungen nur Haupt-Admin, Code), gegenseitige
-- Freunde fuer Einzel-Chat, Dating-Voice-Ungelesen, Gruppen-
-- Name-Suche, Freund-Voice-Absender (Bot-Cleanup). Keine
-- Nutzer/Bots anlegen (50 Test-Bots seedet/loescht nur
-- Haupt-Admin: echt DB, bestaetigte .invalid-Mail,
-- Zufallspasswort je Seed, 🤖 erkennbar, nie Dating/Anruf).
-- Wallet ohne Floor, alles bis 0, nie negativ. Admin
-- versteckt in DB, Modus nur eigenes Konto MrFlammenfurz.
CREATE INDEX IF NOT EXISTS idx_users_display_lower126
  ON users(lower(trim(display_name)),id);
CREATE INDEX IF NOT EXISTS idx_support_bug_user_status126
  ON support_bug_reports(user_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_follows_following_follower126
  ON follows(following_id,follower_id);
CREATE INDEX IF NOT EXISTS idx_dating_voice_receiver_deleted126
  ON dating_voice_messages(receiver_id,deleted_at,read_at,id);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_name_lower126
  ON chat_rooms(lower(trim(name)),id);
CREATE INDEX IF NOT EXISTS idx_friend_voice_sender_deleted126
  ON friend_voice_messages(sender_id,deleted_at,id);

-- Snapshot 127 (KI7, 8161-8170, Zielversion 2027.01.01-123):
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Text ist echt (Einzel friend_text_
-- messages, Gruppe/Raum chat_room_messages, Match messages;
-- loest die alte Voice-only-Notiz oben ab), Dating Swipe/
-- Undo echt (swipes/matches, Undo loescht die Entscheidung).
-- Keine Nutzer/Bots anlegen (50 Test-Bots seedet/loescht nur
-- Haupt-Admin in der App: echt DB, bestaetigte .invalid-Mail,
-- Zufallspasswort je Seed nur Hash, 🤖 erkennbar, Support-
-- Meldung je Bot nur Haupt-Admin, nie Dating/Anruf). Wallet
-- ohne Floor, alles bis 0, nie negativ. Admin versteckt in
-- DB, Modus nur eigenes Konto MrFlammenfurz. Nur idempotente
-- Indizes: Undo-letzte-Entscheidung, Wer-mag-mich-Ordnung,
-- Text-Ungelesen Einzel/Match, Raum-Text ohne Geloeschte,
-- Freund-Text-Absender (Vorschau/Bot-Cleanup).
CREATE INDEX IF NOT EXISTS idx_swipes_undo127
  ON swipes(from_user_id,COALESCE(updated_at,created_at) DESC,to_user_id DESC);
CREATE INDEX IF NOT EXISTS idx_swipes_likes127
  ON swipes(to_user_id,liked,super_like DESC,created_at DESC,from_user_id DESC);
CREATE INDEX IF NOT EXISTS idx_friend_text_unread127
  ON friend_text_messages(receiver_id,deleted_at,read_at,sender_id,id);
CREATE INDEX IF NOT EXISTS idx_friend_text_sender127
  ON friend_text_messages(sender_id,deleted_at,receiver_id,id);
CREATE INDEX IF NOT EXISTS idx_messages_unread127
  ON messages(receiver_id,read_at,match_id,id);
CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room_deleted127
  ON chat_room_messages(room_id,deleted_at,id);

-- Snapshot 129 (KI8, 8371-8380, Zielversion 2027.01.01-125):
-- Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
-- Support/Admin/News. Keine Nutzer/Bots anlegen (50 Test-Bots
-- seedet/loescht nur Haupt-Admin in der App: echt DB,
-- bestaetigte .invalid-Mail, Zufallspasswort je Seed nur Hash,
-- 🤖 erkennbar, Support-Meldung je Bot nur Haupt-Admin
-- sichtbar, nie Dating/Anruf). Wallet ohne Floor, alles bis
-- 0, nie negativ, Overflow-sicher (8373). Admin versteckt in
-- DB, Modus nur eigenes Konto MrFlammenfurz (8371).
-- Normalisierung wie Snapshot 78/89 (fremdes Admin max.
-- Moderator, Bot nie Admin) + Trigger, damit ein spaeterer
-- Schreibzugriff das nicht wieder aufweicht. Deckeln statt
-- ABORT: Router-/Legacy-Heilung darf nie an der DB scheitern.
-- Wallet-Stand wird NIE geaendert/gesenkt/geheilt.
UPDATE users SET role='moderator', is_admin=0, is_main_admin=0
 WHERE COALESCE(lower(trim(username)),'')<>'mrflammenfurz'
   AND (COALESCE(is_main_admin,0)<>0 OR COALESCE(is_admin,0)<>0
        OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin'));
UPDATE users SET role='user', is_admin=0, is_main_admin=0,
  admin_mode=0, show_city=0, show_distance=0
 WHERE (is_test_bot=1
   OR lower(trim(CAST(COALESCE(is_test_bot,'') AS TEXT)))
      IN ('true','yes','ja','on'))
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0);
-- 8371: fremdes Admin/Admin-Rang wird sofort gedeckelt
-- (Moderator bleibt), Haupt-Admin MrFlammenfurz unveraendert.
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap129_ins
AFTER INSERT ON users
WHEN COALESCE(lower(trim(NEW.username)),'')<>'mrflammenfurz'
 AND ((typeof(NEW.is_admin) IN ('integer','real') AND NEW.is_admin>0)
   OR (typeof(NEW.is_main_admin) IN ('integer','real')
       AND NEW.is_main_admin>0)
   OR lower(trim(CAST(COALESCE(NEW.is_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(CAST(COALESCE(NEW.is_main_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(COALESCE(NEW.role,''))) IN ('admin','superadmin'))
BEGIN
  UPDATE users SET
    role=CASE WHEN lower(trim(COALESCE(role,'')))
      IN ('admin','superadmin') THEN 'moderator' ELSE role END,
    is_admin=0, is_main_admin=0
  WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap129_upd
AFTER UPDATE ON users
WHEN COALESCE(lower(trim(NEW.username)),'')<>'mrflammenfurz'
 AND ((typeof(NEW.is_admin) IN ('integer','real') AND NEW.is_admin>0)
   OR (typeof(NEW.is_main_admin) IN ('integer','real')
       AND NEW.is_main_admin>0)
   OR lower(trim(CAST(COALESCE(NEW.is_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(CAST(COALESCE(NEW.is_main_admin,'') AS TEXT)))
      IN ('true','yes','ja','on')
   OR lower(trim(COALESCE(NEW.role,''))) IN ('admin','superadmin'))
BEGIN
  UPDATE users SET
    role=CASE WHEN lower(trim(COALESCE(role,'')))
      IN ('admin','superadmin') THEN 'moderator' ELSE role END,
    is_admin=0, is_main_admin=0
  WHERE id=NEW.id;
END;
-- 8372: Test-Bot nie Admin/Modus/Stadt-Anzeige, Rolle user.
CREATE TRIGGER IF NOT EXISTS trg_users_bot_cap129_ins
AFTER INSERT ON users
WHEN (NEW.is_test_bot=1
   OR lower(trim(CAST(COALESCE(NEW.is_test_bot,'') AS TEXT)))
      IN ('true','yes','ja','on'))
 AND (COALESCE(NEW.role,'')<>'user'
   OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR COALESCE(NEW.admin_mode,0)<>0
   OR COALESCE(NEW.show_city,0)<>0
   OR COALESCE(NEW.show_distance,0)<>0)
BEGIN
  UPDATE users SET role='user', is_admin=0, is_main_admin=0,
    admin_mode=0, show_city=0, show_distance=0
  WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_bot_cap129_upd
AFTER UPDATE ON users
WHEN (NEW.is_test_bot=1
   OR lower(trim(CAST(COALESCE(NEW.is_test_bot,'') AS TEXT)))
      IN ('true','yes','ja','on'))
 AND (COALESCE(NEW.role,'')<>'user'
   OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR COALESCE(NEW.admin_mode,0)<>0
   OR COALESCE(NEW.show_city,0)<>0
   OR COALESCE(NEW.show_distance,0)<>0)
BEGIN
  UPDATE users SET role='user', is_admin=0, is_main_admin=0,
    admin_mode=0, show_city=0, show_distance=0
  WHERE id=NEW.id;
END;
-- 8373: Wallet Overflow-sicher auch auf Bestands-DB (CHECK
-- laesst sich nicht nachruesten). Ungueltiger Schreibzugriff
-- wird abgelehnt, Bestand bleibt unveraendert (nie senken).
-- Code bucht nur 0..MAX_SAFE (app.js/legacy.js), Trigger
-- feuert im Normalbetrieb nie. Text/Inf/Int64-Riesen raus.
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard129_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow129'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard129_upd
BEFORE UPDATE ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow129'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard129_ins
BEFORE INSERT ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after<0 OR NEW.coins_after>9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after<0
      OR NEW.diamonds_after>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow129'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard129_upd
BEFORE UPDATE ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after<0 OR NEW.coins_after>9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after<0
      OR NEW.diamonds_after>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow129'); END;
-- 8374: Rematch nach Undo. Undo loescht die Entscheidung,
-- erneutes Like ist ein INSERT; die alte Match-Zeile
-- (UNIQUE Paar, unmatched gesetzt) wurde nie reaktiviert
-- (AUDIT128-KI2 F2). Trigger reaktiviert NUR fail-closed:
-- Gegen-Like steht, kein Block, kein Bot, beide Dating-Gate
-- strikt (Profil sichtbar/Stadt/grob 0,05-Raster/nicht
-- suspendiert/nicht privat, bestaetigt, nicht gesperrt/
-- deaktiviert, Stadt vorhanden, 18-120 grob UTC). Zweifel
-- (Alt-Flag-Formen) = kein Rematch, Code bleibt Autoritaet.
-- Unmatch ohne neuen Swipe-INSERT heilt nur der Code
-- (ON CONFLICT DO UPDATE), ehrlich offen im Audit.
CREATE TRIGGER IF NOT EXISTS trg_swipes_rematch129
AFTER INSERT ON swipes
WHEN NEW.liked=1
BEGIN
  UPDATE matches
  SET unmatched_at=NULL, unmatched_by=NULL,
      created_at=CURRENT_TIMESTAMP
  WHERE user_a_id=min(NEW.from_user_id,NEW.to_user_id)
    AND user_b_id=max(NEW.from_user_id,NEW.to_user_id)
    AND unmatched_at IS NOT NULL
    AND EXISTS (SELECT 1 FROM swipes s
      WHERE s.from_user_id=NEW.to_user_id
        AND s.to_user_id=NEW.from_user_id AND s.liked=1)
    AND NOT EXISTS (SELECT 1 FROM blocks b
      WHERE (b.blocker_id=NEW.from_user_id
             AND b.blocked_id=NEW.to_user_id)
         OR (b.blocker_id=NEW.to_user_id
             AND b.blocked_id=NEW.from_user_id))
    AND NOT EXISTS (SELECT 1 FROM users u
      WHERE u.id IN (NEW.from_user_id,NEW.to_user_id)
        AND (u.is_test_bot=1
          OR lower(trim(CAST(COALESCE(u.is_test_bot,'') AS TEXT)))
             IN ('true','yes','ja','on')
          OR COALESCE(u.is_banned,0)<>0
          OR u.deactivated_at IS NOT NULL
          OR u.email_verified_at IS NULL
          OR length(trim(COALESCE(u.city,'')))<1
          OR u.birthdate IS NULL
          OR date(u.birthdate) IS NULL
          OR date(u.birthdate)>date('now','-18 years')
          OR date(u.birthdate)<date('now','-121 years')))
    AND EXISTS (SELECT 1 FROM profiles p
      WHERE p.user_id=NEW.from_user_id
        AND p.dating_visible=1 AND p.show_city=1
        AND COALESCE(p.dating_suspended,0)=0
        AND COALESCE(p.account_visibility,'public')<>'private'
        AND datetime(p.dating_profile_created_at)>='2000-01-01'
        AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL
        AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001
        AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001)
    AND EXISTS (SELECT 1 FROM profiles p
      WHERE p.user_id=NEW.to_user_id
        AND p.dating_visible=1 AND p.show_city=1
        AND COALESCE(p.dating_suspended,0)=0
        AND COALESCE(p.account_visibility,'public')<>'private'
        AND datetime(p.dating_profile_created_at)>='2000-01-01'
        AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL
        AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001
        AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001);
END;
-- 8377: Chat-Entwurf serverseitig vorbereitet (bisher nur
-- Client-Speicher, Entwurf weg bei Geraetewechsel/Reload-
-- Loeschung). Tabelle allein ist KEINE Nutzerfunktion:
-- Code muss sie erst verdrahten (Gate je Chat wie Senden,
-- leerer Entwurf = Zeile loeschen). Ziel je Art: friend=
-- Nutzer-ID, match=Match-ID, room=Raum-ID.
CREATE TABLE IF NOT EXISTS chat_drafts (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chat_kind TEXT NOT NULL CHECK(chat_kind IN ('friend','match','room')),
  target_id INTEGER NOT NULL
    CHECK(typeof(target_id)='integer' AND target_id>0),
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, chat_kind, target_id)
);
-- 8372/8376/8378/8379: Pagination-/Read-/Gastplatz-Indizes
-- exakt fuer die Code-Queries (EXPLAIN im Audit), nur
-- idempotent, keine Daten aendern.
CREATE INDEX IF NOT EXISTS idx_users_bot_name129
  ON users(is_test_bot,lower(trim(username)),id);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_kind129
  ON wallet_transactions(user_id,kind,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_rooms_status_created129
  ON live_rooms(status,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_guest_requests_pending129
  ON live_guest_requests(room_id,status,created_at,user_id);
CREATE INDEX IF NOT EXISTS idx_live_participants_guest129
  ON live_participants(room_id,role,publishing,last_seen_at,user_id);
CREATE INDEX IF NOT EXISTS idx_reports_open129
  ON reports(lower(trim(status)),id DESC);
CREATE INDEX IF NOT EXISTS idx_blocks_blocker_created129
  ON blocks(blocker_id,created_at DESC,blocked_id);
CREATE INDEX IF NOT EXISTS idx_shop_purchases_applied_created129
  ON shop_purchases(user_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_gift_host_applied_created129
  ON live_gift_events(host_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_gift_sender_applied_created129
  ON live_gift_events(sender_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_gift_receiver_applied_created129
  ON gift_events(receiver_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_gift_sender_applied_created129
  ON gift_events(sender_id,applied,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_comments_user_created129
  ON comments(user_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_read129
  ON chat_room_members(user_id,room_id,
    last_read_message_id,last_read_voice_id);
CREATE INDEX IF NOT EXISTS idx_live_polls_room_status129
  ON live_polls(room_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_questions_room129
  ON live_questions(room_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_battles_room_status129
  ON live_battles(room_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_live_battles_opp_status129
  ON live_battles(opponent_room_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_drafts_user_updated129
  ON chat_drafts(user_id,updated_at DESC,chat_kind,target_id);

-- Snapshot 130 (KI7, 8461-8470, Zielversion 2027.01.01-126):
-- identisch zu migrations/migration-snapshot130-aufgaben-
-- 8461-8470.sql (ohne Kopf): Invite-Prefs serverseitig,
-- Support-Idempotenz, genau 1 Bot-Seed-Meldung, Profilzahlen
-- Dedupe/Selbst-Follow, Wallet-Guards bis 0 nie negativ/
-- Overflow. Keine Nutzer/Bots anlegen, Wallet-Stand nie
-- veraendern. Idempotent.
-- 8468: Freunde-einladen serverseitig wegmachbar, bleibt weg
-- je Konto auf jedem Geraet (nicht nur localStorage/Cookie).
CREATE TABLE IF NOT EXISTS user_ui_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  friend_invite_dismissed INTEGER NOT NULL DEFAULT 0
    CHECK(friend_invite_dismissed IN (0,1)),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
-- Alt-Junk in einer schon angelegten Prefs-Tabelle ehrlich
-- normalisieren (true-Formen = weg, alles andere = sichtbar),
-- bevor der Guard-Trigger unten neue Writes prueft.
UPDATE user_ui_preferences
SET friend_invite_dismissed = CASE
  WHEN friend_invite_dismissed = 1
    OR lower(trim(CAST(friend_invite_dismissed AS TEXT)))
       IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
  THEN 1 ELSE 0 END
WHERE NOT (friend_invite_dismissed IN (0,1)
   OR CAST(friend_invite_dismissed AS TEXT) IN ('0','1'));
CREATE TRIGGER IF NOT EXISTS trg_ui_prefs_guard130_ins
BEFORE INSERT ON user_ui_preferences
WHEN typeof(NEW.user_id) <> 'integer' OR NEW.user_id <= 0
  OR NOT (NEW.friend_invite_dismissed IN (0,1)
      OR CAST(NEW.friend_invite_dismissed AS TEXT) IN ('0','1'))
BEGIN SELECT RAISE(ABORT,'ui_prefs_invalid130'); END;
CREATE TRIGGER IF NOT EXISTS trg_ui_prefs_guard130_upd
BEFORE UPDATE ON user_ui_preferences
WHEN typeof(NEW.user_id) <> 'integer' OR NEW.user_id <= 0
  OR NOT (NEW.friend_invite_dismissed IN (0,1)
      OR CAST(NEW.friend_invite_dismissed AS TEXT) IN ('0','1'))
BEGIN SELECT RAISE(ABORT,'ui_prefs_invalid130'); END;

-- 8465: Support/Bug-Reports + Idempotenz (Retry/Doppel-Tipp
-- mit Key = dieselbe Meldung, kein Duplikat). Eigene Tabelle
-- statt ALTER-Spalte, damit die Migration idempotent bleibt.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',
  title TEXT NOT NULL CHECK(length(title) BETWEEN 3 AND 120),
  description TEXT NOT NULL CHECK(length(description) BETWEEN 5 AND 2000),
  app_version TEXT CHECK(app_version IS NULL OR length(app_version)<=40),
  platform TEXT CHECK(platform IS NULL OR length(platform)<=40),
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  idempotency_key TEXT NOT NULL
    CHECK(length(idempotency_key) BETWEEN 8 AND 100),
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE TRIGGER IF NOT EXISTS trg_support_idem_guard130_ins
BEFORE INSERT ON support_bug_idempotency
WHEN typeof(NEW.user_id) <> 'integer' OR NEW.user_id <= 0
  OR typeof(NEW.idempotency_key) <> 'text'
  OR length(NEW.idempotency_key) NOT BETWEEN 8 AND 100
  OR (NEW.report_id IS NOT NULL
      AND (typeof(NEW.report_id) <> 'integer' OR NEW.report_id <= 0))
BEGIN SELECT RAISE(ABORT,'support_idempotency_invalid130'); END;
CREATE TRIGGER IF NOT EXISTS trg_support_idem_guard130_upd
BEFORE UPDATE ON support_bug_idempotency
WHEN typeof(NEW.user_id) <> 'integer' OR NEW.user_id <= 0
  OR typeof(NEW.idempotency_key) <> 'text'
  OR length(NEW.idempotency_key) NOT BETWEEN 8 AND 100
  OR (NEW.report_id IS NOT NULL
      AND (typeof(NEW.report_id) <> 'integer' OR NEW.report_id <= 0))
BEGIN SELECT RAISE(ABORT,'support_idempotency_invalid130'); END;
CREATE INDEX IF NOT EXISTS idx_support_bug_user130
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status130
  ON support_bug_reports(status,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_idem_report130
  ON support_bug_idempotency(report_id);

-- 8464: genau 1 Seed-Support-Meldung je Bot. Dubletten
-- (Race/Altbestand) loeschen, aelteste bleibt mit Status/
-- Historie; Idempotenz-Claims auf Dubletten mit weg.
DELETE FROM support_bug_idempotency
WHERE report_id IN (
  SELECT id FROM support_bug_reports b
  WHERE b.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND EXISTS (SELECT 1 FROM support_bug_reports o
      WHERE o.user_id = b.user_id AND o.title = b.title
        AND o.id < b.id));
DELETE FROM support_bug_reports
WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
  AND EXISTS (SELECT 1 FROM support_bug_reports o
    WHERE o.user_id = support_bug_reports.user_id
      AND o.title = support_bug_reports.title
      AND o.id < support_bug_reports.id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_bot_seed130
  ON support_bug_reports(user_id,title)
  WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen';

-- 8469: Profilzahlen ehrlich. Alt-DB ohne PK/CHECK liess
-- Doppel-Follows und Selbst-Follow zu (Zahl 3/4 statt 1/1).
CREATE TABLE IF NOT EXISTS follows (
  follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(follower_id,following_id),
  CHECK(follower_id<>following_id));
DELETE FROM follows WHERE follower_id = following_id;
DELETE FROM follows
WHERE EXISTS (SELECT 1 FROM follows o
  WHERE o.follower_id = follows.follower_id
    AND o.following_id = follows.following_id
    AND o.rowid < follows.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_follows_pair_unique130
  ON follows(follower_id,following_id);
CREATE INDEX IF NOT EXISTS idx_follows_following130
  ON follows(following_id,follower_id);
-- Selbst-Follow neuer Write: Insert still ignorieren (wie
-- INSERT OR IGNORE im Code, kein 500), Update ehrlich ablehnen.
CREATE TRIGGER IF NOT EXISTS trg_follows_self130_ins
BEFORE INSERT ON follows
WHEN NEW.follower_id = NEW.following_id
BEGIN SELECT RAISE(IGNORE); END;
CREATE TRIGGER IF NOT EXISTS trg_follows_self130_upd
BEFORE UPDATE ON follows
WHEN NEW.follower_id = NEW.following_id
BEGIN SELECT RAISE(ABORT,'follow_self130'); END;

-- 8466/8467: Wallet alles bis 0, kein Floor/Schutz, nie
-- negativ, nie Overflow. Bestand unveraendert, nur Guards
-- fuer neue Writes (auch wenn Migration 129 nicht lief).
CREATE TABLE IF NOT EXISTS wallets (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  coins INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins) IN ('integer','real')
      AND coins BETWEEN 0 AND 9007199254740991),
  diamonds REAL NOT NULL DEFAULT 0
    CHECK(typeof(diamonds) IN ('integer','real')
      AND diamonds BETWEEN 0 AND 9007199254740991),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  coins_delta INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins_delta) IN ('integer','real')
      AND abs(coins_delta) <= 9007199254740991),
  diamonds_delta INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(diamonds_delta) IN ('integer','real')
      AND abs(diamonds_delta) <= 9007199254740991),
  coins_after INTEGER
    CHECK(coins_after IS NULL OR (typeof(coins_after) IN ('integer','real')
      AND coins_after BETWEEN 0 AND 9007199254740991)),
  diamonds_after INTEGER
    CHECK(diamonds_after IS NULL OR (typeof(diamonds_after) IN ('integer','real')
      AND diamonds_after BETWEEN 0 AND 9007199254740991)),
  idempotency_key TEXT,
  meta TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem130
  ON wallet_transactions(user_id,idempotency_key)
  WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user130
  ON wallet_transactions(user_id,id DESC);
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard130_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins < 0 OR NEW.coins > 9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds < 0 OR NEW.diamonds > 9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow130'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard130_upd
BEFORE UPDATE ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins < 0 OR NEW.coins > 9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds < 0 OR NEW.diamonds > 9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow130'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard130_ins
BEFORE INSERT ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta) > 9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta) > 9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after < 0 OR NEW.coins_after > 9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after < 0
      OR NEW.diamonds_after > 9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow130'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard130_upd
BEFORE UPDATE ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta) > 9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta) > 9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after < 0 OR NEW.coins_after > 9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after < 0
      OR NEW.diamonds_after > 9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow130'); END;

-- Snapshot 132 (KI7, 8661-8670): 50 Bots erkennbar + Support-
-- Bug-Reports, Wallet alles bis 0 ohne Schutzgrenze, Premium
-- nur Extras (Basis frei, kein Schema-Gate), Admin versteckt
-- in DB. Keine Nutzer/Bots anlegen (Seed nur Haupt-Admin in
-- der App), Wallet-Stand NIE aendern. Idempotent.
-- Voraussetzung: users/profiles-Kernspalten (Code heilt sie);
-- betroffene Tabellen werden korrekt angelegt, falls sie
-- fehlen. user_entitlements.cancelled_at kann SQLite nicht
-- idempotent per ALTER nachruesten: frische Tabelle hat sie,
-- Bestand heilt ensureShopTables (legacy.js) selbst.
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  dating_visible INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',
  title TEXT NOT NULL CHECK(length(title) BETWEEN 3 AND 120),
  description TEXT NOT NULL CHECK(length(description) BETWEEN 5 AND 2000),
  app_version TEXT CHECK(app_version IS NULL OR length(app_version)<=40),
  platform TEXT CHECK(platform IS NULL OR length(platform)<=40),
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  idempotency_key TEXT NOT NULL
    CHECK(length(idempotency_key) BETWEEN 8 AND 100),
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS user_entitlements (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,category TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(quantity) IN ('integer','real')
      AND quantity BETWEEN 0 AND 9007199254740991),
  expires_at TEXT,cancelled_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,item_id));
CREATE TABLE IF NOT EXISTS wallets (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  coins INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins) IN ('integer','real')
      AND coins BETWEEN 0 AND 9007199254740991),
  diamonds REAL NOT NULL DEFAULT 0
    CHECK(typeof(diamonds) IN ('integer','real')
      AND diamonds BETWEEN 0 AND 9007199254740991),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  coins_delta INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins_delta) IN ('integer','real')
      AND abs(coins_delta) <= 9007199254740991),
  diamonds_delta INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(diamonds_delta) IN ('integer','real')
      AND abs(diamonds_delta) <= 9007199254740991),
  coins_after INTEGER
    CHECK(coins_after IS NULL OR (typeof(coins_after) IN ('integer','real')
      AND coins_after BETWEEN 0 AND 9007199254740991)),
  diamonds_after INTEGER
    CHECK(diamonds_after IS NULL OR (typeof(diamonds_after) IN ('integer','real')
      AND diamonds_after BETWEEN 0 AND 9007199254740991)),
  idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));

-- 8661: Bot-Flag strikt 0/1. Alt-Text-Wahrformen = 1, sonst
-- Junk = 0; exakte Seed-Identitaet (TestBot1..50 + passende
-- .invalid-Mail, Registrierung kann das nie anlegen) = 1,
-- auch wenn das Flag verloren ging (erkennbar, nie Dating).
UPDATE users SET is_test_bot=1
 WHERE lower(trim(username)) IN ('testbot1','testbot2','testbot3','testbot4','testbot5','testbot6','testbot7','testbot8','testbot9','testbot10','testbot11','testbot12','testbot13','testbot14','testbot15','testbot16','testbot17','testbot18','testbot19','testbot20','testbot21','testbot22','testbot23','testbot24','testbot25','testbot26','testbot27','testbot28','testbot29','testbot30','testbot31','testbot32','testbot33','testbot34','testbot35','testbot36','testbot37','testbot38','testbot39','testbot40','testbot41','testbot42','testbot43','testbot44','testbot45','testbot46','testbot47','testbot48','testbot49','testbot50')
   AND lower(trim(COALESCE(email,'')))
       = lower(trim(username)) || '@flivanto-test.invalid'
   AND COALESCE(is_test_bot,0)<>1;
UPDATE users SET is_test_bot=CASE
  WHEN (typeof(is_test_bot) IN ('integer','real') AND is_test_bot>0)
    OR lower(trim(CAST(COALESCE(is_test_bot,'') AS TEXT)))
       IN ('1','1.0','01','+1','2','2.0','true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
  THEN 1 ELSE 0 END
 WHERE NOT (is_test_bot IN (0,1)
   OR CAST(is_test_bot AS TEXT) IN ('0','1'));
-- 8662: Bots oeffentlich erkennbar: 🤖-Anzeigename + public.
UPDATE users SET display_name='🤖 ' || trim(display_name)
 WHERE is_test_bot=1 AND trim(COALESCE(display_name,''))<>''
   AND display_name NOT LIKE '🤖%';
UPDATE users SET display_name='🤖 Test-Bot'
 WHERE is_test_bot=1 AND trim(COALESCE(display_name,''))='';
UPDATE users SET visibility='public'
 WHERE is_test_bot=1 AND COALESCE(visibility,'')<>'public';
-- 8663: Bots nie Dating (Alt-Profil unsichtbar schalten).
UPDATE profiles SET dating_visible=0
 WHERE COALESCE(dating_visible,0)<>0
   AND user_id IN (SELECT id FROM users WHERE is_test_bot=1);
-- 8669: Admin versteckt in DB, nur MrFlammenfurz. Fremdes
-- Admin max. Moderator, Bot nie Admin/Modus/Stadt-Anzeige.
-- Haupt-Admin und Wallet bleiben unveraendert.
UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
 WHERE COALESCE(lower(trim(username)),'')<>'mrflammenfurz'
   AND (COALESCE(is_main_admin,0)<>0 OR COALESCE(is_admin,0)<>0
     OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin'));
UPDATE users SET role='user',is_admin=0,is_main_admin=0,
  admin_mode=0,show_city=0,show_distance=0
 WHERE is_test_bot=1
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0);
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap132_ins
AFTER INSERT ON users
WHEN COALESCE(lower(trim(NEW.username)),'')<>'mrflammenfurz'
 AND (COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) IN ('admin','superadmin'))
BEGIN
  UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap132_upd
AFTER UPDATE ON users
WHEN COALESCE(lower(trim(NEW.username)),'')<>'mrflammenfurz'
 AND (COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) IN ('admin','superadmin'))
BEGIN
  UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_bot_cap132_ins
AFTER INSERT ON users
WHEN NEW.is_test_bot=1
 AND (COALESCE(NEW.role,'')<>'user' OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR COALESCE(NEW.admin_mode,0)<>0
   OR COALESCE(NEW.show_city,0)<>0
   OR COALESCE(NEW.show_distance,0)<>0
   OR COALESCE(NEW.visibility,'')<>'public')
BEGIN
  UPDATE users SET role='user',is_admin=0,is_main_admin=0,
    admin_mode=0,show_city=0,show_distance=0,visibility='public'
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_bot_cap132_upd
AFTER UPDATE ON users
WHEN NEW.is_test_bot=1
 AND (COALESCE(NEW.role,'')<>'user' OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR COALESCE(NEW.admin_mode,0)<>0
   OR COALESCE(NEW.show_city,0)<>0
   OR COALESCE(NEW.show_distance,0)<>0
   OR COALESCE(NEW.visibility,'')<>'public')
BEGIN
  UPDATE users SET role='user',is_admin=0,is_main_admin=0,
    admin_mode=0,show_city=0,show_distance=0,visibility='public'
   WHERE id=NEW.id;
END;

-- 8664: Support-Aliase kanonisch (Filter/Zaehler exakt),
-- Unbekanntes bleibt ehrlich stehen (Anzeige 'unknown').
UPDATE support_bug_reports SET category=CASE
  lower(replace(replace(trim(category),' ','_'),'-','_'))
  WHEN 'fehler' THEN 'bug' WHEN 'fehlerbericht' THEN 'bug'
  WHEN 'fehler_bericht' THEN 'bug'
  WHEN 'anmeldung' THEN 'login' WHEN 'konto' THEN 'login'
  WHEN 'account' THEN 'login' WHEN 'anmeldung_konto' THEN 'login'
  WHEN 'shop' THEN 'wallet' WHEN 'guthaben' THEN 'wallet'
  WHEN 'premium' THEN 'wallet' WHEN 'abo' THEN 'wallet'
  WHEN 'zahlung' THEN 'wallet' WHEN 'payment' THEN 'wallet'
  WHEN 'wallet_shop' THEN 'wallet'
  WHEN 'lives' THEN 'live' WHEN 'chats' THEN 'chat'
  WHEN 'dating' THEN 'chat'
  WHEN 'games' THEN 'spiele' WHEN 'game' THEN 'spiele'
  WHEN 'spiel' THEN 'spiele' WHEN 'profile' THEN 'profil'
  WHEN 'sonstige' THEN 'sonstiges' WHEN 'other' THEN 'sonstiges'
  ELSE category END
 WHERE category NOT IN ('bug','login','wallet','live','chat',
   'spiele','profil','sonstiges');
UPDATE support_bug_reports SET status=CASE
  lower(replace(replace(trim(status),' ','_'),'-','_'))
  WHEN 'offen' THEN 'open' WHEN 'new' THEN 'open'
  WHEN 'neu' THEN 'open'
  WHEN 'pending' THEN 'reviewing'
  WHEN 'in_progress' THEN 'reviewing'
  WHEN 'in_review' THEN 'reviewing'
  WHEN 'in_bearbeitung' THEN 'reviewing'
  WHEN 'wird_geprueft' THEN 'reviewing'
  WHEN 'wird_geprüft' THEN 'reviewing'
  WHEN 'in_pruefung' THEN 'reviewing'
  WHEN 'in_prüfung' THEN 'reviewing'
  WHEN 'pending_review' THEN 'reviewing'
  WHEN 'awaiting_review' THEN 'reviewing'
  WHEN 'done' THEN 'fixed' WHEN 'resolved' THEN 'fixed'
  WHEN 'behoben' THEN 'fixed' WHEN 'erledigt' THEN 'fixed'
  WHEN 'fertig' THEN 'fixed'
  WHEN 'geschlossen' THEN 'closed'
  WHEN 'abgeschlossen' THEN 'closed'
  ELSE status END
 WHERE status NOT IN ('open','reviewing','fixed','closed');
-- 8665: genau 1 Seed-Meldung je Bot (wie 130, falls 130 nie
-- lief) + verwaiste Idempotenz-Claims weg (Retry legt dann
-- ehrlich neu an statt 'gone' fuer immer).
DELETE FROM support_bug_idempotency
 WHERE report_id IN (
  SELECT id FROM support_bug_reports b
   WHERE b.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
     AND EXISTS (SELECT 1 FROM support_bug_reports o
       WHERE o.user_id=b.user_id AND o.title=b.title AND o.id<b.id));
DELETE FROM support_bug_reports
 WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
   AND EXISTS (SELECT 1 FROM support_bug_reports o
     WHERE o.user_id=support_bug_reports.user_id
       AND o.title=support_bug_reports.title
       AND o.id<support_bug_reports.id);
DELETE FROM support_bug_idempotency
 WHERE report_id IS NOT NULL AND NOT EXISTS (
   SELECT 1 FROM support_bug_reports b
    WHERE b.id=support_bug_idempotency.report_id
      AND b.user_id=support_bug_idempotency.user_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_bot_seed132
  ON support_bug_reports(user_id,title)
  WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen';
-- Neue Writes kanonisch; Alt-Junk-Zeilen bleiben per Admin
-- status-aenderbar (Guard nur bei geaendertem Feld).
CREATE TRIGGER IF NOT EXISTS trg_support_guard132_ins
BEFORE INSERT ON support_bug_reports
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR NEW.category NOT IN ('bug','login','wallet','live','chat',
       'spiele','profil','sonstiges')
  OR NEW.status NOT IN ('open','reviewing','fixed','closed')
  OR length(NEW.title) NOT BETWEEN 3 AND 120
  OR length(NEW.description) NOT BETWEEN 5 AND 2000
BEGIN SELECT RAISE(ABORT,'support_invalid132'); END;
CREATE TRIGGER IF NOT EXISTS trg_support_guard132_upd
BEFORE UPDATE ON support_bug_reports
WHEN (NEW.category<>OLD.category AND NEW.category NOT IN
       ('bug','login','wallet','live','chat','spiele','profil','sonstiges'))
  OR (NEW.status<>OLD.status AND NEW.status NOT IN
       ('open','reviewing','fixed','closed'))
  OR (NEW.title<>OLD.title
       AND length(NEW.title) NOT BETWEEN 3 AND 120)
  OR (NEW.description<>OLD.description
       AND length(NEW.description) NOT BETWEEN 5 AND 2000)
BEGIN SELECT RAISE(ABORT,'support_invalid132'); END;

-- 8667/8668: Premium nur Extras, Basis frei (kein Gate hier).
-- Junk-Premium wirkt nie: Menge strikt, zeitgebundene
-- Kategorien brauchen gueltiges Ablaufdatum, Premium nur
-- die 3 Katalog-Pakete. Bestand wie 131 normalisiert,
-- bezahlte gueltige Zeit bleibt unveraendert.
UPDATE user_entitlements SET quantity=0
 WHERE typeof(quantity) NOT IN ('integer','real')
    OR quantity<0 OR quantity>9007199254740991;
UPDATE user_entitlements SET quantity=0
 WHERE category IN ('premium','boosts','profile_effects','live_effects')
   AND (expires_at IS NULL OR datetime(expires_at) IS NULL);
-- Unbekanntes Premium-Paket: Menge 0 statt nur Ablauf=jetzt
-- (131), sonst wuerde der Guard unten jeden Re-Run abbrechen.
UPDATE user_entitlements SET quantity=0,expires_at=datetime('now')
 WHERE category='premium' AND quantity>0
   AND item_id NOT IN ('premium_7d','premium_30d','premium_90d');
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard132_ins
BEFORE INSERT ON user_entitlements
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects')
      AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
BEGIN SELECT RAISE(ABORT,'entitlement_invalid132'); END;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard132_upd
BEFORE UPDATE ON user_entitlements
WHEN typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects')
      AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
BEGIN SELECT RAISE(ABORT,'entitlement_invalid132'); END;
CREATE INDEX IF NOT EXISTS idx_entitlements_user_cat132
  ON user_entitlements(user_id,category,expires_at);

-- 8666: Wallet alles bis 0 benutzbar, KEINE Schutzgrenze/
-- kein Floor/Auffuellen. Bestand unveraendert, Guards lehnen
-- nur neue negative/Text/Overflow-Writes ab (0 ist erlaubt).
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard132_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow132'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard132_upd
BEFORE UPDATE ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow132'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard132_ins
BEFORE INSERT ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after<0 OR NEW.coins_after>9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after<0
      OR NEW.diamonds_after>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow132'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard132_upd
BEFORE UPDATE ON wallet_transactions
WHEN typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
    AND (typeof(NEW.coins_after) NOT IN ('integer','real')
      OR NEW.coins_after<0 OR NEW.coins_after>9007199254740991))
  OR (NEW.diamonds_after IS NOT NULL
    AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
      OR NEW.diamonds_after<0
      OR NEW.diamonds_after>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_tx_overflow132'); END;
-- 8670: Indizes fuer Bot-Liste/Support-Admin/Wallet-Verlauf.
CREATE INDEX IF NOT EXISTS idx_users_bot_exact132
  ON users(is_test_bot,lower(trim(username)),id);
CREATE INDEX IF NOT EXISTS idx_support_status_cat132
  ON support_bug_reports(status,category,id DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user132
  ON wallet_transactions(user_id,id DESC);

-- Snapshot 133 (KI7, 8761-8770) + Zusatz 50 🤖 TEST-Dating-
-- Profile: Dating Swipe/Undo/Filter/Matches, Standort grob
-- nur Dating, Bots nie Dating fuer normale Nutzer, 50 Bots
-- erkennbar + Support, Wallet alles bis 0 ohne Schutz,
-- Premium nur Extras/Basis frei, Admin versteckt in DB,
-- Registrierung Roboter/18-120 (Alter Berlin im Code).
-- TEST-Dating: eigene Tabellen, nur Haupt-Admin per App
-- (Admin-Gate 404 sonst), keine Seed-Zeilen hier: Seed nach
-- Deploy nur Haupt-Admin in der App. Keine Nutzer/Bots/
-- Test-Profile anlegen, Wallet-Stand nie senken. Idempotent.
-- Voraussetzung: users/profiles-Kernspalten (Code heilt sie).
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  account_visibility TEXT NOT NULL DEFAULT 'public',
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  coarse_lat REAL,coarse_lon REAL,location_updated_at TEXT,
  dating_profile_created_at TEXT,dating_bio TEXT,dating_photos TEXT,
  looking_for TEXT,interests TEXT,gender TEXT);
CREATE TABLE IF NOT EXISTS swipes (
  from_user_id INTEGER NOT NULL,to_user_id INTEGER NOT NULL,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(from_user_id,to_user_id),CHECK(from_user_id<>to_user_id),
  CHECK(super_like=0 OR liked=1));
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,unmatched_by INTEGER,
  UNIQUE(user_a_id,user_b_id),CHECK(user_a_id<user_b_id));
CREATE TABLE IF NOT EXISTS dating_preferences (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  looking_for_gender TEXT NOT NULL DEFAULT 'all',
  age_min INTEGER NOT NULL DEFAULT 18 CHECK(age_min BETWEEN 18 AND 120),
  age_max INTEGER NOT NULL DEFAULT 120
    CHECK(age_max>=age_min AND age_max<=120),
  max_distance_km INTEGER NOT NULL DEFAULT 50
    CHECK(max_distance_km IN (0,5,10,25,50,100)),
  goal TEXT,interests TEXT,smoking TEXT,alcohol TEXT,children TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS dating_test_profiles(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slot INTEGER NOT NULL UNIQUE CHECK(slot BETWEEN 1 AND 50),
  display_name TEXT NOT NULL CHECK(display_name LIKE '🤖 TEST%'),
  initials TEXT NOT NULL,
  avatar_hue INTEGER NOT NULL DEFAULT 320 CHECK(avatar_hue BETWEEN 0 AND 359),
  age INTEGER NOT NULL CHECK(age BETWEEN 18 AND 120),
  gender TEXT NOT NULL CHECK(gender IN ('weiblich','männlich','divers')),
  city TEXT NOT NULL DEFAULT 'Test-Stadt',
  distance_km INTEGER NOT NULL DEFAULT 5 CHECK(distance_km BETWEEN 0 AND 100),
  bio TEXT NOT NULL,interests TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_swipes(
  admin_id INTEGER NOT NULL,profile_id INTEGER NOT NULL,
  liked INTEGER NOT NULL CHECK(liked IN (0,1)),
  super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(admin_id,profile_id),CHECK(super_like=0 OR liked=1));
CREATE TABLE IF NOT EXISTS dating_test_matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,admin_id INTEGER NOT NULL,
  profile_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
  UNIQUE(admin_id,profile_id));
CREATE TABLE IF NOT EXISTS dating_test_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL CHECK(sender IN ('admin','test')),
  kind TEXT NOT NULL DEFAULT 'text' CHECK(kind IN ('text','voice')),
  body TEXT NOT NULL DEFAULT '',mime TEXT,data_base64 TEXT,
  duration_ms INTEGER,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL CHECK(sender IN ('admin','test')),
  kind TEXT NOT NULL CHECK(kind IN
    ('ring','offer','answer','ice','accept','decline','hangup','ended')),
  call_id TEXT NOT NULL,payload TEXT,
  media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS wallets (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  coins INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins) IN ('integer','real')
      AND coins BETWEEN 0 AND 9007199254740991),
  diamonds REAL NOT NULL DEFAULT 0
    CHECK(typeof(diamonds) IN ('integer','real')
      AND diamonds BETWEEN 0 AND 9007199254740991),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,
  diamonds_after INTEGER,idempotency_key TEXT,
  meta TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS user_entitlements (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,category TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(quantity) IN ('integer','real')
      AND quantity BETWEEN 0 AND 9007199254740991),
  expires_at TEXT,cancelled_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,item_id));

-- 8765: 🤖 nur echte Bots/TEST. Fake-🤖 echter Nutzer weg
-- (2x fuer 🤖🤖), Bot bleibt 🤖 + public (132, hier erneut).
UPDATE users SET display_name=trim(substr(display_name,2))
 WHERE COALESCE(is_test_bot,0)<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=trim(substr(display_name,2))
 WHERE COALESCE(is_test_bot,0)<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=username
 WHERE COALESCE(is_test_bot,0)<>1 AND trim(COALESCE(display_name,''))='';
UPDATE users SET display_name='🤖 ' || trim(display_name)
 WHERE is_test_bot=1 AND trim(COALESCE(display_name,''))<>''
   AND display_name NOT LIKE '🤖%';
UPDATE users SET display_name='🤖 Test-Bot'
 WHERE is_test_bot=1 AND trim(COALESCE(display_name,''))='';
CREATE TRIGGER IF NOT EXISTS trg_users_robot133_ins
AFTER INSERT ON users
WHEN (COALESCE(NEW.is_test_bot,0)<>1 AND NEW.display_name LIKE '🤖%')
  OR (NEW.is_test_bot=1 AND NEW.display_name NOT LIKE '🤖%')
BEGIN
  UPDATE users SET display_name=CASE WHEN is_test_bot=1
      THEN '🤖 ' || trim(COALESCE(NULLIF(trim(display_name),''),'Test-Bot'))
      WHEN trim(substr(display_name,2))='' THEN username
      ELSE trim(substr(display_name,2)) END
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_robot133_upd
AFTER UPDATE ON users
WHEN (COALESCE(NEW.is_test_bot,0)<>1 AND NEW.display_name LIKE '🤖%')
  OR (NEW.is_test_bot=1 AND NEW.display_name NOT LIKE '🤖%')
BEGIN
  UPDATE users SET display_name=CASE WHEN is_test_bot=1
      THEN '🤖 ' || trim(COALESCE(NULLIF(trim(display_name),''),'Test-Bot'))
      WHEN trim(substr(display_name,2))='' THEN username
      ELSE trim(substr(display_name,2)) END
   WHERE id=NEW.id;
END;

-- 8769: Admin versteckt DB. Aliase/numerische Raenge fremder
-- Konten max. Moderator (132 kannte nur admin/superadmin),
-- Bot immer user. Haupt-Admin (auch Vollbreite) unveraendert.
DROP TRIGGER IF EXISTS trg_users_admin_cap132_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap132_upd;
DROP TRIGGER IF EXISTS trg_users_bot_cap132_ins;
DROP TRIGGER IF EXISTS trg_users_bot_cap132_upd;
UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
 WHERE lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
   AND COALESCE(is_test_bot,0)<>1
   AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
     OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin',
       'super-admin','super_admin','super admin','administrator',
       'hauptadmin','haupt-admin','haupt_admin','mainadmin',
       'main_admin','main-admin','2','3','2.0','3.0','+2','+3','02','03'));
UPDATE users SET role='moderator'
 WHERE COALESCE(is_test_bot,0)<>1
   AND lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01');
UPDATE users SET role='user',is_admin=0,is_main_admin=0
 WHERE COALESCE(is_test_bot,0)<>1
   AND lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
   AND lower(trim(COALESCE(role,''))) NOT IN ('user','moderator');
UPDATE users SET role='user',is_admin=0,is_main_admin=0,admin_mode=0,
  show_city=0,show_distance=0,visibility='public'
 WHERE is_test_bot=1
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0
     OR COALESCE(visibility,'')<>'public');
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap133_ins
AFTER INSERT ON users
WHEN lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(NEW.username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
 AND (NEW.is_test_bot=1 OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) NOT IN ('user','moderator'))
BEGIN
  UPDATE users SET
    role=CASE WHEN is_test_bot=1 THEN 'user'
      WHEN lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01',
        'admin','superadmin','super-admin','super_admin','super admin',
        'administrator','hauptadmin','haupt-admin','haupt_admin',
        'mainadmin','main_admin','main-admin','2','3','2.0','3.0',
        '+2','+3','02','03') OR COALESCE(is_admin,0)<>0
        OR COALESCE(is_main_admin,0)<>0 THEN 'moderator'
      ELSE 'user' END,
    is_admin=0,is_main_admin=0,
    admin_mode=CASE WHEN is_test_bot=1 THEN 0 ELSE admin_mode END,
    show_city=CASE WHEN is_test_bot=1 THEN 0 ELSE show_city END,
    show_distance=CASE WHEN is_test_bot=1 THEN 0 ELSE show_distance END,
    visibility=CASE WHEN is_test_bot=1 THEN 'public' ELSE visibility END
   WHERE id=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS trg_users_admin_cap133_upd
AFTER UPDATE ON users
WHEN lower(trim(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(COALESCE(NEW.username,''),'ｍ','m'),'Ｍ','m'),'ｒ','r'),'Ｒ','r'),'ｆ','f'),'Ｆ','f'),'ｌ','l'),'Ｌ','l'),'ａ','a'),'Ａ','a'),'ｅ','e'),'Ｅ','e'),'ｎ','n'),'Ｎ','n'),'ｕ','u'),'Ｕ','u'),'ｚ','z'),'Ｚ','z')))<>'mrflammenfurz'
 AND (NEW.is_test_bot=1 OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) NOT IN ('user','moderator'))
BEGIN
  UPDATE users SET
    role=CASE WHEN is_test_bot=1 THEN 'user'
      WHEN lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01',
        'admin','superadmin','super-admin','super_admin','super admin',
        'administrator','hauptadmin','haupt-admin','haupt_admin',
        'mainadmin','main_admin','main-admin','2','3','2.0','3.0',
        '+2','+3','02','03') OR COALESCE(is_admin,0)<>0
        OR COALESCE(is_main_admin,0)<>0 THEN 'moderator'
      ELSE 'user' END,
    is_admin=0,is_main_admin=0,
    admin_mode=CASE WHEN is_test_bot=1 THEN 0 ELSE admin_mode END,
    show_city=CASE WHEN is_test_bot=1 THEN 0 ELSE show_city END,
    show_distance=CASE WHEN is_test_bot=1 THEN 0 ELSE show_distance END,
    visibility=CASE WHEN is_test_bot=1 THEN 'public' ELSE visibility END
   WHERE id=NEW.id;
END;

-- 8770: Geburtsdatum kanonisch ISO oder NULL (DE-Altformat
-- wird ISO, Junk NULL = nirgends eligible). Alter 18-120
-- Berlin prueft Code, kein UTC-CHECK hier.
UPDATE users SET birthdate=substr(birthdate,7,4)||'-'||
    substr(birthdate,4,2)||'-'||substr(birthdate,1,2)
 WHERE birthdate GLOB '[0-9][0-9].[0-9][0-9].[0-9][0-9][0-9][0-9]'
   AND date(substr(birthdate,7,4)||'-'||substr(birthdate,4,2)||'-'||
     substr(birthdate,1,2))=
     substr(birthdate,7,4)||'-'||substr(birthdate,4,2)||'-'||
     substr(birthdate,1,2);
UPDATE users SET birthdate=NULL
 WHERE birthdate IS NOT NULL
   AND NOT (length(birthdate)=10
     AND birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
     AND date(birthdate)=birthdate);
CREATE TRIGGER IF NOT EXISTS trg_users_register133_ins
BEFORE INSERT ON users
WHEN (NEW.birthdate IS NOT NULL AND NOT (length(NEW.birthdate)=10
    AND NEW.birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    AND date(NEW.birthdate)=NEW.birthdate))
  OR (COALESCE(NEW.is_test_bot,0)<>1 AND (
    lower(replace(replace(replace(trim(COALESCE(NEW.username,'')),
      '.',''),'_',''),'-','')) GLOB 'testbot*'
    AND lower(replace(replace(replace(trim(COALESCE(NEW.username,'')),
      '.',''),'_',''),'-','')) NOT GLOB '*[^a-z0-9]*'
    AND substr(lower(replace(replace(replace(trim(COALESCE(NEW.username,'')),
      '.',''),'_',''),'-','')),8) NOT GLOB '*[^0-9]*'
    OR lower(trim(COALESCE(NEW.email,''))) LIKE '%.invalid'))
BEGIN SELECT RAISE(ABORT,'register_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_users_register133_upd
BEFORE UPDATE ON users
WHEN NEW.birthdate IS NOT OLD.birthdate
 AND NEW.birthdate IS NOT NULL
 AND NOT (length(NEW.birthdate)=10
   AND NEW.birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
   AND date(NEW.birthdate)=NEW.birthdate)
BEGIN SELECT RAISE(ABORT,'register_invalid133'); END;

-- 8761: Swipe strikt, nie selbst, Bots nie Dating.
DELETE FROM swipes WHERE from_user_id=to_user_id
  OR from_user_id IN (SELECT id FROM users WHERE is_test_bot=1)
  OR to_user_id IN (SELECT id FROM users WHERE is_test_bot=1);
UPDATE swipes SET
  liked=CASE WHEN (typeof(liked) IN ('integer','real') AND liked>0)
    OR lower(trim(CAST(COALESCE(liked,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  super_like=CASE WHEN (typeof(super_like) IN ('integer','real')
      AND super_like>0)
    OR lower(trim(CAST(COALESCE(super_like,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END
 WHERE liked NOT IN (0,1) OR super_like NOT IN (0,1)
    OR typeof(liked)='text' OR typeof(super_like)='text';
UPDATE swipes SET super_like=0 WHERE liked=0 AND super_like<>0;
CREATE TRIGGER IF NOT EXISTS trg_swipes_guard133_ins
BEFORE INSERT ON swipes
WHEN NEW.from_user_id=NEW.to_user_id OR NEW.liked NOT IN (0,1)
  OR NEW.super_like NOT IN (0,1) OR (NEW.super_like=1 AND NEW.liked<>1)
  OR EXISTS(SELECT 1 FROM users u WHERE u.is_test_bot=1
       AND u.id IN (NEW.from_user_id,NEW.to_user_id))
BEGIN SELECT RAISE(ABORT,'swipe_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_swipes_guard133_upd
BEFORE UPDATE ON swipes
WHEN NEW.from_user_id=NEW.to_user_id OR NEW.liked NOT IN (0,1)
  OR NEW.super_like NOT IN (0,1) OR (NEW.super_like=1 AND NEW.liked<>1)
  OR EXISTS(SELECT 1 FROM users u WHERE u.is_test_bot=1
       AND u.id IN (NEW.from_user_id,NEW.to_user_id))
BEGIN SELECT RAISE(ABORT,'swipe_invalid133'); END;
CREATE INDEX IF NOT EXISTS idx_swipes_undo133
  ON swipes(from_user_id,COALESCE(updated_at,created_at) DESC,to_user_id DESC);

-- 8762: Filter kanonisch (Alter 18-120, Distanz-Stufen,
-- Geschlecht), Bot-Prefs weg. Undo = Swipe loeschen (Code).
DELETE FROM dating_preferences
 WHERE user_id IN (SELECT id FROM users WHERE is_test_bot=1);
UPDATE dating_preferences SET
  looking_for_gender=CASE lower(trim(COALESCE(looking_for_gender,'all')))
    WHEN 'weiblich' THEN 'weiblich' WHEN 'female' THEN 'weiblich'
    WHEN 'woman' THEN 'weiblich' WHEN 'frau' THEN 'weiblich'
    WHEN 'männlich' THEN 'männlich' WHEN 'maennlich' THEN 'männlich'
    WHEN 'male' THEN 'männlich' WHEN 'man' THEN 'männlich'
    WHEN 'mann' THEN 'männlich' WHEN 'divers' THEN 'divers'
    WHEN 'diverse' THEN 'divers' ELSE 'all' END,
  age_min=CASE WHEN typeof(age_min) IN ('integer','real')
      THEN MIN(120,MAX(18,CAST(age_min AS INTEGER))) ELSE 18 END,
  age_max=CASE WHEN typeof(age_max) IN ('integer','real')
      THEN MIN(120,MAX(18,CAST(age_max AS INTEGER))) ELSE 120 END,
  max_distance_km=CASE WHEN max_distance_km IN (0,5,10,25,50,100)
      THEN max_distance_km ELSE 50 END;
UPDATE dating_preferences SET age_max=age_min WHERE age_max<age_min;
CREATE TRIGGER IF NOT EXISTS trg_dating_prefs_guard133_ins
BEFORE INSERT ON dating_preferences
WHEN NEW.age_min NOT BETWEEN 18 AND 120
  OR NEW.age_max<NEW.age_min OR NEW.age_max>120
  OR NEW.max_distance_km NOT IN (0,5,10,25,50,100)
  OR NEW.looking_for_gender NOT IN ('all','weiblich','männlich','divers')
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1)
BEGIN SELECT RAISE(ABORT,'dating_filter_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_dating_prefs_guard133_upd
BEFORE UPDATE ON dating_preferences
WHEN NEW.age_min NOT BETWEEN 18 AND 120
  OR NEW.age_max<NEW.age_min OR NEW.age_max>120
  OR NEW.max_distance_km NOT IN (0,5,10,25,50,100)
  OR NEW.looking_for_gender NOT IN ('all','weiblich','männlich','divers')
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1)
BEGIN SELECT RAISE(ABORT,'dating_filter_invalid133'); END;

-- 8763: Matches kanonisch a<b, nie selbst/Bot aktiv,
-- Unmatch-Felder konsistent. Verdrehte Dublette wird
-- beendet, einzelne verdrehte Zeile gedreht (Chat bleibt).
DELETE FROM matches WHERE user_a_id=user_b_id;
UPDATE matches SET unmatched_at=COALESCE(unmatched_at,datetime('now')),
  unmatched_by=NULL
 WHERE unmatched_at IS NULL AND (
   user_a_id IN (SELECT id FROM users WHERE is_test_bot=1)
   OR user_b_id IN (SELECT id FROM users WHERE is_test_bot=1));
UPDATE matches SET unmatched_by=NULL
 WHERE unmatched_by IS NOT NULL
   AND (unmatched_at IS NULL
     OR unmatched_by NOT IN (user_a_id,user_b_id));
UPDATE matches SET unmatched_at=datetime('now'),unmatched_by=NULL
 WHERE user_a_id>user_b_id AND unmatched_at IS NULL
   AND EXISTS(SELECT 1 FROM matches o
     WHERE o.user_a_id=matches.user_b_id
       AND o.user_b_id=matches.user_a_id AND o.id<>matches.id);
UPDATE matches SET user_a_id=user_b_id,user_b_id=user_a_id
 WHERE user_a_id>user_b_id
   AND NOT EXISTS(SELECT 1 FROM matches o
     WHERE o.user_a_id=matches.user_b_id
       AND o.user_b_id=matches.user_a_id AND o.id<>matches.id);
CREATE TRIGGER IF NOT EXISTS trg_matches_guard133_ins
BEFORE INSERT ON matches
WHEN NEW.user_a_id>=NEW.user_b_id
  OR (NEW.unmatched_by IS NOT NULL
    AND (NEW.unmatched_at IS NULL
      OR NEW.unmatched_by NOT IN (NEW.user_a_id,NEW.user_b_id)))
  OR (NEW.unmatched_at IS NULL AND EXISTS(
    SELECT 1 FROM users u WHERE u.is_test_bot=1
      AND u.id IN (NEW.user_a_id,NEW.user_b_id)))
BEGIN SELECT RAISE(ABORT,'match_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_matches_guard133_upd
BEFORE UPDATE ON matches
WHEN NEW.user_a_id>=NEW.user_b_id
  OR (NEW.unmatched_by IS NOT NULL
    AND (NEW.unmatched_at IS NULL
      OR NEW.unmatched_by NOT IN (NEW.user_a_id,NEW.user_b_id)))
  OR (NEW.unmatched_at IS NULL AND EXISTS(
    SELECT 1 FROM users u WHERE u.is_test_bot=1
      AND u.id IN (NEW.user_a_id,NEW.user_b_id)))
BEGIN SELECT RAISE(ABORT,'match_invalid133'); END;
CREATE INDEX IF NOT EXISTS idx_matches_active133
  ON matches(user_a_id,user_b_id) WHERE unmatched_at IS NULL;

-- 8764: Standort nur grob (0,05-Raster) nur Dating.
-- Exakte Alt-Koordinaten werden gerundet, Junk/einseitig/
-- ausserhalb wird NULL-Paar. Bot: kein Dating/Standort.
UPDATE profiles SET
  dating_visible=CASE WHEN (typeof(dating_visible) IN ('integer','real')
      AND dating_visible>0)
    OR lower(trim(CAST(COALESCE(dating_visible,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  dating_suspended=CASE WHEN (typeof(dating_suspended) IN ('integer','real')
      AND dating_suspended>0)
    OR lower(trim(CAST(COALESCE(dating_suspended,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  show_city=CASE WHEN (typeof(show_city) IN ('integer','real') AND show_city>0)
    OR lower(trim(CAST(COALESCE(show_city,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END,
  show_distance=CASE WHEN (typeof(show_distance) IN ('integer','real')
      AND show_distance>0)
    OR lower(trim(CAST(COALESCE(show_distance,'') AS TEXT))) IN
      ('1','true','yes','ja','on') THEN 1 ELSE 0 END;
UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL
 WHERE (coarse_lat IS NULL)<>(coarse_lon IS NULL)
    OR typeof(coarse_lat) NOT IN ('integer','real')
    OR typeof(coarse_lon) NOT IN ('integer','real')
    OR coarse_lat NOT BETWEEN -90 AND 90
    OR coarse_lon NOT BETWEEN -180 AND 180;
UPDATE profiles SET coarse_lat=round(coarse_lat*20)/20.0,
  coarse_lon=round(coarse_lon*20)/20.0
 WHERE coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL;
UPDATE profiles SET dating_visible=0,dating_profile_created_at=NULL,
  dating_bio=NULL,dating_photos=NULL,show_city=0,show_distance=0,
  coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL,
  account_visibility='public'
 WHERE user_id IN (SELECT id FROM users WHERE is_test_bot=1);
CREATE TRIGGER IF NOT EXISTS trg_profiles_dating_guard133_ins
BEFORE INSERT ON profiles
WHEN NEW.dating_visible NOT IN (0,1) OR NEW.dating_suspended NOT IN (0,1)
  OR NEW.show_city NOT IN (0,1) OR NEW.show_distance NOT IN (0,1)
  OR (NEW.coarse_lat IS NULL)<>(NEW.coarse_lon IS NULL)
  OR (NEW.coarse_lat IS NOT NULL AND (
    typeof(NEW.coarse_lat) NOT IN ('integer','real')
    OR typeof(NEW.coarse_lon) NOT IN ('integer','real')
    OR NEW.coarse_lat NOT BETWEEN -90 AND 90
    OR NEW.coarse_lon NOT BETWEEN -180 AND 180
    OR abs(NEW.coarse_lat*20-round(NEW.coarse_lat*20))>=0.001
    OR abs(NEW.coarse_lon*20-round(NEW.coarse_lon*20))>=0.001))
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1
       AND (NEW.dating_visible<>0 OR NEW.coarse_lat IS NOT NULL
         OR NEW.show_city<>0 OR NEW.show_distance<>0))
BEGIN SELECT RAISE(ABORT,'dating_location_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_profiles_dating_guard133_upd
BEFORE UPDATE ON profiles
WHEN NEW.dating_visible NOT IN (0,1) OR NEW.dating_suspended NOT IN (0,1)
  OR NEW.show_city NOT IN (0,1) OR NEW.show_distance NOT IN (0,1)
  OR (NEW.coarse_lat IS NULL)<>(NEW.coarse_lon IS NULL)
  OR (NEW.coarse_lat IS NOT NULL AND (
    typeof(NEW.coarse_lat) NOT IN ('integer','real')
    OR typeof(NEW.coarse_lon) NOT IN ('integer','real')
    OR NEW.coarse_lat NOT BETWEEN -90 AND 90
    OR NEW.coarse_lon NOT BETWEEN -180 AND 180
    OR abs(NEW.coarse_lat*20-round(NEW.coarse_lat*20))>=0.001
    OR abs(NEW.coarse_lon*20-round(NEW.coarse_lon*20))>=0.001))
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id AND u.is_test_bot=1
       AND (NEW.dating_visible<>0 OR NEW.coarse_lat IS NOT NULL
         OR NEW.show_city<>0 OR NEW.show_distance<>0))
BEGIN SELECT RAISE(ABORT,'dating_location_invalid133'); END;

-- 8766: Support-Seed-Titel nur exakter Bot, TEST-Dating-
-- Titel nur Haupt-Admin. Fake-Titel wird ehrlich umbenannt.
UPDATE support_bug_reports SET title=title || ' (Nutzer)'
 WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
   AND NOT EXISTS(SELECT 1 FROM users u
     WHERE u.id=support_bug_reports.user_id AND u.is_test_bot=1
       AND lower(trim(u.username))='testbot' ||
         substr(support_bug_reports.title,10,
           instr(support_bug_reports.title,' Meldung:')-10)
       AND lower(trim(COALESCE(u.email,'')))=
         lower(trim(u.username)) || '@flivanto-test.invalid');
CREATE TRIGGER IF NOT EXISTS trg_support_seed_guard133_ins
BEFORE INSERT ON support_bug_reports
WHEN (NEW.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND u.is_test_bot=1
      AND lower(trim(u.username))='testbot' ||
        substr(NEW.title,10,instr(NEW.title,' Meldung:')-10)
      AND lower(trim(COALESCE(u.email,'')))=
        lower(trim(u.username)) || '@flivanto-test.invalid'))
  OR (NEW.title='🤖 TEST Dating: Support prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND lower(trim(u.username))='mrflammenfurz'))
BEGIN SELECT RAISE(ABORT,'support_seed_reserved133'); END;
CREATE TRIGGER IF NOT EXISTS trg_support_seed_guard133_upd
BEFORE UPDATE ON support_bug_reports
WHEN NEW.title<>OLD.title AND (
  (NEW.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND u.is_test_bot=1
      AND lower(trim(u.username))='testbot' ||
        substr(NEW.title,10,instr(NEW.title,' Meldung:')-10)
      AND lower(trim(COALESCE(u.email,'')))=
        lower(trim(u.username)) || '@flivanto-test.invalid'))
  OR (NEW.title='🤖 TEST Dating: Support prüfen'
    AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
      AND lower(trim(u.username))='mrflammenfurz')))
BEGIN SELECT RAISE(ABORT,'support_seed_reserved133'); END;

-- 8767: Wallet alles bis 0, kein Schutz/Floor/Auffuellen.
-- Duplikat-Zeilen: Keeper auf Max je Waehrung, dann Dedupe
-- (Stand sinkt nie). Guards nur negativ/Text/Overflow.
UPDATE wallets SET
  coins=COALESCE((SELECT MAX(o.coins) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.coins) IN ('integer','real')),coins),
  diamonds=COALESCE((SELECT MAX(o.diamonds) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.diamonds) IN ('integer','real')),diamonds)
 WHERE user_id IS NOT NULL AND rowid=(SELECT MIN(o2.rowid)
   FROM wallets o2 WHERE o2.user_id=wallets.user_id);
DELETE FROM wallets WHERE user_id IS NOT NULL AND EXISTS(
  SELECT 1 FROM wallets o WHERE o.user_id=wallets.user_id
    AND o.rowid<wallets.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallets_user_unique133
  ON wallets(user_id);
DELETE FROM wallet_transactions WHERE idempotency_key IS NOT NULL
  AND EXISTS(SELECT 1 FROM wallet_transactions o
    WHERE o.user_id=wallet_transactions.user_id
      AND o.idempotency_key=wallet_transactions.idempotency_key
      AND o.rowid<wallet_transactions.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem133
  ON wallet_transactions(user_id,idempotency_key)
  WHERE idempotency_key IS NOT NULL;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard133_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow133'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard133_upd
BEFORE UPDATE ON wallets
WHEN typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_overflow133'); END;

-- 8768: Premium nur Extras, Basis frei (kein Gate hier).
-- Junk wirkt nie, bezahlte gueltige Zeit unveraendert,
-- kaputtes cancelled_at ist keine Kuendigung.
UPDATE user_entitlements SET quantity=0
 WHERE typeof(quantity) NOT IN ('integer','real')
    OR quantity<0 OR quantity>9007199254740991;
UPDATE user_entitlements SET quantity=0
 WHERE category IN ('premium','boosts','profile_effects','live_effects')
   AND (expires_at IS NULL OR datetime(expires_at) IS NULL);
UPDATE user_entitlements SET quantity=0,expires_at=datetime('now')
 WHERE category='premium' AND quantity>0
   AND item_id NOT IN ('premium_7d','premium_30d','premium_90d');
UPDATE user_entitlements SET cancelled_at=NULL
 WHERE cancelled_at IS NOT NULL AND datetime(cancelled_at) IS NULL;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard133_ins
BEFORE INSERT ON user_entitlements
WHEN typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects')
      AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard133_upd
BEFORE UPDATE ON user_entitlements
WHEN typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects')
      AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid133'); END;

-- Zusatz: TEST-Dating-Guards (kurz, klar TEST).
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile133_ins
BEFORE INSERT ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid133'); END;
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile133_upd
BEFORE UPDATE ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid133'); END;
CREATE INDEX IF NOT EXISTS idx_dating_test_match133
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg133
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal133
  ON dating_test_call_signals(match_id,id);

-- Snapshot 134 (KI7, 8861-8870), Zielversion 2027.01.02-132:
-- Backend/DB: 50 Test-Bots erkennbar + Support-Bug-Reports,
-- Wallet alles Coins+Diamanten bis 0 (kein Schutz/Floor,
-- kein Auto-Refill, nie negativ), Premium nur Extras/Basis
-- frei/echtes Geld aus, Admin versteckt in DB (nur
-- MrFlammenfurz superadmin), Profilzahlen ohne Bots.
-- Keine Nutzer/Bots anlegen, Wallet-Stand nie senken,
-- bezahlte Premium-Zeit nie kuerzen. Idempotent (2x OK).
-- Voraussetzung: users-Kernspalten (Code heilt sie).
-- Migration NICHT live ausfuehren (nur Datei, Integrator).
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL,idempotency_key TEXT NOT NULL,
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS wallets (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  coins INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(coins) IN ('integer','real')
      AND coins BETWEEN 0 AND 9007199254740991),
  diamonds REAL NOT NULL DEFAULT 0
    CHECK(typeof(diamonds) IN ('integer','real')
      AND diamonds BETWEEN 0 AND 9007199254740991),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,
  diamonds_after INTEGER,idempotency_key TEXT,
  meta TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS user_entitlements (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,category TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0
    CHECK(typeof(quantity) IN ('integer','real')
      AND quantity BETWEEN 0 AND 9007199254740991),
  expires_at TEXT,cancelled_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,item_id));
CREATE TABLE IF NOT EXISTS follows (
  follower_id INTEGER NOT NULL,following_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(follower_id,following_id),
  CHECK(follower_id<>following_id));

-- 8861: Bot-Flag exakt: nur TestBot1..50 + exakte .invalid-
-- Mail darf is_test_bot=1 sein. Alt-Junk ('yes'/2) an echtem
-- Konto machte es zum Fake-Bot (Dating zu, 🤖-Name); exakter
-- Bot mit Junk-Flag wird kanonisch 1, sonst 0.
UPDATE users SET is_test_bot=CASE WHEN
    lower(trim(username)) GLOB 'testbot[0-9]*'
    AND lower(trim(username)) NOT GLOB 'testbot*[^0-9]*'
    AND CAST(substr(lower(trim(username)),8) AS INTEGER)
        BETWEEN 1 AND 50
    AND lower(trim(username))='testbot' ||
        CAST(substr(lower(trim(username)),8) AS INTEGER)
    AND lower(trim(COALESCE(email,'')))=
        lower(trim(username)) || '@flivanto-test.invalid'
    AND (typeof(is_test_bot) IN ('integer','real')
         AND is_test_bot>0
      OR lower(trim(CAST(COALESCE(is_test_bot,'') AS TEXT)))
         IN ('true','yes','ja','on','an','enabled','aktiv',
             'y','active','wahr','t','1','1.0','+1','01'))
  THEN 1 ELSE 0 END
 WHERE typeof(is_test_bot)<>'integer' OR is_test_bot NOT IN (0,1)
    OR (is_test_bot=1 AND NOT (
      lower(trim(username)) GLOB 'testbot[0-9]*'
      AND lower(trim(username)) NOT GLOB 'testbot*[^0-9]*'
      AND CAST(substr(lower(trim(username)),8) AS INTEGER)
          BETWEEN 1 AND 50
      AND lower(trim(username))='testbot' ||
          CAST(substr(lower(trim(username)),8) AS INTEGER)
      AND lower(trim(COALESCE(email,'')))=
          lower(trim(username)) || '@flivanto-test.invalid'));
-- Bot bleibt 🤖/public/ohne Standort, Fake-🤖 echter Nutzer weg.
UPDATE users SET display_name=trim(substr(display_name,2))
 WHERE is_test_bot<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=trim(substr(display_name,2))
 WHERE is_test_bot<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=username
 WHERE is_test_bot<>1 AND trim(COALESCE(display_name,''))='';
UPDATE users SET display_name='🤖 ' || trim(display_name),
  role='user',is_admin=0,is_main_admin=0,admin_mode=0,
  show_city=0,show_distance=0,visibility='public'
 WHERE is_test_bot=1 AND display_name NOT LIKE '🤖%';
UPDATE users SET role='user',is_admin=0,is_main_admin=0,
  admin_mode=0,show_city=0,show_distance=0,visibility='public'
 WHERE is_test_bot=1
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0
     OR COALESCE(visibility,'')<>'public');

-- 8862: Support. Verwaiste Meldungen/Claims (Konto weg) raus.
DELETE FROM support_bug_idempotency
 WHERE NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=support_bug_idempotency.user_id)
    OR (report_id IS NOT NULL AND NOT EXISTS(
      SELECT 1 FROM support_bug_reports b
       WHERE b.id=support_bug_idempotency.report_id
         AND b.user_id=support_bug_idempotency.user_id));
DELETE FROM support_bug_reports
 WHERE NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=support_bug_reports.user_id);
-- Seed-Titel-Varianten (🤖-Praefix/Klein/Mehrfach-Leerzeichen)
-- taeuschten Bot-Meldung vor (133 pruefte nur exakt).
-- Exakter Bot: Variante auf kanonischen Titel (Dublette weg,
-- aelteste kanonische bleibt). Fremder: ehrlich '(Nutzer)'.
DELETE FROM support_bug_reports
 WHERE lower(trim(replace(title,'🤖','')))
     LIKE 'test-bot % meldung: support-funktion prüfen'
   AND title NOT LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
   AND EXISTS(SELECT 1 FROM users u
     WHERE u.id=support_bug_reports.user_id AND u.is_test_bot=1
       AND lower(trim(u.username))='testbot' ||
         trim(substr(lower(trim(replace(
           support_bug_reports.title,'🤖',''))),10,
           instr(lower(trim(replace(
             support_bug_reports.title,'🤖',''))),
             ' meldung:')-10)))
   AND EXISTS(SELECT 1 FROM support_bug_reports o
     WHERE o.user_id=support_bug_reports.user_id
       AND o.title LIKE
         'Test-Bot % Meldung: Support-Funktion prüfen'
       AND o.id<>support_bug_reports.id);
UPDATE support_bug_reports SET title=
    'Test-Bot ' || trim(substr(lower(trim(replace(title,'🤖',''))),
      10,instr(lower(trim(replace(title,'🤖',''))),
        ' meldung:')-10))
    || ' Meldung: Support-Funktion prüfen'
 WHERE lower(trim(replace(title,'🤖','')))
     LIKE 'test-bot % meldung: support-funktion prüfen'
   AND title NOT LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
   AND EXISTS(SELECT 1 FROM users u
     WHERE u.id=support_bug_reports.user_id AND u.is_test_bot=1
       AND lower(trim(u.username))='testbot' ||
         trim(substr(lower(trim(replace(
           support_bug_reports.title,'🤖',''))),10,
           instr(lower(trim(replace(
             support_bug_reports.title,'🤖',''))),
             ' meldung:')-10)));
UPDATE support_bug_reports SET title=title || ' (Nutzer)'
 WHERE lower(trim(replace(title,'🤖','')))
     LIKE 'test-bot % meldung: support-funktion prüfen'
   AND title NOT LIKE '% (Nutzer)'
   AND NOT EXISTS(SELECT 1 FROM users u
     WHERE u.id=support_bug_reports.user_id AND u.is_test_bot=1
       AND lower(trim(u.username))='testbot' ||
         trim(substr(lower(trim(replace(
           support_bug_reports.title,'🤖',''))),10,
           instr(lower(trim(replace(
             support_bug_reports.title,'🤖',''))),
             ' meldung:')-10))
       AND lower(trim(COALESCE(u.email,'')))=
         lower(trim(u.username)) || '@flivanto-test.invalid');
CREATE TRIGGER IF NOT EXISTS trg_support_guard134_ins
BEFORE INSERT ON support_bug_reports
WHEN NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR (lower(trim(replace(NEW.title,'🤖','')))
        LIKE 'test-bot % meldung: support-funktion prüfen'
      AND NOT (NEW.title LIKE
          'Test-Bot % Meldung: Support-Funktion prüfen'
        AND EXISTS(SELECT 1 FROM users u
        WHERE u.id=NEW.user_id AND u.is_test_bot=1
          AND lower(trim(u.username))='testbot' ||
            trim(substr(lower(trim(replace(NEW.title,'🤖',''))),
              10,instr(lower(trim(replace(NEW.title,'🤖',''))),
                ' meldung:')-10))
          AND lower(trim(COALESCE(u.email,'')))=
            lower(trim(u.username)) || '@flivanto-test.invalid')))
BEGIN SELECT RAISE(ABORT,'support_reserved134'); END;
CREATE TRIGGER IF NOT EXISTS trg_support_guard134_upd
BEFORE UPDATE ON support_bug_reports
WHEN (NEW.user_id<>OLD.user_id
      AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id))
  OR (NEW.title<>OLD.title
      AND lower(trim(replace(NEW.title,'🤖','')))
        LIKE 'test-bot % meldung: support-funktion prüfen'
      AND NOT (NEW.title LIKE
          'Test-Bot % Meldung: Support-Funktion prüfen'
        AND EXISTS(SELECT 1 FROM users u
        WHERE u.id=NEW.user_id AND u.is_test_bot=1
          AND lower(trim(u.username))='testbot' ||
            trim(substr(lower(trim(replace(NEW.title,'🤖',''))),
              10,instr(lower(trim(replace(NEW.title,'🤖',''))),
                ' meldung:')-10))
          AND lower(trim(COALESCE(u.email,'')))=
            lower(trim(u.username)) || '@flivanto-test.invalid')))
BEGIN SELECT RAISE(ABORT,'support_reserved134'); END;

-- 8863: Wallet. Orphan-Wallet/-Tx (Konto weg) raus. Bruch-
-- Coins (1.5) waren nie ganz ausgebbar: auf naechste ganze
-- Coin aufgerundet (Stand sinkt nie, kein Refill sonst).
-- Diamanten duerfen Bruch sein (Tauschkurse). Alles bis 0.
DELETE FROM wallet_transactions
 WHERE NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=wallet_transactions.user_id);
DELETE FROM wallets
 WHERE user_id IS NULL OR NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=wallets.user_id);
UPDATE wallets SET coins=CAST(coins AS INTEGER)+1
 WHERE typeof(coins)='real' AND coins>0
   AND coins<>CAST(coins AS INTEGER)
   AND coins<9007199254740991;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard134_ins
BEFORE INSERT ON wallets
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR typeof(NEW.coins) NOT IN ('integer','real')
  OR NEW.coins<0 OR NEW.coins>9007199254740991
  OR NEW.coins<>CAST(NEW.coins AS INTEGER)
  OR typeof(NEW.diamonds) NOT IN ('integer','real')
  OR NEW.diamonds<0 OR NEW.diamonds>9007199254740991
BEGIN SELECT RAISE(ABORT,'wallet_invalid134'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallets_guard134_upd
BEFORE UPDATE ON wallets
WHEN (NEW.user_id<>OLD.user_id
      AND (typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
        OR NOT EXISTS(SELECT 1 FROM users u
          WHERE u.id=NEW.user_id)))
  OR ((NEW.coins IS NOT OLD.coins
       OR NEW.diamonds IS NOT OLD.diamonds)
      AND (typeof(NEW.coins) NOT IN ('integer','real')
        OR NEW.coins<0 OR NEW.coins>9007199254740991
        OR NEW.coins<>CAST(NEW.coins AS INTEGER)
        OR typeof(NEW.diamonds) NOT IN ('integer','real')
        OR NEW.diamonds<0
        OR NEW.diamonds>9007199254740991))
BEGIN SELECT RAISE(ABORT,'wallet_invalid134'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard134_ins
BEFORE INSERT ON wallet_transactions
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR length(NEW.kind) NOT BETWEEN 1 AND 41
  OR NEW.kind GLOB '*[^a-z0-9_]*' OR NEW.kind NOT GLOB '[a-z]*'
  OR typeof(NEW.coins_delta) NOT IN ('integer','real')
  OR NEW.coins_delta<>CAST(NEW.coins_delta AS INTEGER)
  OR abs(NEW.coins_delta)>9007199254740991
  OR typeof(NEW.diamonds_delta) NOT IN ('integer','real')
  OR abs(NEW.diamonds_delta)>9007199254740991
  OR (NEW.coins_after IS NOT NULL
      AND (typeof(NEW.coins_after) NOT IN ('integer','real')
        OR NEW.coins_after<0
        OR NEW.coins_after>9007199254740991
        OR NEW.coins_after<>CAST(NEW.coins_after AS INTEGER)))
  OR (NEW.diamonds_after IS NOT NULL
      AND (typeof(NEW.diamonds_after) NOT IN ('integer','real')
        OR NEW.diamonds_after<0
        OR NEW.diamonds_after>9007199254740991))
  OR (NEW.idempotency_key IS NOT NULL
      AND length(NEW.idempotency_key) NOT BETWEEN 1 AND 100)
BEGIN SELECT RAISE(ABORT,'wallet_tx_invalid134'); END;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_guard134_upd
BEFORE UPDATE ON wallet_transactions
WHEN NEW.user_id<>OLD.user_id OR NEW.kind<>OLD.kind
  OR NEW.coins_delta IS NOT OLD.coins_delta
  OR NEW.diamonds_delta IS NOT OLD.diamonds_delta
  OR NEW.coins_after IS NOT OLD.coins_after
  OR NEW.diamonds_after IS NOT OLD.diamonds_after
BEGIN SELECT RAISE(ABORT,'wallet_tx_immutable134'); END;

-- 8864/8865: Premium nur Extras, Basis frei, echtes Geld aus
-- (kein Gate hier). Kategorie/Item kanonisch: 'Premium' +
-- premium_forever umging 133, Premium-Item in falscher
-- Kategorie wirkte im Abo-Endpunkt. Bruch-Menge (0.5) wirkte
-- als aktiv: abgerundet (Junk nie aktiv). Bezahlte gueltige
-- Zeit unveraendert. Orphan-Entitlements raus.
DELETE FROM user_entitlements
 WHERE NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=user_entitlements.user_id);
-- Erst Junk-Menge 0 (133-Guard wuerde Kanonisierung sonst
-- abbrechen), dann Kategorie/Item kanonisch.
UPDATE user_entitlements SET quantity=CAST(quantity AS INTEGER)
 WHERE typeof(quantity)='real' AND quantity>0
   AND quantity<>CAST(quantity AS INTEGER);
UPDATE user_entitlements SET quantity=0
 WHERE (lower(trim(category)) NOT IN ('premium','boosts',
     'profile_effects','live_effects','gifts')
     AND trim(item_id) NOT IN ('premium_7d','premium_30d',
       'premium_90d','boost_profile_24h','boost_dating_7d',
       'profile_frame_neon','profile_name_flame',
       'profile_badge_king','live_hearts','live_fire',
       'live_crown'))
    OR (lower(trim(category))='premium' AND quantity>0
        AND trim(item_id) NOT IN
          ('premium_7d','premium_30d','premium_90d'))
    OR (trim(item_id) IN ('premium_7d','premium_30d',
          'premium_90d','boost_profile_24h','boost_dating_7d',
          'profile_frame_neon','profile_name_flame',
          'profile_badge_king','live_hearts','live_fire',
          'live_crown')
        AND quantity>0 AND datetime(expires_at) IS NULL)
    OR (lower(trim(category))='boosts' AND quantity>0
        AND trim(item_id) NOT IN
          ('boost_profile_24h','boost_dating_7d'))
    OR (lower(trim(category))='profile_effects' AND quantity>0
        AND trim(item_id) NOT IN ('profile_frame_neon',
          'profile_name_flame','profile_badge_king'))
    OR (lower(trim(category))='live_effects' AND quantity>0
        AND trim(item_id) NOT IN
          ('live_hearts','live_fire','live_crown'))
    OR (lower(trim(category)) IN ('premium','boosts',
          'profile_effects','live_effects') AND quantity>0
        AND datetime(expires_at) IS NULL);
UPDATE user_entitlements SET
  category=lower(trim(category)),item_id=trim(item_id)
 WHERE category<>lower(trim(category))
    OR item_id<>trim(item_id);
-- Katalog-Item bestimmt Kategorie (bezahlte Zeit bleibt).
UPDATE user_entitlements SET category=CASE
    WHEN item_id IN ('premium_7d','premium_30d','premium_90d')
      THEN 'premium'
    WHEN item_id IN ('boost_profile_24h','boost_dating_7d')
      THEN 'boosts'
    WHEN item_id IN ('profile_frame_neon','profile_name_flame',
      'profile_badge_king') THEN 'profile_effects'
    WHEN item_id IN ('live_hearts','live_fire','live_crown')
      THEN 'live_effects' ELSE category END
 WHERE item_id IN ('premium_7d','premium_30d','premium_90d',
     'boost_profile_24h','boost_dating_7d','profile_frame_neon',
     'profile_name_flame','profile_badge_king','live_hearts',
     'live_fire','live_crown');
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard134_ins
BEFORE INSERT ON user_entitlements
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR NEW.category NOT IN ('premium','boosts','profile_effects',
       'live_effects','gifts')
  OR typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR NEW.quantity<>CAST(NEW.quantity AS INTEGER)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN
        ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.category='boosts' AND NEW.quantity>0
      AND NEW.item_id NOT IN
        ('boost_profile_24h','boost_dating_7d'))
  OR (NEW.category='profile_effects' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('profile_frame_neon',
        'profile_name_flame','profile_badge_king'))
  OR (NEW.category='live_effects' AND NEW.quantity>0
      AND NEW.item_id NOT IN
        ('live_hearts','live_fire','live_crown'))
  OR (NEW.category IN ('premium','boosts','profile_effects',
        'live_effects') AND NEW.quantity>0
      AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.cancelled_at IS NOT NULL
      AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid134'); END;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard134_upd
BEFORE UPDATE ON user_entitlements
WHEN (NEW.user_id<>OLD.user_id
      AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id))
  OR NEW.category NOT IN ('premium','boosts','profile_effects',
       'live_effects','gifts')
  OR typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR NEW.quantity<>CAST(NEW.quantity AS INTEGER)
  OR (NEW.category='premium' AND NEW.quantity>0
      AND NEW.item_id NOT IN
        ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.category='boosts' AND NEW.quantity>0
      AND NEW.item_id NOT IN
        ('boost_profile_24h','boost_dating_7d'))
  OR (NEW.category='profile_effects' AND NEW.quantity>0
      AND NEW.item_id NOT IN ('profile_frame_neon',
        'profile_name_flame','profile_badge_king'))
  OR (NEW.category='live_effects' AND NEW.quantity>0
      AND NEW.item_id NOT IN
        ('live_hearts','live_fire','live_crown'))
  OR (NEW.category IN ('premium','boosts','profile_effects',
        'live_effects') AND NEW.quantity>0
      AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.cancelled_at IS NOT NULL
      AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid134'); END;

-- 8866/8867: Admin versteckt DB. Nur MrFlammenfurz mit DB-
-- Admin-Signal wird kanonisch superadmin+Flags (Name allein
-- vergibt nichts). Fremdes Flag/Rang max. Moderator, Flags
-- immer 0 (Router liess fremdes
-- is_main_admin=1 stehen). Bot bleibt user (8861 oben).
UPDATE users SET role='superadmin',is_admin=1,is_main_admin=1
 WHERE lower(trim(username))='mrflammenfurz' AND is_test_bot<>1
   AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
     OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin',
       'super-admin','super_admin','super admin','administrator',
       'hauptadmin','haupt-admin','haupt_admin','mainadmin',
       'main_admin','main-admin','2','3','2.0','3.0','+2','+3',
       '02','03'));
UPDATE users SET
  role=CASE WHEN lower(trim(COALESCE(role,''))) IN
      ('mod','moderator','1','1.0','+1','01','admin','superadmin',
       'super-admin','super_admin','super admin','administrator',
       'hauptadmin','haupt-admin','haupt_admin','mainadmin',
       'main_admin','main-admin','2','3','2.0','3.0','+2','+3',
       '02','03')
      OR COALESCE(is_admin,0)<>0
      OR COALESCE(is_main_admin,0)<>0
    THEN 'moderator' ELSE 'user' END,
  is_admin=0,is_main_admin=0
 WHERE lower(trim(username))<>'mrflammenfurz'
   AND is_test_bot<>1
   AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
     OR lower(trim(COALESCE(role,''))) NOT IN
        ('user','moderator'));
UPDATE users SET admin_mode=CASE
    WHEN admin_mode IS NULL
      OR trim(CAST(admin_mode AS TEXT))='' THEN 1
    WHEN (typeof(admin_mode) IN ('integer','real')
          AND admin_mode>0)
      OR lower(trim(CAST(admin_mode AS TEXT))) IN
         ('true','yes','ja','on','an','enabled','aktiv','y',
          'active','wahr','t','1','1.0','+1','01') THEN 1
    ELSE 0 END
 WHERE lower(trim(username))='mrflammenfurz'
   AND (typeof(admin_mode)<>'integer'
     OR admin_mode NOT IN (0,1));

-- 8868-8870: Profilzahlen (Code zaehlt nur echte Nutzer,
-- keine Bots, keine versteckten Videos) + Indizes dafuer.
DELETE FROM follows WHERE follower_id=following_id
  OR NOT EXISTS(SELECT 1 FROM users u
       WHERE u.id=follows.follower_id)
  OR NOT EXISTS(SELECT 1 FROM users u
       WHERE u.id=follows.following_id);
CREATE INDEX IF NOT EXISTS idx_follows_following134
  ON follows(following_id,follower_id);
CREATE INDEX IF NOT EXISTS idx_follows_follower134
  ON follows(follower_id,following_id);
CREATE INDEX IF NOT EXISTS idx_support_user134
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_entitlements_active134
  ON user_entitlements(user_id,category,expires_at)
  WHERE quantity>0;

-- Snapshot 136 (KI3, 8921-8930): 50 🤖 TEST-Dating-Profile
-- nur Haupt-Admin (Code-Gate 404 sonst), eigene Tabellen,
-- nie echtes Dating/Test-Bots, keine echten Personen/Fotos.
-- Ungueltige/Doppel-Slots + Orphans weg, Guards+Indizes.
-- Idempotent. Migration: migration-snapshot136-... (Datei).
DELETE FROM dating_test_call_signals WHERE match_id IN
  (SELECT m.id FROM dating_test_matches m
    JOIN dating_test_profiles p ON p.id=m.profile_id
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_messages WHERE match_id IN
  (SELECT m.id FROM dating_test_matches m
    JOIN dating_test_profiles p ON p.id=m.profile_id
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_matches WHERE profile_id IN
  (SELECT id FROM dating_test_profiles p
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_swipes WHERE profile_id IN
  (SELECT id FROM dating_test_profiles p
    WHERE p.slot NOT BETWEEN 1 AND 50 OR EXISTS(
      SELECT 1 FROM dating_test_profiles o
      WHERE o.slot=p.slot AND o.rowid<p.rowid));
DELETE FROM dating_test_profiles
 WHERE slot NOT BETWEEN 1 AND 50 OR EXISTS(
   SELECT 1 FROM dating_test_profiles o
   WHERE o.slot=dating_test_profiles.slot
     AND o.rowid<dating_test_profiles.rowid);
DELETE FROM dating_test_call_signals WHERE match_id NOT IN
  (SELECT id FROM dating_test_matches);
DELETE FROM dating_test_messages WHERE match_id NOT IN
  (SELECT id FROM dating_test_matches);
DELETE FROM dating_test_matches WHERE profile_id NOT IN
  (SELECT id FROM dating_test_profiles);
DELETE FROM dating_test_swipes WHERE profile_id NOT IN
  (SELECT id FROM dating_test_profiles);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_test_slot133
  ON dating_test_profiles(slot);
CREATE INDEX IF NOT EXISTS idx_dating_test_match133
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg133
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal133
  ON dating_test_call_signals(match_id,id);
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile135_ins
BEFORE INSERT ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.bio NOT LIKE '🤖 TEST%' OR NEW.city<>'Test-Stadt'
  OR NEW.initials NOT GLOB 'T[0-9]*' OR length(NEW.initials)>3
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid135'); END;
CREATE TRIGGER IF NOT EXISTS trg_dating_test_profile135_upd
BEFORE UPDATE ON dating_test_profiles
WHEN NEW.slot NOT BETWEEN 1 AND 50 OR NEW.age NOT BETWEEN 18 AND 120
  OR NEW.display_name NOT LIKE '🤖 TEST%'
  OR NEW.bio NOT LIKE '🤖 TEST%' OR NEW.city<>'Test-Stadt'
  OR NEW.initials NOT GLOB 'T[0-9]*' OR length(NEW.initials)>3
  OR NEW.gender NOT IN ('weiblich','männlich','divers')
  OR NEW.distance_km NOT BETWEEN 0 AND 100
BEGIN SELECT RAISE(ABORT,'dating_test_invalid135'); END;

-- Snapshot 137 (KI7, 9161-9170): Login/Dating/Bots/Wallet
-- idempotent haerten. Keine Nutzer/Bots anlegen, kein Seed,
-- Wallet-Stand nie senken/auffuellen (nur fehlende 0-Zeile),
-- Dating-Profil nie erzeugen (nur leere Profil-Zeile, created
-- bleibt NULL), keine echten Konten loeschen. Idempotent 2x.
-- Voraussetzung: Kernspalten users/sessions/email_*/profiles/
-- swipes/matches/dating_preferences/wallets/wallet_tx (Code
-- heilt sie). NICHT live ausfuehren (nur Datei, Integrator).
CREATE TABLE IF NOT EXISTS sessions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS email_tokens(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  purpose TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS email_verification_tokens(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS profiles(
  user_id INTEGER PRIMARY KEY,dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  account_visibility TEXT NOT NULL DEFAULT 'public',
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  coarse_lat REAL,coarse_lon REAL,location_updated_at TEXT,
  dating_profile_created_at TEXT,dating_bio TEXT,dating_photos TEXT,
  looking_for TEXT,interests TEXT,gender TEXT);
CREATE TABLE IF NOT EXISTS swipes(
  from_user_id INTEGER NOT NULL,to_user_id INTEGER NOT NULL,
  liked INTEGER NOT NULL,super_like INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(from_user_id,to_user_id));
CREATE TABLE IF NOT EXISTS matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unmatched_at TEXT,unmatched_by INTEGER,
  UNIQUE(user_a_id,user_b_id));
CREATE TABLE IF NOT EXISTS dating_preferences(
  user_id INTEGER PRIMARY KEY,
  looking_for_gender TEXT NOT NULL DEFAULT 'all',
  age_min INTEGER NOT NULL DEFAULT 18,age_max INTEGER NOT NULL DEFAULT 120,
  max_distance_km INTEGER NOT NULL DEFAULT 50,
  goal TEXT,interests TEXT,smoking TEXT,alcohol TEXT,children TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallets(
  user_id INTEGER PRIMARY KEY,coins INTEGER NOT NULL DEFAULT 0,
  diamonds REAL NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,
  diamonds_after INTEGER,idempotency_key TEXT,
  meta TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')));

-- 9161 Login-Sessions: Orphan/Junk-Ablauf/junk Hash raus
-- (nie gueltig nutzbar), Hash-Dublette: neueste Zeile bleibt
-- (gleicher Hash = gleiches Token, kein zweites Konto gewinnt).
DELETE FROM sessions
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=sessions.user_id)
    OR datetime(expires_at) IS NULL
    OR length(trim(COALESCE(token_hash,''))) NOT BETWEEN 32 AND 128
    OR token_hash<>trim(token_hash)
    OR token_hash GLOB '*[^0-9a-fA-F]*';
DELETE FROM sessions WHERE EXISTS(
  SELECT 1 FROM sessions o WHERE o.token_hash=sessions.token_hash
    AND o.rowid>sessions.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_sessions_token_unique137
  ON sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_user_expires137
  ON sessions(user_id,expires_at);
CREATE TRIGGER IF NOT EXISTS trg_sessions_guard137_ins
BEFORE INSERT ON sessions
WHEN NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR datetime(NEW.expires_at) IS NULL
  OR length(trim(COALESCE(NEW.token_hash,''))) NOT BETWEEN 32 AND 128
  OR NEW.token_hash<>trim(NEW.token_hash)
  OR NEW.token_hash GLOB '*[^0-9a-fA-F]*'
BEGIN SELECT RAISE(ABORT,'session_invalid137'); END;
CREATE TRIGGER IF NOT EXISTS trg_sessions_guard137_upd
BEFORE UPDATE ON sessions
WHEN (NEW.user_id<>OLD.user_id
      AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id))
  OR (NEW.token_hash<>OLD.token_hash AND (
      length(trim(COALESCE(NEW.token_hash,''))) NOT BETWEEN 32 AND 128
      OR NEW.token_hash<>trim(NEW.token_hash)
      OR NEW.token_hash GLOB '*[^0-9a-fA-F]*'))
  OR (NEW.expires_at<>OLD.expires_at
      AND datetime(NEW.expires_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'session_invalid137'); END;

-- 9162 Mail-Token (Bestaetigung/Reset): Orphan/Junk raus,
-- Hash-Dublette: erste Zeile bleibt (Token gehoert dem
-- zuerst ausgestellten Konto, nie dem zweiten). Zweck nur
-- verify/password_reset (Alt-Junk war nie einloesbar).
DELETE FROM email_tokens
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=email_tokens.user_id)
    OR purpose NOT IN ('verify','password_reset')
    OR datetime(expires_at) IS NULL
    OR length(trim(COALESCE(token_hash,''))) NOT BETWEEN 32 AND 128
    OR token_hash<>trim(token_hash)
    OR token_hash GLOB '*[^0-9a-fA-F]*';
DELETE FROM email_tokens WHERE EXISTS(
  SELECT 1 FROM email_tokens o WHERE o.token_hash=email_tokens.token_hash
    AND o.rowid<email_tokens.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_email_tokens_hash_unique137
  ON email_tokens(token_hash);
CREATE INDEX IF NOT EXISTS idx_email_tokens_user_purpose137
  ON email_tokens(user_id,purpose,used_at,expires_at);
DELETE FROM email_verification_tokens
 WHERE NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=email_verification_tokens.user_id)
    OR datetime(expires_at) IS NULL
    OR length(trim(COALESCE(token_hash,''))) NOT BETWEEN 32 AND 128
    OR token_hash<>trim(token_hash)
    OR token_hash GLOB '*[^0-9a-fA-F]*';
DELETE FROM email_verification_tokens WHERE EXISTS(
  SELECT 1 FROM email_verification_tokens o
   WHERE o.token_hash=email_verification_tokens.token_hash
     AND o.rowid<email_verification_tokens.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_email_verif_hash_unique137
  ON email_verification_tokens(token_hash);
CREATE INDEX IF NOT EXISTS idx_email_verif_user137
  ON email_verification_tokens(user_id,used_at,expires_at);
CREATE TRIGGER IF NOT EXISTS trg_email_tokens_guard137_ins
BEFORE INSERT ON email_tokens
WHEN NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR NEW.purpose NOT IN ('verify','password_reset')
  OR datetime(NEW.expires_at) IS NULL
  OR length(trim(COALESCE(NEW.token_hash,''))) NOT BETWEEN 32 AND 128
  OR NEW.token_hash<>trim(NEW.token_hash)
  OR NEW.token_hash GLOB '*[^0-9a-fA-F]*'
BEGIN SELECT RAISE(ABORT,'email_token_invalid137'); END;
CREATE TRIGGER IF NOT EXISTS trg_email_verif_guard137_ins
BEFORE INSERT ON email_verification_tokens
WHEN NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR datetime(NEW.expires_at) IS NULL
  OR length(trim(COALESCE(NEW.token_hash,''))) NOT BETWEEN 32 AND 128
  OR NEW.token_hash<>trim(NEW.token_hash)
  OR NEW.token_hash GLOB '*[^0-9a-fA-F]*'
BEGIN SELECT RAISE(ABORT,'email_token_invalid137'); END;

-- 9163 Login-Identitaet: leere Mail = NULL (mehrere '' waren
-- keine Identitaet). Neue Schreibzugriffe duerfen keine
-- Gross-/Klein-/Leerraum-Variante eines bestehenden Namens
-- oder einer bestehenden Mail erzeugen (Login per Name/Mail
-- bliebe sonst mehrdeutig). Bestand wird NICHT geloescht/
-- umbenannt: Alt-Dubletten muss der Integrator klaeren,
-- darum hier bewusst KEIN Unique-Index auf lower(username)/
-- lower(email) (wuerde die Migration auf Alt-DB abbrechen).
UPDATE users SET email=NULL WHERE email IS NOT NULL AND trim(email)='';
CREATE TRIGGER IF NOT EXISTS trg_users_login_unique137_ins
BEFORE INSERT ON users
WHEN EXISTS(SELECT 1 FROM users u
       WHERE lower(trim(u.username))=lower(trim(NEW.username)))
  OR (NEW.email IS NOT NULL AND trim(NEW.email)<>''
      AND EXISTS(SELECT 1 FROM users u WHERE u.email IS NOT NULL
        AND lower(trim(u.email))=lower(trim(NEW.email))))
BEGIN SELECT RAISE(ABORT,'login_identity_taken137'); END;
CREATE TRIGGER IF NOT EXISTS trg_users_login_unique137_upd
BEFORE UPDATE ON users
WHEN (lower(trim(NEW.username))<>lower(trim(OLD.username))
      AND EXISTS(SELECT 1 FROM users u WHERE u.id<>OLD.id
        AND lower(trim(u.username))=lower(trim(NEW.username))))
  OR (NEW.email IS NOT NULL AND trim(NEW.email)<>''
      AND lower(trim(NEW.email))<>
          lower(trim(COALESCE(OLD.email,'')))
      AND EXISTS(SELECT 1 FROM users u WHERE u.id<>OLD.id
        AND u.email IS NOT NULL
        AND lower(trim(u.email))=lower(trim(NEW.email))))
BEGIN SELECT RAISE(ABORT,'login_identity_taken137'); END;

-- 9164 Dating-Profil: Orphan raus, Dublette je Konto auf
-- eine Zeile (erstelltes Profil gewinnt, sonst neueste).
-- Bots: Dating-Felder komplett leer (133 liess created/bio/
-- photos beim Guard zu, nur Cleanup raeumte sie).
DELETE FROM profiles
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=profiles.user_id);
DELETE FROM profiles WHERE EXISTS(
  SELECT 1 FROM profiles o WHERE o.user_id=profiles.user_id
    AND ((o.dating_profile_created_at IS NOT NULL
          AND profiles.dating_profile_created_at IS NULL)
      OR ((o.dating_profile_created_at IS NULL)=
          (profiles.dating_profile_created_at IS NULL)
          AND o.rowid>profiles.rowid)));
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_user_unique137
  ON profiles(user_id);
UPDATE profiles SET dating_visible=0,dating_profile_created_at=NULL,
  dating_bio=NULL,dating_photos=NULL,show_city=0,show_distance=0,
  coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL
 WHERE user_id IN (SELECT id FROM users WHERE is_test_bot=1)
   AND (dating_visible<>0 OR dating_profile_created_at IS NOT NULL
     OR dating_bio IS NOT NULL OR dating_photos IS NOT NULL
     OR show_city<>0 OR show_distance<>0 OR coarse_lat IS NOT NULL
     OR coarse_lon IS NOT NULL OR location_updated_at IS NOT NULL);
DROP TRIGGER IF EXISTS trg_profiles_dating_guard133_ins;
DROP TRIGGER IF EXISTS trg_profiles_dating_guard133_upd;
CREATE TRIGGER IF NOT EXISTS trg_profiles_dating_guard137_ins
BEFORE INSERT ON profiles
WHEN NEW.dating_visible NOT IN (0,1) OR NEW.dating_suspended NOT IN (0,1)
  OR NEW.show_city NOT IN (0,1) OR NEW.show_distance NOT IN (0,1)
  OR (NEW.coarse_lat IS NULL)<>(NEW.coarse_lon IS NULL)
  OR (NEW.coarse_lat IS NOT NULL AND (
    typeof(NEW.coarse_lat) NOT IN ('integer','real')
    OR typeof(NEW.coarse_lon) NOT IN ('integer','real')
    OR NEW.coarse_lat NOT BETWEEN -90 AND 90
    OR NEW.coarse_lon NOT BETWEEN -180 AND 180
    OR abs(NEW.coarse_lat*20-round(NEW.coarse_lat*20))>=0.001
    OR abs(NEW.coarse_lon*20-round(NEW.coarse_lon*20))>=0.001))
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
       AND u.is_test_bot=1
       AND (NEW.dating_visible<>0
         OR NEW.dating_profile_created_at IS NOT NULL
         OR NEW.dating_bio IS NOT NULL OR NEW.dating_photos IS NOT NULL
         OR NEW.coarse_lat IS NOT NULL
         OR NEW.show_city<>0 OR NEW.show_distance<>0))
BEGIN SELECT RAISE(ABORT,'dating_location_invalid137'); END;
CREATE TRIGGER IF NOT EXISTS trg_profiles_dating_guard137_upd
BEFORE UPDATE ON profiles
WHEN NEW.dating_visible NOT IN (0,1) OR NEW.dating_suspended NOT IN (0,1)
  OR NEW.show_city NOT IN (0,1) OR NEW.show_distance NOT IN (0,1)
  OR (NEW.coarse_lat IS NULL)<>(NEW.coarse_lon IS NULL)
  OR (NEW.coarse_lat IS NOT NULL AND (
    typeof(NEW.coarse_lat) NOT IN ('integer','real')
    OR typeof(NEW.coarse_lon) NOT IN ('integer','real')
    OR NEW.coarse_lat NOT BETWEEN -90 AND 90
    OR NEW.coarse_lon NOT BETWEEN -180 AND 180
    OR abs(NEW.coarse_lat*20-round(NEW.coarse_lat*20))>=0.001
    OR abs(NEW.coarse_lon*20-round(NEW.coarse_lon*20))>=0.001))
  OR EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id
       AND u.is_test_bot=1
       AND (NEW.dating_visible<>0
         OR NEW.dating_profile_created_at IS NOT NULL
         OR NEW.dating_bio IS NOT NULL OR NEW.dating_photos IS NOT NULL
         OR NEW.coarse_lat IS NOT NULL
         OR NEW.show_city<>0 OR NEW.show_distance<>0))
BEGIN SELECT RAISE(ABORT,'dating_location_invalid137'); END;
-- Leere Profil-Zeile fuer jedes Konto (kein Dating-Profil:
-- dating_visible=0, created/bio/photos/Standort NULL).
INSERT OR IGNORE INTO profiles(user_id) SELECT id FROM users;

-- 9165 Swipes: Orphan/Selbst/Bot raus (133), Paar-Dublette
-- auf neueste Entscheidung, Unique je Paar. Guard 137
-- verlangt zusaetzlich beide Konten existent.
DELETE FROM swipes WHERE from_user_id=to_user_id
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=swipes.from_user_id)
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=swipes.to_user_id)
  OR from_user_id IN (SELECT id FROM users WHERE is_test_bot=1)
  OR to_user_id IN (SELECT id FROM users WHERE is_test_bot=1);
DELETE FROM swipes WHERE EXISTS(
  SELECT 1 FROM swipes o WHERE o.from_user_id=swipes.from_user_id
    AND o.to_user_id=swipes.to_user_id AND o.rowid>swipes.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_swipes_pair_unique137
  ON swipes(from_user_id,to_user_id);
DROP TRIGGER IF EXISTS trg_swipes_guard133_ins;
DROP TRIGGER IF EXISTS trg_swipes_guard133_upd;
CREATE TRIGGER IF NOT EXISTS trg_swipes_guard137_ins
BEFORE INSERT ON swipes
WHEN NEW.from_user_id=NEW.to_user_id OR NEW.liked NOT IN (0,1)
  OR NEW.super_like NOT IN (0,1) OR (NEW.super_like=1 AND NEW.liked<>1)
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.from_user_id)
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.to_user_id)
  OR EXISTS(SELECT 1 FROM users u WHERE u.is_test_bot=1
       AND u.id IN (NEW.from_user_id,NEW.to_user_id))
BEGIN SELECT RAISE(ABORT,'swipe_invalid137'); END;
CREATE TRIGGER IF NOT EXISTS trg_swipes_guard137_upd
BEFORE UPDATE ON swipes
WHEN NEW.from_user_id=NEW.to_user_id OR NEW.liked NOT IN (0,1)
  OR NEW.super_like NOT IN (0,1) OR (NEW.super_like=1 AND NEW.liked<>1)
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.from_user_id)
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.to_user_id)
  OR EXISTS(SELECT 1 FROM users u WHERE u.is_test_bot=1
       AND u.id IN (NEW.from_user_id,NEW.to_user_id))
BEGIN SELECT RAISE(ABORT,'swipe_invalid137'); END;

-- 9166 Matches/Filter: aktive Paar-Dublette beenden statt
-- loeschen (Chat-Nachrichten haengen an der Match-ID),
-- aeltestes aktives Match bleibt. Unique nur aktiv, damit
-- Rematch nach Unmatch dieselbe Zeile reaktivieren kann.
DELETE FROM dating_preferences
 WHERE NOT EXISTS(SELECT 1 FROM users u
   WHERE u.id=dating_preferences.user_id)
    OR user_id IN (SELECT id FROM users WHERE is_test_bot=1);
DELETE FROM dating_preferences WHERE EXISTS(
  SELECT 1 FROM dating_preferences o
   WHERE o.user_id=dating_preferences.user_id
     AND o.rowid>dating_preferences.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_prefs_user_unique137
  ON dating_preferences(user_id);
UPDATE matches SET unmatched_at=datetime('now'),unmatched_by=NULL
 WHERE unmatched_at IS NULL AND EXISTS(
   SELECT 1 FROM matches o WHERE o.user_a_id=matches.user_a_id
     AND o.user_b_id=matches.user_b_id AND o.unmatched_at IS NULL
     AND o.id<matches.id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_matches_active_pair_unique137
  ON matches(user_a_id,user_b_id) WHERE unmatched_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_matches_active_b137
  ON matches(user_b_id,user_a_id) WHERE unmatched_at IS NULL;

-- 9167 Bots exakt: neue/gewechselte Bot-Identitaet nur
-- TestBot1..50 + testbotN@flivanto-test.invalid (Nummer
-- gleich, keine fuehrende Null). Bestand wird nicht
-- geloescht/umbenannt; Nicht-Identitaets-Updates (z. B.
-- Anzeigename) bleiben auch bei Alt-Bots moeglich.
CREATE TRIGGER IF NOT EXISTS trg_users_bot_exact137_ins
BEFORE INSERT ON users
WHEN NEW.is_test_bot=1 AND NOT (
  lower(trim(NEW.username)) GLOB 'testbot[0-9]*'
  AND substr(lower(trim(NEW.username)),8) NOT GLOB '*[^0-9]*'
  AND CAST(substr(lower(trim(NEW.username)),8) AS INTEGER)
      BETWEEN 1 AND 50
  AND lower(trim(NEW.username))=
      'testbot' || CAST(substr(lower(trim(NEW.username)),8)
        AS INTEGER)
  AND lower(trim(COALESCE(NEW.email,'')))=
      lower(trim(NEW.username)) || '@flivanto-test.invalid')
BEGIN SELECT RAISE(ABORT,'test_bot_identity_invalid137'); END;
CREATE TRIGGER IF NOT EXISTS trg_users_bot_exact137_upd
BEFORE UPDATE ON users
WHEN NEW.is_test_bot=1
  AND (COALESCE(OLD.is_test_bot,0)<>1
    OR lower(trim(NEW.username))<>lower(trim(OLD.username))
    OR lower(trim(COALESCE(NEW.email,'')))<>
       lower(trim(COALESCE(OLD.email,''))))
  AND NOT (
  lower(trim(NEW.username)) GLOB 'testbot[0-9]*'
  AND substr(lower(trim(NEW.username)),8) NOT GLOB '*[^0-9]*'
  AND CAST(substr(lower(trim(NEW.username)),8) AS INTEGER)
      BETWEEN 1 AND 50
  AND lower(trim(NEW.username))=
      'testbot' || CAST(substr(lower(trim(NEW.username)),8)
        AS INTEGER)
  AND lower(trim(COALESCE(NEW.email,'')))=
      lower(trim(NEW.username)) || '@flivanto-test.invalid')
BEGIN SELECT RAISE(ABORT,'test_bot_identity_invalid137'); END;

-- 9168 Wallet: leere/Leerraum-Idempotenz-Keys = NULL (waren
-- als ''-Dublette ein falscher Konflikt), Keys getrimmt
-- kanonisch, Tx-Dublette je Konto+Key auf erste Zeile,
-- fehlende Wallet-Zeile als 0 anlegen (kein Refill, Stand
-- bestehender Zeilen unveraendert, alles bis 0 bleibt).
UPDATE wallet_transactions SET idempotency_key=NULL
 WHERE idempotency_key IS NOT NULL AND trim(idempotency_key)='';
DELETE FROM wallet_transactions
 WHERE idempotency_key IS NOT NULL
   AND idempotency_key<>trim(idempotency_key)
   AND EXISTS(SELECT 1 FROM wallet_transactions o
     WHERE o.user_id=wallet_transactions.user_id
       AND o.idempotency_key=trim(wallet_transactions.idempotency_key)
       AND o.rowid<>wallet_transactions.rowid);
UPDATE wallet_transactions SET idempotency_key=trim(idempotency_key)
 WHERE idempotency_key IS NOT NULL
   AND idempotency_key<>trim(idempotency_key)
   AND NOT EXISTS(SELECT 1 FROM wallet_transactions o
     WHERE o.user_id=wallet_transactions.user_id
       AND o.idempotency_key=trim(wallet_transactions.idempotency_key)
       AND o.rowid<>wallet_transactions.rowid);
DELETE FROM wallet_transactions WHERE idempotency_key IS NOT NULL
  AND EXISTS(SELECT 1 FROM wallet_transactions o
    WHERE o.user_id=wallet_transactions.user_id
      AND o.idempotency_key=wallet_transactions.idempotency_key
      AND o.rowid<wallet_transactions.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem137
  ON wallet_transactions(user_id,idempotency_key)
  WHERE idempotency_key IS NOT NULL;
CREATE TRIGGER IF NOT EXISTS trg_wallet_tx_key137_ins
BEFORE INSERT ON wallet_transactions
WHEN NEW.idempotency_key IS NOT NULL
  AND (trim(NEW.idempotency_key)=''
    OR NEW.idempotency_key<>trim(NEW.idempotency_key)
    OR length(NEW.idempotency_key)>100)
BEGIN SELECT RAISE(ABORT,'wallet_tx_key_invalid137'); END;
INSERT OR IGNORE INTO wallets(user_id,coins,diamonds)
  SELECT id,0,0 FROM users;

-- 9169 Indizes Login/Dating/Wallet (nur fehlende).
CREATE INDEX IF NOT EXISTS idx_users_login_name137
  ON users(lower(trim(username)),id);
CREATE INDEX IF NOT EXISTS idx_users_login_email137
  ON users(lower(trim(email)),id) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_profiles_dating_discover137
  ON profiles(dating_visible,dating_suspended,
    dating_profile_created_at,user_id);
CREATE INDEX IF NOT EXISTS idx_swipes_likes137
  ON swipes(to_user_id,liked,super_like DESC,from_user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_id137
  ON wallet_transactions(user_id,id DESC);

-- 9170: keine weiteren Schreibzugriffe. Pruef-Queries und
-- offene Integrator-Punkte stehen in AUDIT137-KI7.md.
-- Snapshot 138 (KI1, 9201-9210), Zielversion 2027.01.02-134:
-- Login/DB/Registrierung idempotent haerten. Nur Datei,
-- NICHT live ausfuehren (Integrator). Keine Nutzer/Bots
-- anlegen, kein Seed, Wallet-Stand nie senken/auffuellen
-- (nur fehlende 0-Zeile + Max-Dedupe), keine echten Konten
-- loeschen, Dating-Profil nie erzeugen. Nur "Ich bin kein
-- Roboter" (App-Checkbox, keine Captcha-Spalte/-Tabelle),
-- Alter 18-120 prueft der Server nach Europe/Berlin (kein
-- UTC-CHECK hier, der 18./120. Geburtstag wuerde sonst
-- stundenweise falsch abgelehnt). Idempotent: 2x ausfuehrbar
-- auf leerer DB, frischem schema.sql und nach Snapshot 137.
-- Voraussetzung bei Alt-DB: Kernspalten users/sessions/
-- email_tokens/rate_limits/profiles/wallets (Code-Auto-Heal
-- legt sie an; SQLite kennt kein ADD COLUMN IF NOT EXISTS).
-- View statt Kern-Tabelle heilt der Code zur Laufzeit
-- (DROP VIEW), SQL kann hier nicht verzweigen.

-- 9201/9202 Kern-Tabellen auf leerer DB anlegen (137-Migration
-- scheiterte leer an fehlendem users). IF NOT EXISTS =
-- Bestand unveraendert.
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL DEFAULT '',
  email TEXT UNIQUE,password_hash TEXT,birthdate TEXT,city TEXT,
  email_verified_at TEXT,role TEXT NOT NULL DEFAULT 'user',
  is_admin INTEGER NOT NULL DEFAULT 0,
  is_main_admin INTEGER NOT NULL DEFAULT 0,
  admin_mode INTEGER NOT NULL DEFAULT 1,
  is_banned INTEGER NOT NULL DEFAULT 0,
  deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,
  ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT,
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  is_test_bot INTEGER NOT NULL DEFAULT 0,
  created_at TEXT,updated_at TEXT);
CREATE TABLE IF NOT EXISTS sessions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS email_tokens(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  purpose TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS rate_limits(
  bucket TEXT NOT NULL,window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(bucket,window_start));
CREATE TABLE IF NOT EXISTS profiles(
  user_id INTEGER PRIMARY KEY,
  account_visibility TEXT NOT NULL DEFAULT 'public',
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  coarse_lat REAL,coarse_lon REAL,location_updated_at TEXT,
  dating_profile_created_at TEXT,dating_bio TEXT,dating_photos TEXT,
  looking_for TEXT,interests TEXT,gender TEXT,
  is_visible INTEGER NOT NULL DEFAULT 0,last_active_at TEXT);
CREATE TABLE IF NOT EXISTS wallets(
  user_id INTEGER PRIMARY KEY,coins INTEGER NOT NULL DEFAULT 0,
  diamonds REAL NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- 9203 Junk-Index (nicht unique/falsche Spalten) mit Heilungs-
-- Namen taeuschte Heilung vor: Indizes hier immer droppen und
-- nach Dedupe korrekt neu anlegen (idempotent, nur Index).
DROP INDEX IF EXISTS idx_rate_limits_bucket_window;
DROP INDEX IF EXISTS idx_profiles_user_unique;
DROP INDEX IF EXISTS idx_wallets_user_unique;
DROP INDEX IF EXISTS idx_sessions_token_unique138;
DROP INDEX IF EXISTS idx_email_tokens_hash_unique138;

-- 9204/9207 Alt-user id NULL (id-Spalte per ALTER geheilt,
-- Zeile blieb NULL, Login-Session scheiterte): echte id
-- vergeben, nie bestehende id aendern. rowid-basiert, jede
-- neue id liegt ueber dem bisherigen Maximum.
UPDATE users SET id=(SELECT COALESCE(MAX(id),0) FROM users)+rowid
 WHERE id IS NULL;

-- 9205 Login-Identitaet: leere Mail = NULL (mehrere '' waren
-- keine Identitaet, Unique-Index wuerde sonst kollidieren).
-- Bestand wird nicht geloescht/umbenannt, darum kein Unique
-- auf lower(username)/lower(email) (Alt-Dubletten klaert der
-- Integrator, Login waehlt Haupt-Admin > bestaetigt > alt).
UPDATE users SET email=NULL
 WHERE email IS NOT NULL AND trim(email)='';

-- 9206 Sessions: Orphan/Junk raus (nie gueltig nutzbar),
-- Hash-Dublette: neueste Zeile bleibt (137-Regel).
DELETE FROM sessions
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=sessions.user_id)
    OR datetime(expires_at) IS NULL
    OR length(trim(COALESCE(token_hash,''))) NOT BETWEEN 32 AND 128
    OR token_hash<>trim(token_hash)
    OR token_hash GLOB '*[^0-9a-fA-F]*';
DELETE FROM sessions WHERE EXISTS(
  SELECT 1 FROM sessions o WHERE o.token_hash=sessions.token_hash
    AND o.rowid>sessions.rowid);
CREATE UNIQUE INDEX idx_sessions_token_unique138
  ON sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_user_expires138
  ON sessions(user_id,expires_at);

-- 9207 Mail-Token: Orphan/Junk raus, Hash+Zweck-Dublette:
-- aelteste Zeile bleibt (Token gehoert dem zuerst
-- ausgestellten Konto).
DELETE FROM email_tokens
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=email_tokens.user_id)
    OR purpose NOT IN ('verify','password_reset')
    OR datetime(expires_at) IS NULL
    OR length(trim(COALESCE(token_hash,''))) NOT BETWEEN 32 AND 128
    OR token_hash<>trim(token_hash)
    OR token_hash GLOB '*[^0-9a-fA-F]*';
DELETE FROM email_tokens WHERE EXISTS(
  SELECT 1 FROM email_tokens o WHERE o.token_hash=email_tokens.token_hash
    AND o.purpose=email_tokens.purpose AND o.rowid<email_tokens.rowid);
CREATE UNIQUE INDEX idx_email_tokens_hash_unique138
  ON email_tokens(token_hash,purpose);
CREATE INDEX IF NOT EXISTS idx_email_tokens_user_purpose138
  ON email_tokens(user_id,purpose,used_at,expires_at);

-- 9208 Rate-Limits: Junk-Zeilen raus, Dublette je
-- Bucket+Fenster auf hoechsten Count (Limit nie senken),
-- dann Unique fuer ON CONFLICT(bucket,window_start).
DELETE FROM rate_limits
 WHERE bucket IS NULL OR trim(bucket)='' OR window_start IS NULL;
DELETE FROM rate_limits WHERE EXISTS(
  SELECT 1 FROM rate_limits o
   WHERE o.bucket=rate_limits.bucket
     AND o.window_start=rate_limits.window_start
     AND (COALESCE(o.count,0)>COALESCE(rate_limits.count,0)
       OR (COALESCE(o.count,0)=COALESCE(rate_limits.count,0)
           AND o.rowid>rate_limits.rowid)));
CREATE UNIQUE INDEX idx_rate_limits_bucket_window
  ON rate_limits(bucket,window_start);

-- 9209 Profiles/Wallets: Orphan raus, Dublette je Konto auf
-- eine Zeile (Wallet-Keeper erst auf Max je Waehrung heben,
-- Stand sinkt nie, alles bis 0 bleibt, kein Refill).
DELETE FROM profiles
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=profiles.user_id);
DELETE FROM profiles WHERE EXISTS(
  SELECT 1 FROM profiles o WHERE o.user_id=profiles.user_id
    AND o.rowid<profiles.rowid);
CREATE UNIQUE INDEX idx_profiles_user_unique ON profiles(user_id);
DELETE FROM wallets
 WHERE NOT EXISTS(SELECT 1 FROM users u WHERE u.id=wallets.user_id);
UPDATE wallets SET
  coins=COALESCE((SELECT MAX(o.coins) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.coins) IN ('integer','real')),coins),
  diamonds=COALESCE((SELECT MAX(o.diamonds) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.diamonds) IN ('integer','real')),diamonds)
 WHERE user_id IS NOT NULL AND rowid=(SELECT MIN(o2.rowid)
   FROM wallets o2 WHERE o2.user_id=wallets.user_id);
DELETE FROM wallets WHERE user_id IS NOT NULL AND EXISTS(
  SELECT 1 FROM wallets o WHERE o.user_id=wallets.user_id
    AND o.rowid<wallets.rowid);
CREATE UNIQUE INDEX idx_wallets_user_unique ON wallets(user_id);
INSERT OR IGNORE INTO wallets(user_id,coins,diamonds)
  SELECT id,0,0 FROM users;

-- 9210 Geburtsdatum-Format-Guard (nur geaenderte Werte,
-- Altbestand bleibt lesbar) + Login-Indizes. Alter 18-120
-- bleibt Server-Regel (Berlin), kein UTC-CHECK.
DROP TRIGGER IF EXISTS trg_users_birthdate_format138_ins;
DROP TRIGGER IF EXISTS trg_users_birthdate_format138_upd;
CREATE TRIGGER trg_users_birthdate_format138_ins
BEFORE INSERT ON users
WHEN NEW.birthdate IS NOT NULL AND NOT (
  length(NEW.birthdate)=10
  AND NEW.birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
  AND date(NEW.birthdate) IS NOT NULL
  AND date(NEW.birthdate)=NEW.birthdate)
BEGIN SELECT RAISE(ABORT,'birthdate_format_invalid138'); END;
CREATE TRIGGER trg_users_birthdate_format138_upd
BEFORE UPDATE ON users
WHEN COALESCE(NEW.birthdate,'')<>COALESCE(OLD.birthdate,'')
  AND NEW.birthdate IS NOT NULL AND NOT (
  length(NEW.birthdate)=10
  AND NEW.birthdate GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
  AND date(NEW.birthdate) IS NOT NULL
  AND date(NEW.birthdate)=NEW.birthdate)
BEGIN SELECT RAISE(ABORT,'birthdate_format_invalid138'); END;
CREATE INDEX IF NOT EXISTS idx_users_login_name138
  ON users(lower(trim(username)),id);
CREATE INDEX IF NOT EXISTS idx_users_login_email138
  ON users(lower(trim(email)),id) WHERE email IS NOT NULL;

-- 9391-9400 Snapshot139/KI10 (nur schema.sql geprueft):
-- Genau 8 Spiele auch in der DB: game_rooms/live_games
-- duerfen nur die 8 aktiven Typen neu anlegen/aendern
-- (ludo, vier-gewinnt, tic-tac-toe, kniffel, mau-mau,
-- domino, memory, quiz; 'tictactoe' ist der gespeicherte
-- Engine-Alias fuer tic-tac-toe, kein 9. Spiel). Poker/
-- Slots/Roulette o. Ae. scheitern hart statt still einen
-- Raum zu bekommen. Alt-Zeilen bleiben lesbar: der
-- UPDATE-Guard greift nur bei geaendertem Typ, andere
-- Updates (Status/Titel) an Alt-Raeumen bleiben moeglich.
-- Geloeschtes bleibt 410 (Router/Firewall, nicht DB):
-- dieses Schema legt KEINE youtube-/captcha-/turnstile-/
-- social-login-Route an und keine neue Tabelle dafuer;
-- Alt-Tabellen (videos/social_*/feed_feedback/studio_*)
-- bleiben nur Altbestand und werden hier nicht geloescht
-- (Datenverlust) und nicht wieder aktiviert. Nur
-- "Ich bin kein Roboter": keine Captcha-/Turnstile-
-- Spalte/Tabelle noetig oder erlaubt. Download/Domain/
-- Spam ist ehrlicher Web-Text (APK/Home-Bildschirm/
-- keine eigene Domain/Mail im Spam), keine DB-Einstellung.
DROP TRIGGER IF EXISTS trg_game_rooms_type8_139_ins;
DROP TRIGGER IF EXISTS trg_game_rooms_type8_139_upd;
DROP TRIGGER IF EXISTS trg_live_games_type8_139_ins;
DROP TRIGGER IF EXISTS trg_live_games_type8_139_upd;
CREATE TRIGGER trg_game_rooms_type8_139_ins
BEFORE INSERT ON game_rooms
WHEN NEW.game_type NOT IN ('ludo','vier-gewinnt',
  'tic-tac-toe','tictactoe','kniffel','mau-mau','domino',
  'memory','quiz')
BEGIN SELECT RAISE(ABORT,'game_type_not_in_8_139'); END;
CREATE TRIGGER trg_game_rooms_type8_139_upd
BEFORE UPDATE ON game_rooms
WHEN COALESCE(NEW.game_type,'')<>COALESCE(OLD.game_type,'')
  AND NEW.game_type NOT IN ('ludo','vier-gewinnt',
  'tic-tac-toe','tictactoe','kniffel','mau-mau','domino',
  'memory','quiz')
BEGIN SELECT RAISE(ABORT,'game_type_not_in_8_139'); END;
CREATE TRIGGER trg_live_games_type8_139_ins
BEFORE INSERT ON live_games
WHEN NEW.type NOT IN ('ludo','vier-gewinnt',
  'tic-tac-toe','tictactoe','kniffel','mau-mau','domino',
  'memory','quiz')
BEGIN SELECT RAISE(ABORT,'game_type_not_in_8_139'); END;
CREATE TRIGGER trg_live_games_type8_139_upd
BEFORE UPDATE ON live_games
WHEN COALESCE(NEW.type,'')<>COALESCE(OLD.type,'')
  AND NEW.type NOT IN ('ludo','vier-gewinnt',
  'tic-tac-toe','tictactoe','kniffel','mau-mau','domino',
  'memory','quiz')
BEGIN SELECT RAISE(ABORT,'game_type_not_in_8_139'); END;

-- ===== Snapshot 141 (KI7, 9561-9570) =====
-- Snapshot 141 (KI7, 9561-9570): Login/DB-Auto-Heal,
-- Dating/Matches, Bots, Support/Fehlerdatei. Idempotent
-- (2x OK). Keine Nutzer/Bots/Profile anlegen, kein Seed,
-- keine Passwoerter, Wallet-Stand nie senken (Dedupe hebt
-- Keeper auf Max je Waehrung, alles bis 0, kein Refill).
-- NICHT live ausfuehren (Integrator: Migrationen bis 140
-- zuerst, dann diese, dann Deploy; Block ans Ende von
-- schema.sql). Code heilt dieselben Tabellen zur Laufzeit
-- (141 Wallet-Force-Reheal, 140 Support/Dating/Test).

-- 9562 Wallet: Tabellen + Unique-Indizes (Drop/Alt-DB).
CREATE TABLE IF NOT EXISTS wallets(
  user_id INTEGER PRIMARY KEY,
  coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),
  diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS wallet_transactions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta REAL NOT NULL DEFAULT 0,
  coins_after INTEGER,diamonds_after REAL,
  idempotency_key TEXT,meta TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
UPDATE wallets SET
  coins=COALESCE((SELECT MAX(o.coins) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.coins) IN ('integer','real')),coins),
  diamonds=COALESCE((SELECT MAX(o.diamonds) FROM wallets o
    WHERE o.user_id=wallets.user_id
      AND typeof(o.diamonds) IN ('integer','real')),diamonds)
 WHERE user_id IS NOT NULL AND rowid=(SELECT MIN(o2.rowid)
   FROM wallets o2 WHERE o2.user_id=wallets.user_id);
DELETE FROM wallets WHERE user_id IS NOT NULL AND EXISTS(
  SELECT 1 FROM wallets o WHERE o.user_id=wallets.user_id
    AND o.rowid<wallets.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallets_user_unique141
  ON wallets(user_id);
DELETE FROM wallet_transactions
 WHERE idempotency_key IS NOT NULL AND EXISTS(
  SELECT 1 FROM wallet_transactions o
   WHERE o.user_id=wallet_transactions.user_id
     AND o.idempotency_key=wallet_transactions.idempotency_key
     AND o.rowid<wallet_transactions.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem141
  ON wallet_transactions(user_id,idempotency_key)
  WHERE idempotency_key IS NOT NULL;

-- 9565 Support/Fehlerdatei: Tabellen + Indizes.
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL,idempotency_key TEXT NOT NULL,
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE INDEX IF NOT EXISTS idx_support_bug_user141
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status141
  ON support_bug_reports(status,id DESC);

-- 9563 Dating/Matches: Text/Voice/Signal-Tabellen + Indizes.
CREATE TABLE IF NOT EXISTS matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
  UNIQUE(user_a_id,user_b_id));
CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
  body TEXT NOT NULL DEFAULT '',client_msg_id TEXT,
  bubble_design TEXT,read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_messages_match141 ON messages(match_id,id);
CREATE TABLE IF NOT EXISTS dating_voice_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
  mime TEXT NOT NULL DEFAULT 'audio/webm',
  data_base64 TEXT NOT NULL DEFAULT '',
  byte_size INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL DEFAULT 0,
  client_msg_id TEXT,audio_hash TEXT,read_at TEXT,deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_voice_match141
  ON dating_voice_messages(match_id,id);
CREATE TABLE IF NOT EXISTS dating_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
  kind TEXT NOT NULL DEFAULT 'ring',call_id TEXT NOT NULL DEFAULT '',
  payload TEXT,media TEXT NOT NULL DEFAULT 'audio',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_dating_call_match141
  ON dating_call_signals(match_id,id);

-- 9567 50 TEST-Dating (nur Haupt-Admin, eigene Tabellen,
-- nie echtes Dating): Tabellen + Slot-Eindeutigkeit.
CREATE TABLE IF NOT EXISTS dating_test_profiles(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slot INTEGER NOT NULL UNIQUE CHECK(slot BETWEEN 1 AND 50),
  display_name TEXT NOT NULL DEFAULT '🤖 TEST',
  initials TEXT NOT NULL DEFAULT 'T',
  avatar_hue INTEGER NOT NULL DEFAULT 320,
  age INTEGER NOT NULL DEFAULT 30,
  gender TEXT NOT NULL DEFAULT 'divers',
  city TEXT NOT NULL DEFAULT 'Test-Stadt',
  distance_km INTEGER NOT NULL DEFAULT 5,
  bio TEXT NOT NULL DEFAULT '🤖 TEST',
  interests TEXT NOT NULL DEFAULT 'TEST',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_swipes(
  admin_id INTEGER NOT NULL,profile_id INTEGER NOT NULL,
  liked INTEGER NOT NULL DEFAULT 0,
  super_like INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(admin_id,profile_id));
CREATE TABLE IF NOT EXISTS dating_test_matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,admin_id INTEGER NOT NULL,
  profile_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
  UNIQUE(admin_id,profile_id));
CREATE TABLE IF NOT EXISTS dating_test_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL DEFAULT 'test',
  kind TEXT NOT NULL DEFAULT 'text',body TEXT NOT NULL DEFAULT '',
  mime TEXT,data_base64 TEXT,duration_ms INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,read_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL DEFAULT 'test',
  kind TEXT NOT NULL DEFAULT 'ended',call_id TEXT NOT NULL DEFAULT '',
  payload TEXT,media TEXT NOT NULL DEFAULT 'audio',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
DELETE FROM dating_test_profiles
 WHERE slot NOT BETWEEN 1 AND 50
    OR EXISTS(SELECT 1 FROM dating_test_profiles o
       WHERE o.slot=dating_test_profiles.slot
         AND o.rowid<dating_test_profiles.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_test_slot141
  ON dating_test_profiles(slot);
CREATE INDEX IF NOT EXISTS idx_dating_test_match141
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg141
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal141
  ON dating_test_call_signals(match_id,id);

-- 9564/9569 Bots nie echtes Dating: Alt-Dating-Profil/Match
-- eines Bots aufloesen (nur Flag-Konten, echte Nutzer
-- unberuehrt). Voraussetzung users/profiles-Kernspalten
-- (Code heilt sie); profiles nur anlegen, wenn sie fehlt.
CREATE TABLE IF NOT EXISTS profiles(
  user_id INTEGER PRIMARY KEY,
  dating_visible INTEGER NOT NULL DEFAULT 0,
  dating_suspended INTEGER NOT NULL DEFAULT 0,
  dating_profile_created_at TEXT,dating_bio TEXT,dating_photos TEXT,
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  coarse_lat REAL,coarse_lon REAL,location_updated_at TEXT);
UPDATE profiles SET dating_visible=0,dating_profile_created_at=NULL,
  dating_bio=NULL,dating_photos=NULL,show_city=0,show_distance=0,
  coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL
 WHERE user_id IN (SELECT id FROM users WHERE is_test_bot=1);
UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP
 WHERE unmatched_at IS NULL
   AND (user_a_id IN (SELECT id FROM users WHERE is_test_bot=1)
     OR user_b_id IN (SELECT id FROM users WHERE is_test_bot=1));

-- Snapshot 143 KI6 (9751-9760): Fehlerdatei-Kategorie-Index
-- (Admin-Filter), Alt-Titel-Umkat. nur in Migration 143.
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei143
  ON support_bug_reports(category,id DESC);

-- Snapshot 143 KI7 (9761-9770) Zielversion 2027.01.02-139.
-- Idempotent, keine Daten zerstoeren, kein Seed hier (50 Bots
-- + 50 TEST-Dating seedet/loescht nur Haupt-Admin in der App).
-- 9761: Migration 142 war lokal nicht ausfuehrbar (38x
-- verschachteltes replace = 'parser stack overflow') und
-- schwaechte die 133-Caps (Bot/Rollen-Aliase/Zahlenraenge).
-- Jetzt flache rekursive Normalisierung (Soft-Hyphen/Bidi/
-- Zero-Width raus, Vollbreite gefaltet, Rand-Leerzeichen egal,
-- Trenner/Lookalikes bleiben fremd) + volle 133-Cap-Semantik.
-- 9762/9764: Kerntabellen anlegen, falls fehlend (leere DB),
-- Bestand nie anfassen; alte Trigger-Generationen ersetzen.
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL DEFAULT '',email TEXT UNIQUE,
  password_hash TEXT,birthdate TEXT,city TEXT,email_verified_at TEXT,
  role TEXT NOT NULL DEFAULT 'user',is_admin INTEGER NOT NULL DEFAULT 0,
  is_main_admin INTEGER NOT NULL DEFAULT 0,
  admin_mode INTEGER NOT NULL DEFAULT 1,is_banned INTEGER NOT NULL DEFAULT 0,
  deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,
  ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT,
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  is_test_bot INTEGER NOT NULL DEFAULT 0,created_at TEXT,updated_at TEXT);
CREATE TABLE IF NOT EXISTS reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,reporter_id INTEGER,
  reported_id INTEGER,context TEXT,reason TEXT,details TEXT,
  message_id INTEGER,status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,resolved_by INTEGER,target_user_id INTEGER,
  target_type TEXT,target_id TEXT);
CREATE INDEX IF NOT EXISTS idx_reports_status_id143
  ON reports(status,id DESC);
CREATE TABLE IF NOT EXISTS wallet_transactions(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,
  diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,
  diamonds_after INTEGER,idempotency_key TEXT,meta TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id,idempotency_key));
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_id143
  ON wallet_transactions(user_id,id DESC);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE INDEX IF NOT EXISTS idx_support_bug_user143
  ON support_bug_reports(user_id,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_status143
  ON support_bug_reports(status,id DESC);
-- 9766: TEST-Dating-Tabellen (eigene, nie echtes Dating),
-- Slot 1-50 eindeutig; Alt-Dubletten/Ausreisser wie 141
-- aufraeumen, echte Nutzerdaten unberuehrt.
CREATE TABLE IF NOT EXISTS dating_test_profiles(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slot INTEGER NOT NULL UNIQUE CHECK(slot BETWEEN 1 AND 50),
  display_name TEXT NOT NULL DEFAULT '🤖 TEST',
  initials TEXT NOT NULL DEFAULT 'T',
  avatar_hue INTEGER NOT NULL DEFAULT 320,
  age INTEGER NOT NULL DEFAULT 30,
  gender TEXT NOT NULL DEFAULT 'divers',
  city TEXT NOT NULL DEFAULT 'Test-Stadt',
  distance_km INTEGER NOT NULL DEFAULT 5,
  bio TEXT NOT NULL DEFAULT '🤖 TEST',
  interests TEXT NOT NULL DEFAULT 'TEST',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_swipes(
  admin_id INTEGER NOT NULL,profile_id INTEGER NOT NULL,
  liked INTEGER NOT NULL DEFAULT 0,
  super_like INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
  PRIMARY KEY(admin_id,profile_id));
CREATE TABLE IF NOT EXISTS dating_test_matches(
  id INTEGER PRIMARY KEY AUTOINCREMENT,admin_id INTEGER NOT NULL,
  profile_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
  UNIQUE(admin_id,profile_id));
CREATE TABLE IF NOT EXISTS dating_test_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL DEFAULT 'test',
  kind TEXT NOT NULL DEFAULT 'text',body TEXT NOT NULL DEFAULT '',
  mime TEXT,data_base64 TEXT,duration_ms INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,read_at TEXT);
CREATE TABLE IF NOT EXISTS dating_test_call_signals(
  id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
  sender TEXT NOT NULL DEFAULT 'test',
  kind TEXT NOT NULL DEFAULT 'ended',call_id TEXT NOT NULL DEFAULT '',
  payload TEXT,media TEXT NOT NULL DEFAULT 'audio',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
DELETE FROM dating_test_profiles
 WHERE slot NOT BETWEEN 1 AND 50
    OR EXISTS(SELECT 1 FROM dating_test_profiles o
       WHERE o.slot=dating_test_profiles.slot
         AND o.rowid<dating_test_profiles.rowid);
CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_test_slot143
  ON dating_test_profiles(slot);
CREATE INDEX IF NOT EXISTS idx_dating_test_match143
  ON dating_test_matches(admin_id,unmatched_at,id DESC);
CREATE INDEX IF NOT EXISTS idx_dating_test_msg143
  ON dating_test_messages(match_id,id);
CREATE INDEX IF NOT EXISTS idx_dating_test_signal143
  ON dating_test_call_signals(match_id,id);
-- 9765: Alt-Fake-🤖-Support-Titel Normaler bereinigen.
-- 142 erkannte Haupt-Admin nur exakt kleingeschrieben (Soft-
-- Hyphen/Vollbreite-Titel waere gestrippt worden) und Bot nur
-- =1. Jetzt normalisiert; echte Bot-/Haupt-Admin-Titel bleiben.
UPDATE support_bug_reports
SET title=trim(replace(title,'🤖',''))
WHERE title LIKE '%🤖%'
  AND length(trim(replace(title,'🤖','')))>=3
  AND EXISTS(SELECT 1 FROM users u
    WHERE u.id=support_bug_reports.user_id
      AND COALESCE(u.is_test_bot,0)=0
      AND NOT EXISTS(WITH RECURSIVE n143(i,acc) AS (
  SELECT 0,'' UNION ALL
  SELECT i+1,acc||CASE
    WHEN unicode(substr(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) IN (173,1564,6158,8203,8204,8205,8206,8207,8234,
      8235,8236,8237,8238,8288,8294,8295,8296,8297,65279) THEN ''
    WHEN unicode(substr(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) BETWEEN 65313 AND 65370
      THEN lower(char(unicode(substr(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1))-65248))
    ELSE lower(substr(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) END
  FROM n143 WHERE i<length(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND i<64)
 SELECT 1 FROM n143
  WHERE i=length(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND length(trim(CAST(COALESCE(u.username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)))<=64
    AND acc='mrflammenfurz'));
-- 9763/9767: Fremd-Admin max. Moderator, Bot immer user,
-- Name allein vergibt nichts; Haupt-Admin in jeder echten
-- Schreibweise unveraendert. Alt-Bestand gleich mit deckeln
-- (nur Flag-/Rollen-Konten, Haupt-Admin/Bot-Sonderfall wie 133).
UPDATE users SET role='moderator',is_admin=0,is_main_admin=0
 WHERE COALESCE(is_test_bot,0)<>1
   AND NOT EXISTS(WITH RECURSIVE n143(i,acc) AS (
  SELECT 0,'' UNION ALL
  SELECT i+1,acc||CASE
    WHEN unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) IN (173,1564,6158,8203,8204,8205,8206,8207,8234,
      8235,8236,8237,8238,8288,8294,8295,8296,8297,65279) THEN ''
    WHEN unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) BETWEEN 65313 AND 65370
      THEN lower(char(unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1))-65248))
    ELSE lower(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) END
  FROM n143 WHERE i<length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND i<64)
 SELECT 1 FROM n143
  WHERE i=length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)))<=64
    AND acc='mrflammenfurz')
   AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
     OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin',
       'super-admin','super_admin','super admin','administrator',
       'hauptadmin','haupt-admin','haupt_admin','mainadmin',
       'main_admin','main-admin','2','3','2.0','3.0','+2','+3',
       '02','03'));
UPDATE users SET role='user',is_admin=0,is_main_admin=0,
  admin_mode=0,show_city=0,show_distance=0,visibility='public'
 WHERE COALESCE(is_test_bot,0)=1
   AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0
     OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0
     OR COALESCE(show_city,0)<>0 OR COALESCE(show_distance,0)<>0
     OR COALESCE(visibility,'')<>'public');
DROP TRIGGER IF EXISTS trg_users_admin_cap129_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap129_upd;
DROP TRIGGER IF EXISTS trg_users_admin_cap132_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap132_upd;
DROP TRIGGER IF EXISTS trg_users_admin_cap133_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap133_upd;
DROP TRIGGER IF EXISTS trg_users_admin_cap142_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap142_upd;
DROP TRIGGER IF EXISTS trg_users_admin_cap143_ins;
DROP TRIGGER IF EXISTS trg_users_admin_cap143_upd;
CREATE TRIGGER trg_users_admin_cap143_ins
AFTER INSERT ON users
WHEN (COALESCE(NEW.is_test_bot,0)=1
   OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) NOT IN ('user','moderator'))
BEGIN
  UPDATE users SET role=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 'user'
      WHEN lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01',
        'admin','superadmin','super-admin','super_admin','super admin',
        'administrator','hauptadmin','haupt-admin','haupt_admin',
        'mainadmin','main_admin','main-admin','2','3','2.0','3.0',
        '+2','+3','02','03') OR COALESCE(is_admin,0)<>0
        OR COALESCE(is_main_admin,0)<>0 THEN 'moderator'
      ELSE 'user' END,
    is_admin=0,is_main_admin=0,
    admin_mode=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 0
      ELSE admin_mode END,
    show_city=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 0
      ELSE show_city END,
    show_distance=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 0
      ELSE show_distance END,
    visibility=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 'public'
      ELSE visibility END
   WHERE id=NEW.id AND (
     (COALESCE(is_test_bot,0)=1 AND (COALESCE(role,'')<>'user'
       OR COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
       OR COALESCE(admin_mode,0)<>0 OR COALESCE(show_city,0)<>0
       OR COALESCE(show_distance,0)<>0
       OR COALESCE(visibility,'')<>'public'))
     OR (COALESCE(is_test_bot,0)<>1
       AND NOT EXISTS(WITH RECURSIVE n143(i,acc) AS (
  SELECT 0,'' UNION ALL
  SELECT i+1,acc||CASE
    WHEN unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) IN (173,1564,6158,8203,8204,8205,8206,8207,8234,
      8235,8236,8237,8238,8288,8294,8295,8296,8297,65279) THEN ''
    WHEN unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) BETWEEN 65313 AND 65370
      THEN lower(char(unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1))-65248))
    ELSE lower(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) END
  FROM n143 WHERE i<length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND i<64)
 SELECT 1 FROM n143
  WHERE i=length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)))<=64
    AND acc='mrflammenfurz')
       AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
         OR lower(trim(COALESCE(role,'')))
            NOT IN ('user','moderator'))));
END;
CREATE TRIGGER trg_users_admin_cap143_upd
AFTER UPDATE ON users
WHEN (COALESCE(NEW.is_test_bot,0)=1
   OR COALESCE(NEW.is_admin,0)<>0
   OR COALESCE(NEW.is_main_admin,0)<>0
   OR lower(trim(COALESCE(NEW.role,''))) NOT IN ('user','moderator'))
BEGIN
  UPDATE users SET role=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 'user'
      WHEN lower(trim(COALESCE(role,''))) IN ('mod','1','1.0','+1','01',
        'admin','superadmin','super-admin','super_admin','super admin',
        'administrator','hauptadmin','haupt-admin','haupt_admin',
        'mainadmin','main_admin','main-admin','2','3','2.0','3.0',
        '+2','+3','02','03') OR COALESCE(is_admin,0)<>0
        OR COALESCE(is_main_admin,0)<>0 THEN 'moderator'
      ELSE 'user' END,
    is_admin=0,is_main_admin=0,
    admin_mode=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 0
      ELSE admin_mode END,
    show_city=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 0
      ELSE show_city END,
    show_distance=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 0
      ELSE show_distance END,
    visibility=CASE WHEN COALESCE(is_test_bot,0)=1 THEN 'public'
      ELSE visibility END
   WHERE id=NEW.id AND (
     (COALESCE(is_test_bot,0)=1 AND (COALESCE(role,'')<>'user'
       OR COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
       OR COALESCE(admin_mode,0)<>0 OR COALESCE(show_city,0)<>0
       OR COALESCE(show_distance,0)<>0
       OR COALESCE(visibility,'')<>'public'))
     OR (COALESCE(is_test_bot,0)<>1
       AND NOT EXISTS(WITH RECURSIVE n143(i,acc) AS (
  SELECT 0,'' UNION ALL
  SELECT i+1,acc||CASE
    WHEN unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) IN (173,1564,6158,8203,8204,8205,8206,8207,8234,
      8235,8236,8237,8238,8288,8294,8295,8296,8297,65279) THEN ''
    WHEN unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) BETWEEN 65313 AND 65370
      THEN lower(char(unicode(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1))-65248))
    ELSE lower(substr(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)),i+1,1)) END
  FROM n143 WHERE i<length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND i<64)
 SELECT 1 FROM n143
  WHERE i=length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288))) AND length(trim(CAST(COALESCE(username,'') AS TEXT),char(32,9,10,13,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288)))<=64
    AND acc='mrflammenfurz')
       AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0
         OR lower(trim(COALESCE(role,'')))
            NOT IN ('user','moderator'))));
END;
-- 9769: Marker idempotent (kein Seed, keine Nutzer anlegen).
CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot143-aufgaben-9761-9770');
-- Snapshot 144 KI7 (9861-9870) Zielversion 2027.01.02-140.
-- Idempotent, nur Datei, NICHT live ausfuehren (Integrator).
-- Kein Seed hier: 50 Bots + 50 TEST-Dating seedet/loescht
-- weiter nur Haupt-Admin+Modus in der App, Zufallspasswort-
-- Rotation + Sessions loeschen macht der Seed-Code.
-- 9869: Kerntabellen falls fehlend (leere DB), Bestand nie
-- anfassen. support_bug_idempotency fehlte in Migrationen
-- (nur App-Heal) - Retry ohne sie duplizierte Meldungen.
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL DEFAULT '',email TEXT UNIQUE,
  password_hash TEXT,birthdate TEXT,city TEXT,email_verified_at TEXT,
  role TEXT NOT NULL DEFAULT 'user',is_admin INTEGER NOT NULL DEFAULT 0,
  is_main_admin INTEGER NOT NULL DEFAULT 0,
  admin_mode INTEGER NOT NULL DEFAULT 1,is_banned INTEGER NOT NULL DEFAULT 0,
  deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,
  ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT,
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  is_test_bot INTEGER NOT NULL DEFAULT 0,created_at TEXT,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL,idempotency_key TEXT NOT NULL
    CHECK(length(idempotency_key) BETWEEN 8 AND 100),
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- 9870: Fehlerdatei-Altformen ehrlich umkategorisieren
-- (143 liess fehler_liste/fehler_datei im Admin-Filter und
-- bug+Fehlerliste-Titel aus; Liste blieb leer/unauffindbar).
UPDATE support_bug_reports SET category='fehlerdatei'
WHERE lower(trim(category)) IN ('fehlerliste','fehler_datei',
  'fehler_liste','fehler-liste','fehler datei','fehler liste');
UPDATE support_bug_reports SET category='fehlerdatei'
WHERE category='bug'
  AND (title LIKE 'Fehlerdatei %' OR title='Fehlerliste (App)');
-- 9867: genau 1 Seed-Meldung je Bot auch im Altbestand
-- (aelteste bleibt), danach Unique-Index wie App-Heal 130.
DELETE FROM support_bug_idempotency WHERE report_id IN(
  SELECT b.id FROM support_bug_reports b
  WHERE b.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND EXISTS(SELECT 1 FROM support_bug_reports o
      WHERE o.user_id=b.user_id AND o.title=b.title AND o.id<b.id));
DELETE FROM support_bug_reports
WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
  AND EXISTS(SELECT 1 FROM support_bug_reports o
    WHERE o.user_id=support_bug_reports.user_id
      AND o.title=support_bug_reports.title
      AND o.id<support_bug_reports.id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_bot_seed130
  ON support_bug_reports(user_id,title)
  WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen';
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei144
  ON support_bug_reports(category,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_user144
  ON support_bug_reports(user_id,id DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot144-aufgaben-9861-9870');
-- Snapshot 145 KI7 (9961-9970) Zielversion 2027.01.02-141.
-- Idempotent, nur Datei, NICHT live ausfuehren und -141
-- NICHT veroeffentlichen (Integrator entscheidet).
-- Kein Seed hier: 50 Bots + 50 TEST-Dating seedet/loescht
-- weiter nur Haupt-Admin+Modus in der App, Zufallspasswort-
-- Rotation + Sessions loeschen macht der Seed-Code.
-- Keine Passwoerter/private Inhalte in dieser Datei.
-- 9969: Kerntabellen falls fehlend (leere DB), Bestand nie
-- anfassen ausser den Bereinigungen unten.
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL DEFAULT '',email TEXT UNIQUE,
  password_hash TEXT,birthdate TEXT,city TEXT,email_verified_at TEXT,
  role TEXT NOT NULL DEFAULT 'user',is_admin INTEGER NOT NULL DEFAULT 0,
  is_main_admin INTEGER NOT NULL DEFAULT 0,
  admin_mode INTEGER NOT NULL DEFAULT 1,is_banned INTEGER NOT NULL DEFAULT 0,
  deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,
  ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT,
  show_city INTEGER NOT NULL DEFAULT 0,
  show_distance INTEGER NOT NULL DEFAULT 0,
  is_test_bot INTEGER NOT NULL DEFAULT 0,created_at TEXT,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS support_bug_idempotency(
  user_id INTEGER NOT NULL,idempotency_key TEXT NOT NULL
    CHECK(length(idempotency_key) BETWEEN 8 AND 100),
  report_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,idempotency_key));
CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
-- 9963/9970: Fehlerdatei-Altformen ehrlich umkategorisieren.
-- 144 kannte nur fehler_liste etc. und Titel 'Fehlerdatei '/
-- 'Fehlerliste (App)'; klein/ohne (App)/errorlog/Kopf in der
-- Beschreibung lag als bug/login roh und fehlte im Filter.
UPDATE support_bug_reports SET category='fehlerdatei'
WHERE lower(trim(category)) IN ('fehlerliste','fehler_datei',
  'fehler_liste','fehler-liste','fehler-datei','fehler datei',
  'fehler liste','errorlog','error_log','error-log',
  'fehlerlog','fehler_log','fehler-log')
  OR lower(trim(title)) LIKE 'fehlerdatei%'
  OR lower(trim(title)) LIKE 'fehlerliste%'
  OR lower(trim(title)) LIKE 'flivanto fehlerdatei%'
  OR lower(trim(title)) LIKE 'flivanto fehlerliste%'
  OR lower(trim(description)) LIKE 'flivanto fehlerdatei%'
  OR description LIKE '%' || char(10)
    || 'Keine Passwörter, keine privaten Inhalte.%';
-- 9964: platform/app_version waren Freitext und konnten
-- Passwort/Mail/Telefon an jedem Scrub vorbei in DB/Anzeige
-- tragen. Nur echte App-Formen bleiben (Frontend Android/
-- iOS/Web, profil-vNN, Bot bot+Version), Rest wird NULL.
UPDATE support_bug_reports SET platform=
  CASE lower(trim(platform))
    WHEN 'android' THEN 'Android' WHEN 'ios' THEN 'iOS'
    WHEN 'web' THEN 'Web' WHEN 'bot' THEN 'bot'
    ELSE platform END
WHERE platform IS NOT NULL;
UPDATE support_bug_reports SET platform=NULL
WHERE platform IS NOT NULL
  AND platform NOT IN ('Android','iOS','Web','bot')
  AND platform NOT GLOB 'Android [0-9]*x[0-9]* online'
  AND platform NOT GLOB 'Android [0-9]*x[0-9]* offline'
  AND platform NOT GLOB 'iOS [0-9]*x[0-9]* online'
  AND platform NOT GLOB 'iOS [0-9]*x[0-9]* offline'
  AND platform NOT GLOB 'Web [0-9]*x[0-9]* online'
  AND platform NOT GLOB 'Web [0-9]*x[0-9]* offline';
UPDATE support_bug_reports SET app_version=NULL
WHERE app_version IS NOT NULL
  AND NOT (
    (app_version GLOB 'profil-v[0-9]*'
      AND substr(app_version,9) NOT GLOB '*[^0-9]*')
    OR (app_version GLOB
        '[0-9][0-9][0-9][0-9].[0-9][0-9].[0-9][0-9]-[0-9]*'
      AND substr(app_version,12) NOT GLOB '*[^0-9]*')
    OR (app_version NOT GLOB '*[^0-9.]*'
      AND app_version GLOB '[0-9]*.[0-9]*'
      AND app_version NOT GLOB '*..*')
    OR (app_version GLOB 'v[0-9]*'
      AND substr(app_version,2) NOT GLOB '*[^0-9.]*'
      AND substr(app_version,2) GLOB '[0-9]*.[0-9]*'));
-- 9966: exakte Test-Bots (Flag + TestBot1..50 + .invalid-
-- Mail) auch im Altbestand klar erkennbar und nie Admin/
-- Standort/Dating-Fake-Mensch. Echte Konten (Name/Mail/
-- Flag stimmt nicht exakt) werden nie angefasst. Passwort-
-- Hash bleibt unveraendert (Rotation nur per Seed).
UPDATE users SET
  display_name='🤖 Test-Bot '
    || CAST(substr(trim(username),8) AS INTEGER),
  bio=NULL,avatar_url=NULL,city='Bot-Stadt',
  visibility='public',show_city=0,show_distance=0,
  role='user',is_admin=0,is_main_admin=0,admin_mode=0,
  email_verified_at=COALESCE(email_verified_at,CURRENT_TIMESTAMP)
WHERE (CAST(is_test_bot AS REAL)>0
    OR lower(trim(CAST(is_test_bot AS TEXT))) IN
      ('true','yes','ja','on','an','enabled','aktiv','y',
       'active','wahr','t'))
  AND lower(trim(username)) GLOB 'testbot[0-9]*'
  AND substr(trim(username),8) NOT GLOB '*[^0-9]*'
  AND CAST(substr(trim(username),8) AS INTEGER) BETWEEN 1 AND 50
  AND lower(trim(username))='testbot'
    || CAST(substr(trim(username),8) AS INTEGER)
  AND lower(trim(COALESCE(email,'')))='testbot'
    || CAST(substr(trim(username),8) AS INTEGER)
    || '@flivanto-test.invalid';
-- 9967: genau 1 Seed-Meldung je Bot auch im Altbestand
-- (aelteste bleibt), danach Unique-Index wie App-Heal 130.
DELETE FROM support_bug_idempotency WHERE report_id IN(
  SELECT b.id FROM support_bug_reports b
  WHERE b.title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
    AND EXISTS(SELECT 1 FROM support_bug_reports o
      WHERE o.user_id=b.user_id AND o.title=b.title AND o.id<b.id));
DELETE FROM support_bug_reports
WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
  AND EXISTS(SELECT 1 FROM support_bug_reports o
    WHERE o.user_id=support_bug_reports.user_id
      AND o.title=support_bug_reports.title
      AND o.id<support_bug_reports.id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_bot_seed130
  ON support_bug_reports(user_id,title)
  WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen';
-- 9968: Idempotenz-Claim ohne Meldung (Alt-Crash) blockierte
-- jeden Retry fuer immer als already_deleted. Nur NULL-
-- Claims weg; Claims geloeschter Meldungen bleiben (kein
-- Wiederauferstehen geloeschter Spam-Meldungen per Retry).
DELETE FROM support_bug_idempotency WHERE report_id IS NULL;
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei145
  ON support_bug_reports(category,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_user145
  ON support_bug_reports(user_id,id DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot145-aufgaben-9961-9970');

-- Snapshot 146 KI1 (10001-10010), Zielversion 2027.01.02-142
-- (Version/News/Logo/APK: Integrator, hier NICHT gebumpt).
-- Interessen: profiles.interests existiert bereits (Chips
-- werden dort echt gespeichert), AGB: users.terms_accepted_at
-- oben in der ersten users-Definition + Auto-Heal im Code.
-- Migration-Datei: migrations/migration-snapshot146-aufgaben-10001-10100.sql (zusammengefuehrt, ersetzt 
-- aufgaben-10001-10010.sql (nur Datei, NICHT live ausfuehren,
-- vor D1-Migration Backup machen, kein Staging behauptet).
-- Snapshot146 KI7 Zusatz (Invite/Privacy/Flags/Refund/Thumbs)
CREATE TABLE IF NOT EXISTS invite_codes146(user_id INTEGER PRIMARY KEY,code TEXT NOT NULL UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS referrals146(invitee_id INTEGER PRIMARY KEY,inviter_id INTEGER NOT NULL,code TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','rewarded')),reward_coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,rewarded_at TEXT);
CREATE INDEX IF NOT EXISTS idx_referrals146_inviter ON referrals146(inviter_id,status);
CREATE TABLE IF NOT EXISTS user_privacy146(user_id INTEGER PRIMARY KEY,discreet_mode INTEGER NOT NULL DEFAULT 0 CHECK(discreet_mode IN (0,1)),prev_visibility TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS feature_flags146(key TEXT PRIMARY KEY,enabled INTEGER NOT NULL DEFAULT 1 CHECK(enabled IN (0,1)),rollout_percent INTEGER NOT NULL DEFAULT 100 CHECK(rollout_percent BETWEEN 0 AND 100),description TEXT NOT NULL DEFAULT '',updated_by INTEGER,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS coin_refunds146(purchase_id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL,coins INTEGER NOT NULL CHECK(coins>0),status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','completed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,completed_at TEXT);
CREATE TABLE IF NOT EXISTS profile_thumbs146(user_id INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('avatar','banner')),mime TEXT NOT NULL,data_base64 TEXT NOT NULL,byte_size INTEGER NOT NULL,width INTEGER NOT NULL,height INTEGER NOT NULL,etag TEXT NOT NULL,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,kind));
-- Snapshot 146 KI10 (10091-10100) Zielversion 2027.01.02-142.
-- Idempotent (2x OK), kein Seed/keine Nutzer, Bestand nie
-- anfassen: nur Support-Indizes falls fehlend + Marker.
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei146
  ON support_bug_reports(category,id DESC);
CREATE INDEX IF NOT EXISTS idx_support_bug_user146
  ON support_bug_reports(user_id,id DESC);
CREATE TABLE IF NOT EXISTS operator_migrations(
  name TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot146-aufgaben-10091-10100');
-- Snapshot146 KI4/KI5: Speed-Dating-Events + Live-Kick/Bann
CREATE TABLE IF NOT EXISTS dating_events (id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL,city TEXT,starts_at TEXT NOT NULL,capacity INTEGER NOT NULL DEFAULT 20 CHECK(capacity BETWEEN 2 AND 50),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS dating_event_participants (event_id INTEGER NOT NULL REFERENCES dating_events(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(event_id,user_id));
CREATE INDEX IF NOT EXISTS idx_dating_events_starts ON dating_events(starts_at,id);
CREATE INDEX IF NOT EXISTS idx_dating_event_part_user ON dating_event_participants(user_id,event_id);
CREATE TABLE IF NOT EXISTS live_kicks (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id));
CREATE TABLE IF NOT EXISTS live_admin_bans (user_id INTEGER PRIMARY KEY,until_at TEXT,reason TEXT NOT NULL DEFAULT '',created_by INTEGER,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot146-aufgaben-10001-10100');
-- Snapshot147 KI3 (10121): Daily-Wahl persistiert, idempotent.
CREATE TABLE IF NOT EXISTS dating_daily_picks147 (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,pick_date TEXT NOT NULL,to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,pick_date),CHECK(user_id<>to_user_id));
CREATE INDEX IF NOT EXISTS idx_dating_daily_picks147_to ON dating_daily_picks147(to_user_id,pick_date);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot147-aufgaben-10121-10130');

-- Snapshot 147 KI6 (10151-10160), Zielversion 2027.01.02-144.
-- Wallet/Premium/Invite/Events: kein neues Guthaben, kein
-- Floor/Refill, Highlight ist nur ein Shop-Entitlement
-- (user_entitlements.item_id='highlight_profile_7d').
-- Idempotent, kein Seed, Bestand/Wallet nie anfassen.
CREATE TABLE IF NOT EXISTS invite_codes146(user_id INTEGER PRIMARY KEY,code TEXT NOT NULL UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS referrals146(invitee_id INTEGER PRIMARY KEY,inviter_id INTEGER NOT NULL,code TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','rewarded')),reward_coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,rewarded_at TEXT);
CREATE INDEX IF NOT EXISTS idx_referrals146_inviter ON referrals146(inviter_id,status);
CREATE TABLE IF NOT EXISTS dating_events (id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL,city TEXT,starts_at TEXT NOT NULL,capacity INTEGER NOT NULL DEFAULT 20 CHECK(capacity BETWEEN 2 AND 50),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS dating_event_participants (event_id INTEGER NOT NULL REFERENCES dating_events(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(event_id,user_id));
CREATE INDEX IF NOT EXISTS idx_dating_events_starts ON dating_events(starts_at,id);
CREATE INDEX IF NOT EXISTS idx_dating_event_part_user ON dating_event_participants(user_id,event_id);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_kind147 ON wallet_transactions(user_id,kind,id DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot147-aufgaben-10151-10160');
  VALUES('snapshot147-aufgaben-10151-10160'); /*148/10262 Schema war hier abgeschnitten*/

-- 147/10153 Highlight in Entitlement-Allowlist (134-Trigger ersetzen)
DROP TRIGGER IF EXISTS trg_entitlements_guard134_ins;
DROP TRIGGER IF EXISTS trg_entitlements_guard134_upd;
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard147_ins
BEFORE INSERT ON user_entitlements
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)
  OR NEW.category NOT IN ('premium','boosts','profile_effects','live_effects','gifts')
  OR typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR NEW.quantity<>CAST(NEW.quantity AS INTEGER)
  OR (NEW.category='premium' AND NEW.quantity>0 AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.category='boosts' AND NEW.quantity>0 AND NEW.item_id NOT IN ('boost_profile_24h','boost_dating_7d'))
  OR (NEW.category='profile_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('profile_frame_neon','profile_name_flame','profile_badge_king','highlight_profile_7d'))
  OR (NEW.category='live_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('live_hearts','live_fire','live_crown'))
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects') AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid147'); END;
-- 148/KI1 (10201): Schema-Ende war abgeschnitten (Trigger
-- unvollstaendig, verwaiste VALUES-Zeile) - aus KI6-Migration
-- vervollstaendigt, schema.sql wieder ausfuehrbar.
CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard147_upd
BEFORE UPDATE ON user_entitlements
WHEN (NEW.user_id<>OLD.user_id AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id))
  OR NEW.category NOT IN ('premium','boosts','profile_effects','live_effects','gifts')
  OR typeof(NEW.quantity) NOT IN ('integer','real')
  OR NEW.quantity<0 OR NEW.quantity>9007199254740991
  OR NEW.quantity<>CAST(NEW.quantity AS INTEGER)
  OR (NEW.category='premium' AND NEW.quantity>0 AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))
  OR (NEW.category='boosts' AND NEW.quantity>0 AND NEW.item_id NOT IN ('boost_profile_24h','boost_dating_7d'))
  OR (NEW.category='profile_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('profile_frame_neon','profile_name_flame','profile_badge_king','highlight_profile_7d'))
  OR (NEW.category='live_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('live_hearts','live_fire','live_crown'))
  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects') AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)
  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)
BEGIN SELECT RAISE(ABORT,'entitlement_invalid147'); END;
-- 148/10226: Trigger war in Snapshot147 am Dateiende abgeschnitten
-- (schema.sql nicht ausfuehrbar), aus legacy.js vervollstaendigt.

-- Snapshot148 KI7 (10261-10270), Version 2027.01.02-144.
-- Wallet/Premium/Geschenke/Referral/Share/Events: Refund-
-- Marker fuer atomare Erstattung, kein Echtgeld, kein Floor.
CREATE TABLE IF NOT EXISTS coin_refund_revokes148(purchase_id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL,token TEXT NOT NULL,cap_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_kind148 ON wallet_transactions(user_id,kind,id DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot148-aufgaben-10261-10270');

-- Snapshot149 KI7 (10361-10370), Version 2027.01.02-145.
-- Fehlerdatei/Support/Bots/DSGVO/Admin-KPI: nur Indizes,
-- kein Seed, keine Daten/Wallet anfassen.
CREATE INDEX IF NOT EXISTS idx_support_bug_cat149
  ON support_bug_reports(category,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_reports_reporter_status149
  ON reports(reporter_id,status,id DESC);
CREATE INDEX IF NOT EXISTS idx_referrals146_status149
  ON referrals146(status,inviter_id,invitee_id);
CREATE INDEX IF NOT EXISTS idx_coin_refund_revokes149_user
  ON coin_refund_revokes148(user_id,purchase_id);
CREATE INDEX IF NOT EXISTS idx_chat_drafts149_user
  ON chat_drafts(user_id,updated_at DESC);
INSERT OR IGNORE INTO operator_migrations(name)
  VALUES('snapshot149-aufgaben-10361-10370');
