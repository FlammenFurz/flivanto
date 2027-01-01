// Snapshot 97 / KI7 (5161-5170): Normalisierung loescht '+2'/
// '2e0'-Flags nie mehr auf 0 (Admin/Bann/Modus blieben sonst
// weg), Rang '02'/'+2'/'.admin.' kanonisch, Haupt-Admin auch
// Vollbreite/Zero-Width/Trenner (Floor), fremdes DB-Admin in
// jeder Schreibweise max Moderator, Wallet-Textbruch CAST
// REAL nie absenken, Health heilt Compat statt falschem
// DB-Fehler, DB-Fehler ehrlich 503 statt 500.
// Snapshot 96 / KI7 (5061-5070): DB-Normalisierung spiegelt
// App-Flags (enabled/aktiv/active/wahr/t/2/01/+1 nie auf 0
// loeschen, admin_mode ''/2/aktiv bleibt AN, is_banned bleibt),
// fremdes DB-Admin in der DB max Moderator, Haupt-Admin-Floor
// mit allen Schreibweisen nur MAX, Koordinaten-Scrubber DE-
// Schluessel/Standort-Objekte/1-Dezimal-/N-E-Paare, Standort-
// Routen jede Schreibweise nur Dating, API-Pfad case-insensitiv.
// Snapshot 95 / KI8 (4971-4980): Login-Eintritt auch me/
// Einspruch (Compat-/Gate-Fehler sperrt niemanden aus/ein),
// Haupt-Admin-Wallet-Zeile mit Floor anlegen falls fehlend
// (nur MAX, nie senken), admin_mode NULL normalisieren,
// Koordinaten-Scrubber auch Top-Level-/3er-Paare, Dezimalgrad,
// Breite/Laenge, latlon-Token (Spiel-Brett/Geo-Flags bleiben),
// Standort-Segmente auch standort/geo-location/location-info-
// Varianten nur Dating/Swipe.
// Snapshot 93 / KI8 (4771-4780): Standort-Routen als Segment
// ueberall ausser dating/* ehrlich 410 (me/profile/location,
// users/<id>/location, live/location ...), Koordinaten-Scrubber
// auch geo-Token, verschachtelte Dezimal-Paare, Standort-Objekte
// mit x/y, DMS/geo:/Plus-Code/beschriftete DE-Werte. Verbindungs-
// meldung unveraendert ehrlich (Compat-Probe + Retry, Wallet-Floor
// nur MAX, nie senken).
// Router: neue Konto-API + übernommene Live/Freunde/Posteingang/Dating-Routen.
// Snapshot 92 / KI7 (4661-4670): DB-Textvarianten (Rang/Flags/
// admin_mode 'off') in der DB normalisieren, Haupt-Admin-Wallet-
// Floor nur MAX, Kern-Schema-Probe (fehlend = ehrlich 503 statt
// 500), Koordinaten-Scrubber auch CamelCase/Token-Schluessel,
// Paare mit Leerzeichen und beschriftete Einzelwerte, allgemeiner
// Standort auch unter me/profile/users/location nur Dating.
// Snapshot 91 / KI10 (4591-4600): Gesamt-Audit - Upload ehrlich
// 503 upload_disabled auch ohne DB (vor der DB-Pruefung, sonst
// generisch temporarily_unavailable). Geprueft: 8 Spiele, 71
// Geschenke nur Live, keine Doppel-IDs/Secrets/Fake-Erfolge,
// DB-Fehler ehrlich, Zurueck eins zurueck, nur Ich-bin-kein-
// Roboter, Wallet-Floor nur MAX, Admin nur MrFlammenfurz
// versteckt, Voice-only ausser Live/Spiele.
// Snapshot 90 / KI8 (4471-4480): Voice-only ausser Live/Spiele
// (Text ODER Voice dort), Standort nur Dating/Swipe (allgemeine
// location/location-info zu), Koordinaten nie in JSON-Antworten
// (Schluessel + Paare zentral entfernt), Dating-Spalten/Blocks
// idempotent in der DB, kein Fake-Erfolg bei Standort-Routen.
import { handleRequest as handleNew } from './app.js';
import { onRequest as handleLegacy } from './legacy.js';
import { handleChatRooms } from './chatrooms.js';
import { handleModeration, suspensionGate } from './moderation.js';
import { handleGameVoice } from './game-engine.js'; // Snapshot 89: Spiele-Chat Text ODER Voice
// Snapshot 53 (KI7): profile/avatar|banner|links (+ Bild-GET
// profile/avatar|banner/<username>) stehen bewusst NICHT in der
// Legacy-Whitelist - der Vertrag (data_url, eigene Body-Kappen,
// CSRF-Header, Rate-Limits) lebt in app.js und faellt unten korrekt
// an handleNew. Legacy wuerde ihn mit anderem Format ueberschreiben.
const LEGACY_EXACT=new Set(['live','friends','inbox','messages','messages/read','follow','follow-requests','search','block','unmatch','report','nearby','profiles','me/profile','me/stats','me/activity','me/activity/read','me/blocks','me/blocks/unblock','me/visibility','me/bubble-design','me/message-bubble-design','me/subscriptions','me/subscriptions/cancel','gifts/received','dating/preferences','feed','feed/feedback','me/export','upload','videos','videos/config','me/profile-videos','me/videos/pin','comments','like']); // Snapshot 83 (KI8, 3774): comments/like fehlten - Legacy-Handler existierten, Router antwortete generisch 404 (wie feed/feedback Snapshot 69)
// Snapshot 69 (KI8, 2377): feed/feedback fehlte in der Whitelist -
// Legacy-Handler existierte, Router antwortete generisch 404.
// youtube/* laeuft nur ueber moderation.js (Suche/Link/Merken mit
// Verwarnungs-System), NICHT ueber legacy.js (dort ungeprueftes Merken).
// Snapshot 46: upload/videos/media auch ans Legacy-Backend, sonst
// antwortete der Router generisch 404 statt ehrlich 503
// upload_disabled (Video-Upload entfernt, kein Frontend ruft ihn).
const LEGACY_PREFIX=['live/','dating/','shop/','auth/social/','videos/','media/','users/','comments/']; // 89: comments/voice* ans Legacy
// Snapshot 89: Legacy-Admin-Routen ohne app.js-Gegenstueck ans Legacy
// (admin/users|overview|audit bleiben app.js). Modus AUS sperrt sie
// dort ueber users.admin_mode aus der DB (Legacy-Session laedt ihn).
const LEGACY_ADMIN_EXACT=new Set(['admin/stats','admin/system','admin/update-user','admin/wallet-adjust','admin/shop-purchases','admin/delete-user','admin/reports','admin/reports/action','admin/content','admin/content/action']); // Snapshot 56: GET users/<name> (Fremdprofil) ans Legacy
// Snapshot 52 (KI7): Compat-Stand je DB-Objekt (WeakMap) statt global -
// sonst ueberspraenge eine zweite DB im selben Prozess/Isolate das DDL.
const compatByDb=new WeakMap();
async function addColumn(env,table,name,def){
  const cols=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
  if(!(cols.results||[]).some(c=>c.name===name)) await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${name} ${def}`).run();
}
async function ensureCompat(env){
  if(!env.DB) return;
  const st=compatByDb.get(env.DB);
  if(st?.ready) return;
  // Snapshot 48: parallele Erst-Requests teilen sich EINEN DDL-Lauf
  // statt zu racen; bei Fehler wird die Promise verworfen (Retry).
  if(st?.promise) return st.promise;
  const promise=ensureCompatOnce(env)
    .then(()=>compatByDb.set(env.DB,{ready:true}))
    .catch(e=>{compatByDb.delete(env.DB);throw e});
  compatByDb.set(env.DB,{promise});
  return promise;
}
async function ensureCompatOnce(env){
  const stmts=[
   `CREATE TABLE IF NOT EXISTS email_tokens(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,purpose TEXT NOT NULL CHECK(purpose IN ('verify','password_reset')),token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
   `CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id,purpose)`,
   `CREATE TABLE IF NOT EXISTS rate_limits(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start))`,
   `CREATE TABLE IF NOT EXISTS wallet_transactions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
   `CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL`,
   `CREATE INDEX IF NOT EXISTS idx_wallet_tx_user ON wallet_transactions(user_id,id DESC)`,
   `CREATE TABLE IF NOT EXISTS admin_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
   `CREATE INDEX IF NOT EXISTS idx_admin_audit_id ON admin_audit(id DESC)`,
   // profiles: kanonische Sichtbarkeit/Stadt-Opt-in (app.js liest sie in /me)
   `CREATE TABLE IF NOT EXISTS profiles(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,account_visibility TEXT NOT NULL DEFAULT 'public',show_city INTEGER NOT NULL DEFAULT 0,show_distance INTEGER NOT NULL DEFAULT 0)`,
   // Snapshot 50: Spielraeume ohne Live (app.js gameRooms). KI-Fueller
   // sind nur ai_fillers/ai_strength am Raum, keine Fake-Nutzer.
   // ai_strength Standard 'normal' (normales Spielerniveau), max.
   // 'normal' - keine ueberstarke KI. ai_slot = uebernommener KI-Platz.
   `CREATE TABLE IF NOT EXISTS game_rooms(id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'code' CHECK(visibility IN ('public','code')),join_code TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','playing','ended')),max_players INTEGER NOT NULL DEFAULT 4,ai_fillers INTEGER NOT NULL DEFAULT 0,ai_strength TEXT NOT NULL DEFAULT 'normal' CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')),started_at TEXT,ended_at TEXT)`,
   `CREATE TABLE IF NOT EXISTS game_room_members(room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'player' CHECK(role IN ('player','spectator')),ai_slot INTEGER,joined_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(room_id,user_id))`,
   `CREATE TABLE IF NOT EXISTS game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
   `CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id)`,
   `CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id)`,
   // Snapshot 51: Engine-Zustand der Spiele-Raeume (app.js gameRooms).
   `CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')))`,
   // Snapshot 89: Kommentar-Sprachnachrichten, idempotent.
   `CREATE TABLE IF NOT EXISTS comment_voice_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,target_type TEXT NOT NULL CHECK(target_type IN ('video')),target_id INTEGER NOT NULL,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),data_base64 TEXT NOT NULL DEFAULT '',byte_size INTEGER NOT NULL DEFAULT 0,duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),audio_hash TEXT,moderation_status TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden')),deleted_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
   `CREATE INDEX IF NOT EXISTS idx_comment_voice_target ON comment_voice_messages(target_type,target_id,id)`,
   `CREATE UNIQUE INDEX IF NOT EXISTS idx_comment_voice_client ON comment_voice_messages(user_id,client_msg_id) WHERE client_msg_id IS NOT NULL`,
   // Snapshot 90: Block-Tabelle fuer Dating-/Chat-Gates auch auf
   // Alt-DBs (sonst 503 statt echtem Block).
   `CREATE TABLE IF NOT EXISTS blocks(blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(blocker_id,blocked_id),CHECK(blocker_id<>blocked_id))`,
   // 92/4669: Wallet/Sessions fehlten im Compat - Registrierung/
   // Login scheiterten dann mit 500 statt zu laufen/ehrlich 503.
   `CREATE TABLE IF NOT EXISTS wallets(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
   `CREATE TABLE IF NOT EXISTS sessions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`];
  // Snapshot 86: Einzelnes DDL (z.B. Index bei Alt-Duplikaten oder
  // parallele Isolates) darf nicht die ganze App als 'Datenbank
  // nicht erreichbar' melden, wenn Health/DB ok ist (Hats-Screenshot).
  // Fehler je Statement loggen+weiter; erst die Probe unten entscheidet.
  for(const s of stmts){try{await env.DB.prepare(s).run()}catch(e){console.error('router compat stmt',e&&e.message)}}
  for(const [t,n,d] of [
    ['users','email_verified_at','TEXT'],['users','birthdate','TEXT'],
    ['users','display_name',"TEXT NOT NULL DEFAULT ''"],['users','password_hash','TEXT'],
    ['users','is_main_admin','INTEGER NOT NULL DEFAULT 0'],
    ['users','admin_mode','INTEGER NOT NULL DEFAULT 1'], // Snapshot 88 Admin-Modus-Schalter
    ['users','is_admin','INTEGER NOT NULL DEFAULT 0'],['users','role',"TEXT NOT NULL DEFAULT 'user'"],['users','show_city','INTEGER NOT NULL DEFAULT 0'],
    ['users','show_distance','INTEGER NOT NULL DEFAULT 0'],['users','visibility',"TEXT NOT NULL DEFAULT 'public'"],
    ['users','ban_reason','TEXT'],['users','suspended_until','TEXT'],['users','suspension_kind','TEXT'],['users','updated_at','TEXT'],['users','bio','TEXT'],['users','avatar_url','TEXT'],['users','deactivated_at','TEXT'],
    ['sessions','user_agent',"TEXT NOT NULL DEFAULT ''"],['sessions','last_seen_at','TEXT'],
    ['reports','target_user_id','INTEGER'],['reports','target_type',"TEXT NOT NULL DEFAULT 'user'"],['reports','target_id','TEXT'],
    ['profiles','activity_read_at','TEXT'],['profiles','account_visibility',"TEXT NOT NULL DEFAULT 'public'"],
    ['profiles','show_city','INTEGER NOT NULL DEFAULT 0'],['profiles','show_distance','INTEGER NOT NULL DEFAULT 0'],
    // Snapshot 22: Nachrichtenblasen-Design (Einstellung+Gueltig-ab am
    // Nutzer, Snapshot an jeder danach gesendeten Nachricht).
    ['users','bubble_design','TEXT'],['users','bubble_design_valid_from','TEXT'],
    ['messages','bubble_design','TEXT'],['live_messages','bubble_design','TEXT'],['live_messages','client_msg_id','TEXT'],
    // Snapshot 90: Dating-Gate-Spalten (Profil/Stadt/grob) auf Alt-DBs.
    ['users','city','TEXT'],['profiles','dating_profile_created_at','TEXT'],
    ['profiles','dating_visible','INTEGER NOT NULL DEFAULT 0'],
    ['profiles','dating_suspended','INTEGER NOT NULL DEFAULT 0'],
    ['profiles','coarse_lat','REAL'],['profiles','coarse_lon','REAL'],
    ['profiles','location_updated_at','TEXT'],
    ['wallets','updated_at','TEXT']]) { try{await addColumn(env,t,n,d)}catch(e){} }
  // 92/4661: Alt-Text in der DB einmal normalisieren, damit ALLE
  // Backends denselben Stand lesen (admin_mode 'off' war in
  // Legacy/Moderation sonst AN, Rolle ' Admin ' nirgends Admin).
  // Nur Schreibweisen angleichen, nie Rang/Modus inhaltlich drehen.
  // 96/5062: Normalisierung darf App-Flags nie zerstoeren -
  // vorher wurde is_admin/admin_mode/is_banned 'enabled'/'aktiv'/2
  // hier auf 0 gesetzt (Admin/Floor weg, Bann aufgehoben), obwohl
  // app.js sie seit 95 als gesetzt liest. Nur Schreibweise angleichen.
  // 97/5162: '+2'/'2e0'/'1.00' ist gesetzt wie app.js strictFlag -
  // vorher wurde is_admin/is_banned/admin_mode damit hier auf 0
  // normalisiert (Admin/Floor weg, Bann aufgehoben, Modus aus).
  const flagPos=(c)=>{const t=`lower(trim(CAST(COALESCE(${c},'') AS TEXT)))`;
    return `(typeof(${c}) IN ('integer','real') AND ${c}>0
    OR ${t} IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
    OR ((${t} GLOB '[0-9]*' OR ${t} GLOB '+[0-9]*')
      AND ${t} NOT GLOB '*[^0-9.+eE-]*' AND ${t} NOT GLOB '*[0-9][+-]*'
      AND ${t} NOT GLOB '*.*.*'
      AND length(${t})-length(replace(${t},'e',''))<=1
      AND CAST(${c} AS REAL)>0))`};
  // 97/5161: Haupt-Admin-Name jede Schreibweise (Vollbreite der
  // Buchstaben von mrflammenfurz, Zero-Width, Trenner/Leerzeichen).
  const mainName=(()=>{let e=`CAST(COALESCE(username,'') AS TEXT)`;
    for(const cp of [8203,8204,8205,8206,8207,8288,65279])e=`replace(${e},char(${cp}),'')`;
    for(const ch of 'mrflaenuz'){const i=ch.charCodeAt(0)-97;
      e=`replace(${e},'${String.fromCharCode(0xff41+i)}','${ch}')`;
      e=`replace(${e},'${String.fromCharCode(0xff21+i)}','${ch}')`;}
    for(const sep of [' ','.','_','-','＿','－','．'])e=`replace(${e},'${sep}','')`;
    return `lower(trim(${e}))`})();
  const roleText=`trim(lower(trim(COALESCE(role,''))),'._- ')`;
  const roleNum=(n)=>`((${roleText} GLOB '[0-9]*' OR ${roleText} GLOB '+[0-9]*')
    AND ${roleText} NOT GLOB '*[^0-9.+]*' AND ${roleText} NOT GLOB '*.*.*'
    AND CAST(role AS REAL)=${n})`;
  const superRole=`(${roleText} IN ('superadmin','super-admin','super_admin','super admin','administrator','hauptadmin','haupt-admin','haupt_admin','mainadmin','main_admin','main-admin') OR ${roleNum(3)})`;
  const adminRole=`(${roleText} IN ('admin') OR ${roleNum(2)})`;
  const mainPred=`(${mainName}='mrflammenfurz' AND (${flagPos('is_main_admin')} OR ${flagPos('is_admin')} OR ${superRole} OR ${adminRole}))`;
  const roleCase=`CASE
      WHEN ${mainName}='mrflammenfurz' AND ${superRole} THEN 'superadmin'
      WHEN ${mainName}='mrflammenfurz' AND ${adminRole} THEN 'admin'
      WHEN ${roleText} IN ('mod','moderator') OR ${roleNum(1)} THEN 'moderator'
      WHEN ${roleText} IN ('user','') OR ${roleNum(0)} THEN 'user'
      WHEN ${mainName}<>'mrflammenfurz' AND (${superRole} OR ${adminRole}) THEN 'moderator'
      ELSE role END`;
  for(const sql of [
   // Rang kanonisch; fremdes DB-Admin max Moderator (auch in der
   // DB), Haupt-Admin-Aliase auf superadmin. Nicht-ASCII-Username
   // (Vollbreite-Variante) nie kappen - app.js entscheidet (NFKC).
   `UPDATE users SET role=${roleCase} WHERE role IS NULL OR role<>${roleCase}`,
   `UPDATE users SET is_admin=CASE WHEN ${flagPos('is_admin')} THEN 1 ELSE 0 END WHERE typeof(is_admin)<>'integer' OR is_admin NOT IN (0,1)`,
   `UPDATE users SET is_main_admin=CASE WHEN ${flagPos('is_main_admin')} THEN 1 ELSE 0 END WHERE typeof(is_main_admin)<>'integer' OR is_main_admin NOT IN (0,1)`,
   `UPDATE users SET is_banned=CASE WHEN ${flagPos('is_banned')} THEN 1 ELSE 0 END WHERE typeof(is_banned)<>'integer' OR is_banned NOT IN (0,1)`,
   `UPDATE users SET admin_mode=CASE WHEN admin_mode IS NULL OR trim(CAST(admin_mode AS TEXT))='' THEN 1 WHEN ${flagPos('admin_mode')} THEN 1 ELSE 0 END WHERE typeof(admin_mode)<>'integer' OR admin_mode NOT IN (0,1)`,
   `INSERT OR IGNORE INTO wallets(user_id,coins,diamonds,updated_at) SELECT id,6711409396,55500000000,datetime('now') FROM users WHERE ${mainPred}`,
   `UPDATE wallets SET coins=MAX(CASE WHEN typeof(coins) IN ('integer','real') THEN coins ELSE COALESCE(CAST(coins AS REAL),0) END,6711409396),diamonds=MAX(CASE WHEN typeof(diamonds) IN ('integer','real') THEN diamonds ELSE COALESCE(CAST(diamonds AS REAL),0) END,55500000000),updated_at=datetime('now') WHERE user_id IN (SELECT id FROM users WHERE ${mainPred}) AND (typeof(coins) NOT IN ('integer','real') OR coins<6711409396 OR typeof(diamonds) NOT IN ('integer','real') OR diamonds<55500000000)`,
  ]){try{await env.DB.prepare(sql).run()}catch(e){console.error('router compat normalize',e&&e.message)}}
  // Snapshot 86: Echte DB-Probe - nur wenn sie scheitert, ist die
  // Datenbank wirklich nicht erreichbar (ehrlich 503 oben).
  await env.DB.prepare('SELECT 1 AS ok').first();
  // 92/4669: Kern-Schema wirklich proben - fehlende users-Tabelle/
  // Spalten endeten sonst je Handler mit 500 statt ehrlich 503.
  // Gesunde DB bleibt unveraendert ok (kein falscher DB-Fehler).
  await env.DB.prepare('SELECT id,username,email,password_hash,birthdate,email_verified_at,role,is_admin,is_main_admin,admin_mode FROM users LIMIT 0').first();
  await env.DB.prepare('SELECT id,user_id,token_hash,expires_at FROM sessions LIMIT 0').first();
  await env.DB.prepare('SELECT user_id,coins,diamonds FROM wallets LIMIT 0').first();
  await env.DB.prepare('SELECT user_id,account_visibility,show_city,show_distance FROM profiles LIMIT 0').first();
}
// Snapshot 90 (4475): Koordinaten nie in Antworten - explizite
// Schluessel rekursiv raus, Koordinatenpaare in Texten redigiert
// (Stadt/grobe Entfernung bleiben). Exportiert fuer Mock-Tests.
const COORD_KEYS=new Set(['latitude','longitude','lat','lon','lng','latlng','lat_lon','coarse_lat','coarse_lon','exact_lat','exact_lon','exact_latitude','exact_longitude','gps_lat','gps_lon','gps_latitude','gps_longitude','coords','coordinates','latlon','lonlat','lat_long','long_lat']); // 95: latlon/lonlat
// 92/4670: Token-Schluessel (center_lat, exactLatitude, gps,
// geolocation) statt nur exakter Namen; 'platform'/'relation'
// bleiben (Token, kein Teilstring). Paare auch mit Leerzeichen,
// beschriftete Einzelwerte (lat: 52.52) ebenfalls raus.
const COORD_TOKENS=new Set(['lat','latitude','lon','lng','longitude','coords','coordinate','coordinates','gps','geolocation','latlng','latlon','lonlat','geo','breitengrad','laengengrad','längengrad','latdeg','londeg','standort']); // 93/95+96/5068 DE
const isCoordKey=(k)=>COORD_KEYS.has(k.toLowerCase())
  ||k.replace(/([a-z0-9])([A-Z])/g,'$1_$2').toLowerCase().split(/[^a-z0-9]+/)
    .some(t=>COORD_TOKENS.has(t));
