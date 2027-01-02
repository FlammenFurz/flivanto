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
