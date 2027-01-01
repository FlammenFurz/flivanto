-- Snapshot 134 (KI7, 8861-8870), Zielversion 2027.01.01-130:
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