const isCoordArray=(v)=>Array.isArray(v)&&(v.length===2||v.length===3)
  &&v.every(x=>typeof x==='number'&&Number.isFinite(x))
  &&((Math.abs(v[0])<=90&&Math.abs(v[1])<=180)
     ||(Math.abs(v[0])<=180&&Math.abs(v[1])<=90));
// 93: verschachteltes Paar nur mit Dezimalen (Spiel-Brett [3,4] bleibt)
// 95: auch GeoJSON-3er [lon,lat,hoehe] und Top-Level-Paar.
const isDecimalCoordArray=(v)=>isCoordArray(v)
  &&!Number.isInteger(v[0])&&!Number.isInteger(v[1]);
const LOCATION_KEYS=new Set(['location','center','point','geo','position','coordinates','coords','geo_point','geopoint','latlng','lat_lon','standort','ort','adresse','address']); // 96/5068
const AMBIG_COORD_KEYS=new Set(['breite','laenge','länge','long','ort','standort']); // nur Zahlenwert
const isCoordObject=(v)=>!!v&&typeof v==='object'&&!Array.isArray(v)
  &&((typeof v.x==='number'&&typeof v.y==='number'
      &&!Number.isInteger(v.x)&&!Number.isInteger(v.y)
      &&Math.abs(v.x)<=90&&Math.abs(v.y)<=180)
     ||Object.keys(v).some(k=>isCoordKey(k)));
