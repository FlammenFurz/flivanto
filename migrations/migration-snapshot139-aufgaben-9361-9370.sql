-- Snapshot 139 (KI7, 9361-9370): Login/DB/Dating/50TEST/
-- Admin/Bots/Wallet. Idempotent (2x OK). Keine Nutzer/Bots
-- anlegen, kein Seed, Wallet-Stand nie senken (Bruch-Coins
-- nur aufrunden), bezahlte Zeit nie loeschen. NICHT live
-- ausfuehren (Integrator: Migrationen bis 138 zuerst, dann
-- diese, dann Deploy; Block ans Ende von schema.sql).
-- Voraussetzung: Kernspalten users/support_bug_reports/
-- wallets (Code heilt sie).
CREATE TABLE IF NOT EXISTS support_bug_reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
  category TEXT NOT NULL DEFAULT 'bug',title TEXT NOT NULL,
  description TEXT NOT NULL,app_version TEXT,platform TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT);
CREATE TABLE IF NOT EXISTS wallets(
  user_id INTEGER PRIMARY KEY,coins INTEGER NOT NULL DEFAULT 0,
  diamonds REAL NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

-- 9366 Bots: genau 1x 🤖. Altbestand 🤖🤖🤖 (Trigger-Ketten
-- vor 138) kanonisieren, Fake-🤖 echter Nutzer entfernen.
-- Mehrfach-Replace deckt Stapel bis 8 ab, idempotent.
UPDATE users SET display_name='🤖 ' || trim(replace(replace(replace(
  replace(replace(replace(replace(replace(display_name,
  '🤖 🤖 🤖 🤖 ','🤖 '),'🤖 🤖 🤖 ','🤖 '),'🤖🤖🤖','🤖'),
  '🤖 🤖 ','🤖 '),'🤖🤖','🤖'),'🤖 ','🤖'),'🤖',''),'  ',' '))
 WHERE is_test_bot=1 AND display_name LIKE '🤖%🤖%';
UPDATE users SET display_name='🤖 Test-Bot'
 WHERE is_test_bot=1
   AND trim(replace(display_name,'🤖',''))='';
UPDATE users SET display_name='🤖 ' || trim(display_name)
 WHERE is_test_bot=1 AND display_name NOT LIKE '🤖%'
   AND trim(COALESCE(display_name,''))<>'';
UPDATE users SET display_name=trim(replace(replace(replace(
  display_name,'🤖🤖🤖',''),'🤖🤖',''),'🤖',''))
 WHERE COALESCE(is_test_bot,0)<>1 AND display_name LIKE '🤖%';
UPDATE users SET display_name=username
 WHERE COALESCE(is_test_bot,0)<>1
   AND trim(COALESCE(display_name,''))='';

-- 9369 Support: fehlerdatei echt (138-Kategorie). Alt-Titel/
-- Aliase kanonisch, Guard 132 durch 139 ersetzen (inkl.
-- fehlerdatei), sonst blockiert die DB die App-Kategorie.
DROP TRIGGER IF EXISTS trg_support_guard132_ins;
DROP TRIGGER IF EXISTS trg_support_guard132_upd;
UPDATE support_bug_reports SET category='fehlerdatei'
 WHERE category<>'fehlerdatei'
   AND (title='Fehlerliste (App)' OR title LIKE 'Fehlerdatei %'
     OR lower(trim(category)) IN
       ('fehlerdatei','fehlerliste','error_log','error-log',
        'fehler_datei','fehler_liste'));
DROP TRIGGER IF EXISTS trg_support_guard139_ins;
CREATE TRIGGER trg_support_guard139_ins
BEFORE INSERT ON support_bug_reports
WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
  OR NEW.category NOT IN ('bug','fehlerdatei','login','wallet',
       'live','chat','spiele','profil','sonstiges')
  OR NEW.status NOT IN ('open','reviewing','fixed','closed')
  OR length(NEW.title) NOT BETWEEN 3 AND 120
  OR length(NEW.description) NOT BETWEEN 5 AND 2000
BEGIN SELECT RAISE(ABORT,'support_invalid139'); END;
DROP TRIGGER IF EXISTS trg_support_guard139_upd;
CREATE TRIGGER trg_support_guard139_upd
BEFORE UPDATE ON support_bug_reports
WHEN (NEW.category<>OLD.category AND NEW.category NOT IN
       ('bug','fehlerdatei','login','wallet','live','chat',
        'spiele','profil','sonstiges'))
  OR (NEW.status<>OLD.status AND NEW.status NOT IN
       ('open','reviewing','fixed','closed'))
  OR (NEW.title<>OLD.title
       AND length(NEW.title) NOT BETWEEN 3 AND 120)
  OR (NEW.description<>OLD.description
       AND length(NEW.description) NOT BETWEEN 5 AND 2000)
BEGIN SELECT RAISE(ABORT,'support_invalid139'); END;
CREATE INDEX IF NOT EXISTS idx_support_fehlerdatei139
  ON support_bug_reports(category,status,id DESC);

-- 9367/9368 Wallet alles bis 0, kein Floor/Refill: Bruch-
-- Coins (Altbestand) auf naechste ganze Coin aufrunden
-- (Stand sinkt nie), Diamanten-Bruch bleibt exakt bis 0.
UPDATE wallets SET coins=CAST(coins AS INTEGER)+1
 WHERE typeof(coins)='real' AND coins>0
   AND coins<>CAST(coins AS INTEGER);
UPDATE wallets SET coins=0 WHERE coins<0;
UPDATE wallets SET diamonds=0 WHERE diamonds<0;
