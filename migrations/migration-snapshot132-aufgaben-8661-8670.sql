-- Flivanto Snapshot 132 (KI7, Aufgaben 8661-8670)
-- NICHT in D1 ausgefuehrt, nur Datei. Identisch zum
-- Snapshot-132-Block am Ende von schema.sql.
-- 50 Bots erkennbar/Support, Wallet bis 0 ohne Schutzgrenze,
-- Premium nur Extras/Basis frei, Admin versteckt in DB.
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