const COORD_PAIR=/-?\d{1,3}[.,]\d{2,}(?:\s*[,;/]\s*|\s+)-?\d{1,3}[.,]\d{2,}/g;
const COORD_PAIR1=/-?\d{1,3}[.,]\d+\s*[,;]\s*-?\d{1,3}[.,]\d+/g; // 96/5068 52.5, 13.4
const COORD_NE=/\b[NS]\s*-?\d{1,3}[.,]\d+\s*[, ]\s*[EW]\s*-?\d{1,3}[.,]\d+|\b-?\d{1,3}[.,]\d+\s*[NS]\b\s*[, ]\s*-?\d{1,3}[.,]\d+\s*[EW]\b/gi; // 96/5068 N52.52 E13.40
const COORD_LABELED=/\b(?:lat|latitude|lon|lng|longitude|gps|breitengrad|längengrad|laengengrad|breite|länge|laenge)\b\s*[:=]?\s*-?\d{1,3}(?:[.,]\d+)?/gi; // 95: Breite/Laenge
const COORD_DMS=/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′]?(?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?\s*[NSEW]\b/gi;
const COORD_DEGREE=/\b-?\d{1,3}[.,]\d{2,}\s*°\s*[NSEW]\b/gi; // 95: 52.52° N
const COORD_GEO_URI=/\bgeo:\s*-?\d+(?:[.,]\d+)?\s*[,;]\s*-?\d+(?:[.,]\d+)?[^\s]*/gi;
const COORD_PLUS=/\b[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}\b/gi;
export function scrubCoordinates(value){
 if(Array.isArray(value)){
   if(isDecimalCoordArray(value))return '[Standort entfernt]';
   return value.map(v=>
     isDecimalCoordArray(v)?'[Standort entfernt]':scrubCoordinates(v));}
 if(value&&typeof value==='object'){
   const out={};
   for(const [k,v] of Object.entries(value)){
     const lk=k.replace(/([a-z0-9])([A-Z])/g,'$1_$2').toLowerCase();
     // 95: Geo-/GPS-Flags (boolean) und Spiel-Brett-center
     // [3,4] bleiben, echte Koordinatenwerte fallen raus.
     const coordKey=(isCoordKey(k)||AMBIG_COORD_KEYS.has(lk))
       &&typeof v!=='boolean'
       &&(!AMBIG_COORD_KEYS.has(lk)||typeof v==='number'||isCoordObject(v)||isCoordArray(v));
     const locVal=LOCATION_KEYS.has(lk)
       &&(isDecimalCoordArray(v)||isCoordObject(v)
          ||((lk==='standort'||lk==='ort')&&(isCoordArray(v)
             ||(v&&typeof v==='object'&&typeof v.x==='number'&&typeof v.y==='number'
                &&Math.abs(v.x)<=90&&Math.abs(v.y)<=180))));
     const keyIsPair=/^-?\d{1,3}[.,]\d+\s*[,;]\s*-?\d{1,3}[.,]\d+$/.test(k.trim());
     if(!coordKey&&!locVal&&!keyIsPair)out[k]=scrubCoordinates(v);}
   return out;}
 if(typeof value==='string')return value
   .replace(COORD_GEO_URI,'[Standort entfernt]')
   .replace(COORD_PLUS,'[Standort entfernt]')
   .replace(COORD_DMS,'[Standort entfernt]')
   .replace(COORD_DEGREE,'[Standort entfernt]')
   .replace(COORD_LABELED,'[Standort entfernt]')
   .replace(COORD_NE,'[Standort entfernt]') // 96/5068
   .replace(COORD_PAIR,'[Standort entfernt]')
   .replace(COORD_PAIR1,'[Standort entfernt]'); // 96/5068
 return value;}
async function scrubJsonResponse(response){
 const type=(response.headers.get('content-type')||'').toLowerCase();
 if(!type.includes('application/json')||!response.body)return response;
 try{
   const data=await response.clone().json();
   const headers=new Headers(response.headers);
   headers.delete('content-length');
   return new Response(JSON.stringify(scrubCoordinates(data)),
     {status:response.status,statusText:response.statusText,headers});
 }catch(e){return response;}}
export async function handleRequest(request,env){
 const errJson=(status,code,error)=>new Response(JSON.stringify({ok:false,code,error}),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer','x-frame-options':'DENY'}});
 // Snapshot 58 (KI8, 1278): fehlendes env ehrlich 503 statt 500
 // (env.DB auf undefined), und HEAD ehrlich wie GET ohne Body -
 // vorher lief HEAD in Legacy-CSRF-403 bzw. 405-Mix je nach Pfad.
 env=env||{};
 try{
  // Snapshot 49: doppelte Slashes normalisieren (/api//live war 404,
  // obwohl /api/live geht); Legacy normalisiert seinen Pfad gleich.
  const path=new URL(request.url).pathname.replace(/^\/api\/?/i,'').replace(/\/{2,}/g,'/').replace(/^\/+|\/+$/g,'').toLowerCase(); // 96/5061 jede Schreibweise (Legacy liest Original-Request)
  // Snapshot 88 (KI7, 4261): Methoden-Allowlist zentral. OPTIONS/
  // TRACE u. a. ehrlich 405 ohne CORS-Freigabe (nur Same-Origin-App)
  // statt je nach Handler 403/404/500-Mix. HEAD nur auf Health:
  // vorher fuehrte HEAD jeden GET-Handler aus - auch GETs mit
  // Nebenwirkung (z. B. Merkliste-Aufraeumen) - Erfolg ohne Body.
  const method=request.method.toUpperCase();
  if(!['GET','POST','PUT','PATCH','DELETE','HEAD'].includes(method))
    return errJson(405,'method_not_allowed','Methode nicht erlaubt.');
  if(method==='HEAD'){
    if(path!=='health') return errJson(405,'method_not_allowed','Methode nicht erlaubt.');
    const getRes=await handleRequest(new Request(request,{method:'GET'}),env);
    return new Response(null,{status:getRes.status,headers:getRes.headers});
  }
  // Snapshot 48: ohne DB ehrlich 503 statt 500/401-Raten in den
  // Unter-Handlern. Health antwortet selbst ehrlich (db:false, 503).
  // Snapshot 52 (KI7): Health + location-info brauchen keine DB
  // (Legacy: nur eigene Cloudflare-Stadt) - ehrlich antworten statt 503.
  // Snapshot 50: Upload ehrlich deaktiviert, direkt im Router -
  // vorher fiel GET /api/upload bzw. POST /api/media/* ins Legacy
  // und antwortete generisch 404 statt 503 upload_disabled.
  // (GET media/* bleibt Legacy-404, videos/*-Aktionen bleiben echt.)
  // Snapshot 91 (KI10, 4595): vor der DB-Pruefung - ohne DB kam
  // sonst generisch temporarily_unavailable statt upload_disabled.
  if(path==='upload'||(path.startsWith('media/')&&!['GET','HEAD'].includes(request.method.toUpperCase())))
    return errJson(503,'upload_disabled','Video-Upload wurde entfernt. Nutze den YouTube-Bereich (YT) zum Ansehen und Merken von YouTube-Videos.');
  // 93/4776: Standort-Segment ueberall ausser dating/* (Swipe)
  // ist allgemein verboten - auch me/profile/location,
  // users/<id>/location, live/location, location/delete.
  // nearby/dating/discover bleiben Dating-Swipe mit Legacy-Gate.
  const locPath=path.replace(/_/g,'-'); // 96/5069 my_location=user-location
  const GENERAL_LOCATION=new Set(['location','location-info','me/location','me/location-info','profile/location','users/location','location/update','geolocation','gps','coordinates','geo','standort','geo-location','my-location','locationinfo','position','ort','gps-position','user-location','adresse']); // 92/4670, 95+96 Varianten
  const isGeneralLocation=GENERAL_LOCATION.has(locPath)
    ||(!locPath.startsWith('dating/')
       &&/(^|\/)(location|location-info|locationinfo|geo-location|my-location|user-location|gps-position|standort|geolocation|coordinates|gps|position|ort)(\/|$)/.test(locPath));
  if(!env.DB&&path!=='health'&&!isGeneralLocation) return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.'); // 88/4262: kein DB-Wortlaut an Nutzer, Health=Diagnose
  // Snapshot 90 (4473): Automatischer/allgemeiner Standort nur
  // fuer Dating-Swipe (dating/location, dating/discover, nearby
  // mit Dating-Gate im Legacy) - nicht fuer alle Nutzer/Konten.
  if(isGeneralLocation)
    return errJson(410,'dating_location_only','Standort gibt es nur grob im Dating (Swipe), nicht allgemein. Es wurde nichts gespeichert oder gezeigt.');
  // Health bleibt auch bei kaputtem DDL/DB ehrlich (db:false, 503),
  // statt vorher im Compat-Lauf mit 500 zu enden.
  if(path==='health'){
    // 97/5165: heilbare DB erst heilen (Compat), sonst falscher
    // DB-Fehler bei ok Login. Echter Ausfall: Compat wirft, App-
    // Health meldet dann ehrlich db:false/503.
    if(env.DB){try{await ensureCompat(env)}catch(e){console.error('router health compat',e&&e.message)}}
    const hr=await handleNew(request,env); // 88/4270 Header auch Health
    const hh=new Headers(hr.headers);
    if(!hh.has('x-content-type-options'))hh.set('x-content-type-options','nosniff');
    if(!hh.has('referrer-policy'))hh.set('referrer-policy','no-referrer');
    if(!hh.has('x-frame-options'))hh.set('x-frame-options','DENY');
    if(!hh.has('cache-control'))hh.set('cache-control','no-store');
    return new Response(hr.body,{status:hr.status,statusText:hr.statusText,headers:hh});}
  // Snapshot 54 (KI8): DB verbunden, aber DDL/Compat schlaegt fehl
  // (DB down/gesperrt) = ehrlich 503 statt generisch 500.
  // 93 Login-Prioritaet (Hats-Screenshot 'Gerade nicht moeglich'
  // bei Anmeldung, Health ok): Compat-Probe darf den Eintritt
  // (Login/Registrierung/Bestaetigung/Reset/Social) nie komplett
  // blockieren. Handler pruefen selbst ehrlich + heilen Kern-
  // Tabellen; nur andere Routen bekommen ehrlich 503.
  // 95/4979: me = Session-Probe beim Start (Ladebalken/Login-
  // Eintritt), me/moderation* = Einspruch Gesperrter - Compat-/
  // Gate-Fehler darf beides nicht komplett blockieren.
  const ENTRY_PATHS=new Set(['login','register','verify-email','resend-verification','password-reset/request','password-reset/confirm','password-reset/confirm-page','logout','logout-all','me','me/moderation','me/moderation/appeal','me/moderation/ack']);
  // 93 100x-Pruefung: auth/social auch exakt (ohne Slash) und
  // Logout als Ausgang - Compat-/Gate-Fehler darf niemanden in
  // der Sitzung einsperren. Login-Bypass selbst unveraendert.
  const isEntry=ENTRY_PATHS.has(path)||path==='auth/social'||path.startsWith('auth/social/');
  try{await ensureCompat(env);}
  catch(e){await new Promise(r=>setTimeout(r,250));
   try{await ensureCompat(env);}
   catch(e2){console.error('router compat',e2&&e2.message);
    if(!isEntry)
    return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');}}
  // Snapshot 55 (KI8): Gate-Fehler (DB weg) ehrlich 503 statt 500;
  // Unter-Handler muessen eine Response liefern, sonst JSON-500
  // statt Absturz/leerer Antwort beim Frontend.
  let gate;
  try{gate=await suspensionGate(request,env,path);}
  catch(e){ // Snapshot 86: einmal erneut versuchen statt falschem DB-Fehler bei kurzem D1-Aussetzer.
    await new Promise(r=>setTimeout(r,250));
    try{gate=await suspensionGate(request,env,path);}
    catch(e2){console.error('router gate',e2&&e2.message);
    if(!isEntry)
    return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');
    gate=null;}}
  if(gate) return gate;
  // Snapshot 77 (KI8, 3174): youtube/check|saved video_id strikt Text.
  // moderation.js idOk() testet per Regex - ['dQw4w9WgXcQ'] wurde per
  // Array->String-Koerzierung akzeptiert und endete beim Binden in
  // youtube_saved mit 500 statt ehrlich 400. Guard hier im Router
  // (Defense in Depth, Body nur als Clone lesen, Original bleibt fuer
  // moderation.js; kaputtes/fehlendes JSON meldet moderation.js selbst).
  if(request.method.toUpperCase()==='POST'&&(path==='youtube/check'||path==='youtube/saved')){
    try{
      const raw=await request.clone().text();
      if(raw.trim()&&raw.length<=16384){
        const parsed=JSON.parse(raw);
        if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed)
           &&'video_id' in parsed&&typeof parsed.video_id!=='string')
          return errJson(400,'video_invalid','Kein gültiges YouTube-Video.');
      }
    }catch(e){/* moderation.js meldet invalid_json/413 selbst */}
  }
  let response;
  if(path==='youtube'||path.startsWith('youtube/')||path.startsWith('admin/moderation')||path.startsWith('me/moderation')||path==='moderation/check-text') response=await handleModeration(request,env,path);
  else if(/^games\/(\d+\/voice|voice\/)/.test(path)||/^game-rooms\/\d+\/voice/.test(path)) response=await handleGameVoice(request,env,path); // Snapshot 89
  else if(path==='chat-rooms'||path.startsWith('chat-rooms/')) response=await handleChatRooms(request,env,path);
  else if(LEGACY_EXACT.has(path)||LEGACY_ADMIN_EXACT.has(path)||LEGACY_PREFIX.some(p=>path.startsWith(p))) response=await handleLegacy({request,env});
  else response=await handleNew(request,env);
  if(!(response instanceof Response)){console.error('router: handler returned no Response',path);
    return errJson(500,'internal_error','Gerade ist etwas schiefgelaufen. Bitte erneut versuchen.');}
  // Snapshot 88 (KI7, 4270): Security-Header zentral fuer JEDE
  // API-Antwort; vorhandene Werte (Bild-Cache, CSP, Set-Cookie) bleiben.
  const headers=new Headers(response.headers);
  if(!headers.has('x-content-type-options'))headers.set('x-content-type-options','nosniff');
  if(!headers.has('referrer-policy'))headers.set('referrer-policy','no-referrer');
  if(!headers.has('x-frame-options'))headers.set('x-frame-options','DENY');
  if(!headers.has('cache-control'))headers.set('cache-control','no-store');
  return scrubJsonResponse(new Response(response.body,{status:response.status,statusText:response.statusText,headers}));
 }catch(e){
  // Snapshot 55 (KI8): Body-Fehler aus legacy.js ehrlich durchreichen.
  if(e&&e.code==='body_too_large') return errJson(413,'body_too_large','Anfrage zu groß.');
  if(e&&e.code==='invalid_json') return errJson(400,'invalid_json','Ungültige Anfrage.');
  if(e&&e.code==='unsupported_media_type') return errJson(415,'unsupported_media_type','Bitte JSON senden.'); // Snapshot 60 (KI8, 1475)
  // 97/5167: DB-Fehler ehrlich 503 statt generisch 500.
  if(/D1_ERROR|database is locked|no such table|no such column|SQLITE|readonly database|database disk image/i.test(String(e&&e.message||''))){
    console.error('router db',e&&e.message);
    return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');}
  console.error('router',e&&e.message);
  return errJson(500,'internal_error','Gerade ist etwas schiefgelaufen. Bitte erneut versuchen.');}
}
