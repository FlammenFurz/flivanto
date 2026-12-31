// Legacy Live/Freunde/Posteingang/Dating API, übernommen aus der bisherigen Flivanto-API.
// Snapshot 43 (KI2): Dating-Bio wird serverseitig moderiert (moderation.js,
// Kontext 'dating') statt nur per Client-check-text - direkter API-Aufruf
// darf die Moderation nicht umgehen. moderation.js importiert nichts von
// hier, also kein Zyklus.
import { moderate, ensureModeration } from './moderation.js';
function responseHeaders(base,extraHeaders={}){const headers=new Headers(base);if(extraHeaders instanceof Headers){for(const [k,v] of extraHeaders.entries())headers.append(k,v)}else{for(const [k,v] of Object.entries(extraHeaders))headers.set(k,v)}return headers}
function json(data,status=200,extraHeaders={}){return new Response(JSON.stringify(data),{status,headers:responseHeaders({'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'},extraHeaders)})}
function html(body,status=200,extraHeaders={}){return new Response(body,{status,headers:responseHeaders({'content-type':'text/html; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff'},extraHeaders)})}
async function sha256(text){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function randomToken(){const a=new Uint8Array(32);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
// --- Echte Server-Sessions (Runde 5) ---
// Token nur als HttpOnly-Cookie, in der DB steht nur der SHA-256-Hash.
// Identitaet kommt ausschliesslich aus der Session, nie aus Client-IDs.
const SESSION_COOKIE='__Host-flivanto_session';
const SESSION_MAX_AGE=30*24*60*60; // 30 Tage, passend zu expires_at
let sessionsTableReady=false;
async function ensureSessionsTable(env){
  if(sessionsTableReady)return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS sessions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
  await env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id)').run();
  sessionsTableReady=true;
}
function sessionCookieName(url){return url.protocol==='https:'?SESSION_COOKIE:'flivanto_session'}
function cookieValue(request,name){const raw=request.headers.get('cookie')||'';for(const part of raw.split(';')){const i=part.indexOf('=');if(i>0&&part.slice(0,i).trim()===name)return part.slice(i+1).trim()}return null}
function isLocalhostUrl(url){return url.hostname==='localhost'||url.hostname==='127.0.0.1'||url.hostname==='[::1]'}
function sessionToken(request){
  // Runde 21 (P1-4): Auf HTTPS wird nur das __Host--Cookie akzeptiert.
  // Ein unpraefixiertes Cookie koennte eine Subdomain fuer die
  // Parent-Domain setzen (Session-Fixation). Plain-Name nur noch fuer
  // lokales HTTP-Dev auf localhost, nie in Produktion.
  let url;try{url=new URL(request.url)}catch(e){return null}
  const token=url.protocol==='https:'?cookieValue(request,SESSION_COOKIE)
    :(url.protocol==='http:'&&isLocalhostUrl(url)?cookieValue(request,'flivanto_session'):null);
  // Snapshot 49: echtes Token ist 43 (app.js) oder 64 (legacy) Zeichen
  // - Riesen-/Fremd-Cookies gar nicht erst hashen (wie app.js).
  return token&&/^[A-Za-z0-9_-]{20,100}$/.test(token)?token:null;
}
async function createSession(env,userId,request){
  // Defense-in-Depth (Runde 21, P1-8): createSession prueft selbst,
  // statt jedem Aufrufer zu vertrauen. Gesperrt, E-Mail unverifiziert
  // oder Alter ausserhalb 18-120 (Europe/Berlin, Altbestand ohne
  // gueltiges Geburtsdatum) bekommt keine Session - auch nicht ueber
  // einen kuenftigen Aufrufer ohne eigene Pruefung.
  let user=null;
  try{user=await env.DB.prepare('SELECT is_banned,email_verified_at,birthdate,deactivated_at FROM users WHERE id=?').bind(userId).first()}
  catch(e){user=await env.DB.prepare('SELECT is_banned,email_verified_at,NULL AS birthdate FROM users WHERE id=?').bind(userId).first()}
  const age=user?ageFromBirthdate(user.birthdate):null;
  if(!user||user.is_banned||!user.email_verified_at||age===null||age<18){
    const err=new Error('session_not_eligible');err.code='session_not_eligible';throw err;
  }
  await ensureSessionsTable(env);await ensureSearchBuildTables(env);
  if(user.deactivated_at)await env.DB.prepare('UPDATE users SET deactivated_at=NULL WHERE id=?').bind(userId).run();
  const token=randomToken();
  await env.DB.prepare("INSERT INTO sessions (user_id,token_hash,expires_at,user_agent,last_seen_at) VALUES (?,?,datetime('now','+30 days'),?,CURRENT_TIMESTAMP)").bind(userId,await sha256(token),request?String(request.headers.get('user-agent')||'').slice(0,300):null).run();
  return token;
}
function sessionSetCookie(url,token){const secure=url.protocol==='https:'?'; Secure':'';return `${sessionCookieName(url)}=${token}; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE}`}
function sessionClearCookie(url){const secure=url.protocol==='https:'?'; Secure':'';return `${sessionCookieName(url)}=; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=0`}
async function getSessionUser(request,env){
  const token=sessionToken(request);if(!token)return null;
  await ensureSessionsTable(env);
  const tokenHash=await sha256(token);
  let user=null;
  try{user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,u.birthdate,u.role,u.is_main_admin,u.deactivated_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND replace(s.expires_at,'T',' ')>datetime('now')`).bind(tokenHash).first()}
  catch(e){try{user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,u.birthdate,NULL AS role,NULL AS is_main_admin,NULL AS deactivated_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND replace(s.expires_at,'T',' ')>datetime('now')`).bind(tokenHash).first()}catch(e2){user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,NULL AS birthdate,NULL AS role,NULL AS is_main_admin,NULL AS deactivated_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND replace(s.expires_at,'T',' ')>datetime('now')`).bind(tokenHash).first()}}
  if(!user)return null;
  if(!user.email_verified_at||user.deactivated_at)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(tokenHash).run(); // Snapshot50: Gebannte behalten Sitzung nur fuer Einspruch, Gate blockiert Rest
  else{try{await ensureSearchBuildTables(env);await env.DB.prepare("UPDATE sessions SET last_seen_at=CURRENT_TIMESTAMP WHERE token_hash=? AND (last_seen_at IS NULL OR last_seen_at<=datetime('now','-5 minutes'))").bind(tokenHash).run()}catch(e){}}
  return user;
}
async function requireUser(request,env){
  const user=await getSessionUser(request,env);
  if(!user)return {error:json({ok:false,error:'Bitte zuerst anmelden'},401)};
  if(user.is_banned)return {error:json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt'},403)};
  if(!user.email_verified_at)return {error:json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse.'},403)};
  if(user.deactivated_at)return {error:json({ok:false,code:'deactivated',error:'Dieses Konto ist deaktiviert.'},403)};
  return {user};
}
async function requireAdmin(request,env){
  // Admin nur mit Admin-Rang UND wie alle anderen: Session, E-Mail
  // bestaetigt, nicht gesperrt und Alter 18-120 nach Europe/Berlin
  // (requireAdult/ageFromBirthdate, fail-closed bei fehlendem oder
  // ungueltigem Geburtstag). Kein Admin-Sonderweg am Alterscheck vorbei.
  const auth=await requireAdult(request,env);
  if(auth.error)return auth;
  if(roleRank(effectiveRole(auth.user))<roleRank('admin'))return {error:json({ok:false,error:'Route nicht gefunden'},404)};
  return auth;
}
async function requireModerator(request,env){
  const auth=await requireAdult(request,env);
  if(auth.error)return auth;
  if(roleRank(effectiveRole(auth.user))<roleRank('moderator'))return {error:json({ok:false,error:'Route nicht gefunden'},404)};
  return auth;
}
function csrfOk(request,url){
  const origin=request.headers.get('origin');
  if(origin&&origin!==url.origin)return false;
  return request.headers.get('sec-fetch-site')!=='cross-site';
}
// Haupt-Admin (Runde 22): MrFlammenfurz hat alle Admin-Rechte. Der Name
// allein vergibt nichts: is_admin kommt nur aus der DB (Betreiber-
// Migration migration-round22-account-shop.sql, nur fuer das bereits
// bestehende, E-Mail-bestaetigte Konto). Kein Auto-Admin bei Registrierung.
const MAIN_ADMIN_USERNAME='mrflammenfurz';
// Einheitlich mit app.js/moderation.js (Snapshot 42): Haupt-Admin ist
// is_main_admin=1 ODER (MrFlammenfurz UND Admin-Flag ODER Admin-Rang).
// Nur Flag zu pruefen liess einen Rang-Haupt-Admin am Wallet-Floor vorbei.
const isMainAdmin=u=>!!u&&((u.is_main_admin===1||u.is_main_admin===true)||(typeof u.username==='string'&&u.username.toLowerCase()===MAIN_ADMIN_USERNAME&&(!!u.is_admin||u.role==='admin'||u.role==='superadmin')));
const ADMIN_ROLES=['user','moderator','admin','superadmin'];
function effectiveRole(u){
  if(isMainAdmin(u))return 'superadmin';
  const r=u&&ADMIN_ROLES.includes(u.role)?u.role:'user';
  // is_admin-Flag = mind. admin (wie app.js/moderation.js), auch wenn
  // die role-Spalte noch auf 'user'/'moderator' steht.
  return u&&u.is_admin&&roleRank(r)<roleRank('admin')?'admin':r;
}
function roleRank(role){return Math.max(0,ADMIN_ROLES.indexOf(role))}
function selfUser(u){const rank=roleRank(effectiveRole(u));return {id:u.id,username:u.username,display_name:u.display_name,email:u.email,city:u.city??null,email_verified:true,capabilities:{moderation:rank>=1,admin_panel:rank>=2}}}
// Stadt-Sichtbarkeit (Runde 16): Opt-in ist nur der ausdruecklich gespeicherte
// Wert 1 (bzw. echtes true). NULL/fehlend/0/2/'1' heisst privat (Default AUS).
// selfUser geht nur an den Inhaber selbst (me/Login/Social-Complete)
// und enthaelt keine Rang-Flags, nur Capabilities fuer die UI. Rang
// erscheint nie in
// Profil/Feed/Dating/Chat anderer Nutzer und es gibt kein Admin-Badge;
// Fremde bekommen die Stadt nur ueber Feed/Dating/Nearby mit show_city=1.
const isOptIn=v=>v===1||v===true;
// Konfiguration (Runde 21, P1-4/P1-6): Secret-/Config-Werte werden
// getrimmt verwendet (ein Wert mit Leerzeichen aktiviert nichts halb).
// APP_ORIGIN ist die kanonische HTTPS-Origin der App; Social Login ist
// nur mit gesetzter APP_ORIGIN + E-Mail-Versand + Anbieter-Secrets aktiv,
// Redirect-URI und E-Mail-Links kommen dann nur aus dieser Origin,
// nie aus dem Request-Host (keine Token-Links auf Preview-Domains).
function envValue(env,name){const v=env?env[name]:null;return typeof v==='string'&&v.trim()?v.trim():null}
function emailConfigured(env){return !!((envValue(env,'RESEND_API_KEY')||envValue(env,'BREVO_API_KEY'))&&envValue(env,'EMAIL_FROM'))}
function canonicalAppOrigin(env){
  const raw=envValue(env,'APP_ORIGIN');if(!raw)return null;
  try{
    const u=new URL(raw);
    if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)return null;
    if(u.pathname!=='/'&&u.pathname!=='')return null;
    return u.origin;
  }catch(e){return null}
}
function emailLinkOrigin(env,url){return canonicalAppOrigin(env)||url.origin}

// --- Dating / Match / Chat (Runde 6, Session-Basis) ---
// Regeln: Actor immer aus der Session; Chat nur nach gegenseitigem Match;
// nur E-Mail-verifizierte ab 18; Dating nur mit Opt-in; Standort nur grob
// (0,05-Grad-Raster, ca. 5 km), exakte Koordinaten werden nie ausgegeben;
// Blockieren/Melden/Rate-Limits serverseitig; Shop bleibt deaktiviert.
let datingTablesReady=false;
let datingProfileColumns=new Set();
async function ensureDatingTables(env){
  if(datingTablesReady)return;
  const creates=[
    'CREATE TABLE IF NOT EXISTS profiles (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,looking_for TEXT,interests TEXT,is_visible INTEGER NOT NULL DEFAULT 0)',
    'CREATE TABLE IF NOT EXISTS swipes (from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,liked INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY (from_user_id,to_user_id))',
    'CREATE TABLE IF NOT EXISTS matches (id INTEGER PRIMARY KEY AUTOINCREMENT,user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE (user_a_id,user_b_id))',
    'CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,read_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    `CREATE TABLE IF NOT EXISTS blocks (blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY (blocker_id,blocked_id),CHECK (blocker_id<>blocked_id))`,
    `CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT,reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,reported_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,context TEXT NOT NULL,reason TEXT NOT NULL,details TEXT,message_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,resolved_at TEXT,resolved_by INTEGER)`,
    'CREATE TABLE IF NOT EXISTS rate_limit_counters (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,action TEXT NOT NULL,window_start TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY (user_id,action,window_start))',
    `CREATE TABLE IF NOT EXISTS dating_preferences (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,looking_for_gender TEXT NOT NULL DEFAULT 'all',age_min INTEGER NOT NULL DEFAULT 18,age_max INTEGER NOT NULL DEFAULT 120,max_distance_km INTEGER NOT NULL DEFAULT 50,goal TEXT,interests TEXT,smoking TEXT,alcohol TEXT,children TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`
  ];
  for(const sql of creates)await env.DB.prepare(sql).run();
  const wanted={
    profiles:[['gender','TEXT'],['dating_visible','INTEGER NOT NULL DEFAULT 0'],['dating_suspended','INTEGER NOT NULL DEFAULT 0'],['account_visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(account_visibility IN ('public','followers','private'))"],['show_city','INTEGER NOT NULL DEFAULT 0 CHECK(show_city IN (0,1))'],['show_distance','INTEGER NOT NULL DEFAULT 0 CHECK(show_distance IN (0,1))'],['coarse_lat','REAL'],['coarse_lon','REAL'],['last_active_at','TEXT'],['location_updated_at','TEXT'],['dating_profile_created_at','TEXT'],['dating_bio','TEXT'],['dating_photos','TEXT']],
    swipes:[['super_like','INTEGER NOT NULL DEFAULT 0'],['updated_at','TEXT']],
    matches:[['unmatched_at','TEXT'],['unmatched_by','INTEGER']],
    messages:[['client_msg_id','TEXT'],['bubble_design','TEXT']]
  };
  for(const [table,cols] of Object.entries(wanted)){
    const info=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
    const have=new Set((info.results||[]).map(r=>r.name));
    if(table==='profiles')datingProfileColumns=have;
    for(const [name,type] of cols){
      if(!have.has(name)){await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${name} ${type}`).run();have.add(name)}
    }
    if(table==='profiles')datingProfileColumns=have;
  }
  const indexes=[
    'CREATE INDEX IF NOT EXISTS idx_profiles_dating ON profiles(dating_profile_created_at,dating_visible,dating_suspended)',
    'CREATE INDEX IF NOT EXISTS idx_swipes_to ON swipes(to_user_id,liked)',
    'CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id,id)',
    'CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_reports_pair_status ON reports(reporter_id,reported_id,status)',
    'CREATE INDEX IF NOT EXISTS idx_reports_reported_reason ON reports(reported_id,reason,status,created_at)',
    'CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client ON messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL'
  ];
  for(const sql of indexes)await env.DB.prepare(sql).run();
  datingTablesReady=true;
}
// --- Geburtstag / Alter 18-120 (Runde 11) ---
// Stichtag ist immer das Kalenderdatum in Europe/Berlin (CET/CEST), nie UTC
// und nie die Geraete-Zeitzone. 18 gilt ab 00:00 Berlin am 18. Geburtstag,
// 120 bis einschliesslich zum Tag vor dem 121. Geburtstag. Wer am 29.02.
// geboren ist, wird in Nicht-Schaltjahren am 01.03. ein Jahr aelter
// (28.02. noch nicht) - Server, Frontend und SQL-Fenster unten sind darin
// bewusst identisch.
function isLeapYear(year){return year%4===0&&(year%100!==0||year%400===0)}
function daysInMonth(year,month){
  return [31,isLeapYear(year)?29:28,31,30,31,30,31,31,30,31,30,31][month-1]||0;
}
function parseBirthdate(bd){
  // Strikt YYYY-MM-DD als String, echtes Kalenderdatum. Reine Integer-
  // Pruefung statt Date.UTC: kein Rollover (2000-02-30), keine Leerzeichen/
  // Suffixe, und Jahre 0000-0099 werden nicht als 19xx fehlgedeutet.
  if(typeof bd!=='string')return null;
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(bd);if(!m)return null;
  const year=+m[1],month=+m[2],day=+m[3];
  if(month<1||month>12||day<1||day>daysInMonth(year,month))return null;
  return {year,month,day,value:bd};
}
function berlinToday(now=new Date()){
  const parts={};
  new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'})
    .formatToParts(now).forEach(p=>{if(p.type!=='literal')parts[p.type]=+p.value});
  return parts;
}
function rawAgeFromBirthdate(bd,now=new Date()){
  // Ungekapptes Alter (negativ bei Zukunft, >120 moeglich), null nur bei
  // ungueltigem Format/Kalenderdatum. Fuer Fehler-Klassifikation.
  const birth=parseBirthdate(bd);if(!birth)return null;
  const today=berlinToday(now);
  let age=today.year-birth.year;
  if(today.month<birth.month||(today.month===birth.month&&today.day<birth.day))age--;
  return age;
}
function ageFromBirthdate(bd,now=new Date()){
  const age=rawAgeFromBirthdate(bd,now);
  return age!==null&&age>=0&&age<=120?age:null;
}
function validateRegistrationBirthdate(bd,now=new Date()){
  const birth=parseBirthdate(bd);
  if(!birth)return {ok:false,status:400,code:'birthdate_invalid',error:'Bitte einen gültigen Geburtstag eingeben'};
  const age=rawAgeFromBirthdate(bd,now);
  // Strikt formatierte Daten lassen sich als String chronologisch vergleichen.
  if(bd>formatYmd(berlinToday(now)))
    return {ok:false,status:403,code:'birthdate_future',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'};
  if(age<18)return {ok:false,status:403,code:'under_18',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'};
  if(age>120)return {ok:false,status:403,code:'over_120',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'};
  return {ok:true,age,birthdate:birth.value};
}
async function requireAdult(request,env){
  const auth=await requireUser(request,env);if(auth.error)return auth;
  const age=ageFromBirthdate(auth.user.birthdate);
  if(age===null||age<18){
    // Altbestand (Runde 20): fehlendes/ungueltiges Geburtsdatum oder Alter
    // ausserhalb 18-120 (Europe/Berlin, ageFromBirthdate kappt >120 und
    // Zukunft auf null) bekommt keine gueltige Session. Die aktuelle
    // Session wird widerrufen und das Cookie geloescht, statt bis zu
    // 30 Tage als Zombie weiterzuleben; andere Sessions desselben Kontos
    // fallen bei ihrem ersten requireAdult-Aufruf genauso. Abmelden
    // (logout/logout-all) bleibt bewusst ohne Alterscheck moeglich.
    try{
      const token=sessionToken(request);
      if(token)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(token)).run();
    }catch(e){/* Ablehnung bleibt fail-closed, auch wenn das Loeschen scheitert */}
    return {error:json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Mit diesem Konto ist keine Anmeldung möglich.'},403,{'set-cookie':sessionClearCookie(new URL(request.url))})};
  }
  return auth;
}
function formatYmd({year,month,day}){
  return String(year).padStart(4,'0')+'-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0');
}
function shiftYearsClamped(ymd,years){
  // 29.02. -> 28.02., wenn das Zieljahr kein Schaltjahr ist. Das ist fuer
  // die 18er-Grenze korrekt: geboren 2010-02-28 ist am 2028-02-29 schon 18,
  // geboren 2010-03-01 noch 17.
  const year=ymd.year+years;
  return {year,month:ymd.month,day:Math.min(ymd.day,daysInMonth(year,ymd.month))};
}
function addDaysYmd(ymd,days){
  const d=new Date(0);d.setUTCHours(0,0,0,0);
  d.setUTCFullYear(ymd.year,ymd.month-1,ymd.day);
  d.setUTCDate(d.getUTCDate()+days);
  return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()};
}
function birthdateRangeBerlin(now=new Date()){
  // Erlaubtes Geburtsdatums-Fenster fuer Alter 18-120 am Berliner Stichtag:
  // latest = heute-18 Jahre, earliest = heute-121 Jahre + 1 Tag
  // (Bsp. heute 2026-12-30: 1905-12-31 ist 120, 1905-12-30 ist schon 121).
  const today=berlinToday(now);
  return {
    today:formatYmd(today),
    earliest:formatYmd(addDaysYmd(shiftYearsClamped(today,-121),1)),
    latest:formatYmd(shiftYearsClamped(today,-18))
  };
}
function eligibleTarget(alias='u',now=new Date()){
  // SQL-Gate fuer Zielpersonen (Feed/Dating/Swipe/Match/Nearby/Inbox/Chat/
  // Kommentare): nur echte, E-Mail-verifizierte, nicht gesperrte Nutzer mit
  // Alter 18-120 nach Europe/Berlin. Das Fenster wird hier aus dem Berliner
  // Datum berechnet, weil SQLite date('now') UTC ist und keine Zeitzonen
  // kennt; interpoliert werden nur selbst erzeugte, regex-gepruefte
  // Kalenderdaten (kein User-Input), der Alias ist eine feste Whitelist.
  // date(x)=x ist der SQLite-Kalender-Check: Rollover-/Junk-/Leerzeichen-
  // Werte aus Altbestand (2000-02-30, 1999-99-99, ' 1990-01-01', NULL)
  // fallen heraus, BETWEEN auf strikt formatierten Daten ist chronologisch.
  if(!['u','users','lu','fu','cu'].includes(alias))throw new Error('eligibleTarget: unbekannter Alias');
  const {earliest,latest}=birthdateRangeBerlin(now);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(earliest)||!/^\d{4}-\d{2}-\d{2}$/.test(latest))
    throw new Error('eligibleTarget: ungueltiges Datumsfenster');
  return `${alias}.email_verified_at IS NOT NULL AND COALESCE(${alias}.is_banned,0)=0 AND ${alias}.deactivated_at IS NULL
  AND ${alias}.birthdate IS NOT NULL AND date(${alias}.birthdate)=${alias}.birthdate
  AND ${alias}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
}
async function myDatingProfile(env,meId){
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(meId).run();
  return env.DB.prepare('SELECT p.*,u.city AS own_city FROM profiles p JOIN users u ON u.id=p.user_id WHERE p.user_id=?').bind(meId).first();
}
function hasDatingProfile(p){return !!(p&&p.dating_profile_created_at)}
// Snapshot 43 (KI2): users.city (automatisch ermittelt, in myDatingProfile
// als own_city) muss echt gefuellt sein - leer/NULL/nur Leerzeichen heisst
// keine Stadt, also kein Dating, auch wenn show_city=1 und grobe
// Koordinaten aus Altbestand vorhanden sind.
function hasDatingCity(p){return !!(p&&typeof p.own_city==='string'&&p.own_city.trim())}
function hasDatingLocation(p){return !!(p&&isOptIn(p.show_city)&&hasDatingCity(p)&&p.coarse_lat!==null&&p.coarse_lat!==undefined&&p.coarse_lon!==null&&p.coarse_lon!==undefined)}
function datingLocationRequiredError(){return json({ok:false,code:'dating_location_required',error:'Für Dating musst du Standort/Stadt aktivieren. Ohne aktivierte Stadt und groben Standort steht Dating nicht zur Verfügung.'},403)}
function datingProfileRequiredError(){return json({ok:false,code:'dating_profile_required',error:'Dating steht erst zur Verfügung, wenn du dein Dating-Profil selbst erstellt hast.'},403)}
function parseDatingPhotos(v){try{const a=JSON.parse(v||'[]');return Array.isArray(a)?a.filter(x=>isSafeMediaPath(x)).slice(0,6):[]}catch(e){return[]}}
async function requireDatingOptIn(request,env){
  const auth=await requireAdult(request,env);if(auth.error)return auth;
  await ensureDatingTables(env);
  const profile=await myDatingProfile(env,auth.user.id);
  if(!hasDatingProfile(profile))return {error:datingProfileRequiredError()};
  if(profile.account_visibility==='private')
    return {error:json({ok:false,code:'dating_private_account',error:'Mit einem privaten Konto ist Dating nicht nutzbar.'},403)};
  if(profile.dating_suspended)
    return {error:json({ok:false,error:'Dein Dating ist gerade pausiert.',code:'dating_suspended'},403)};
  // users.city nicht leer (Snapshot 43): ohne echte Stadt kein Dating,
  // selbst mit show_city-Opt-in und grobem Standort.
  if(!hasDatingCity(profile))return {error:datingLocationRequiredError()};
  if(!hasDatingLocation(profile))return {error:datingLocationRequiredError()};
  if(!profile.dating_visible)
    return {error:json({ok:false,error:'Aktiviere zuerst Dating in deinem Dating-Profil',code:'dating_not_active'},403)};
  return {user:auth.user,profile};
}
// Snapshot 43 (KI2): Dating-Bio serverseitig moderieren, gleiche Regeln/
// Verwarnungen wie moderation/check-text mit context='dating' (Client-
// Pruefung allein ist umgehbar). Rueckgabe null = erlaubt, sonst fertige
// 403-Antwort im selben Format wie check-text ({error,code,moderation}).
// Haupt-Admin: Inhalt blockiert, nie Verwarnung/Strike (moderation.js).
async function moderateDatingBio(env,user,bio){
  await ensureModeration(env);
  const r=await moderate(env,user,bio,'dating');
  if(r.allowed)return null;
  const cat=r.cls&&r.cls.category==='extremismus'?'rechtsextreme Inhalte'
    :r.cls&&r.cls.category==='csam'?'schwer verbotene Inhalte':'pornografische Inhalte';
  let code='blocked',error=`🚫 Blockiert: ${cat} sind in Flivanto verboten. Die Dating-Bio wurde nicht gespeichert.`;
  if(r.main_admin)error=`🚫 Blockiert: ${cat} sind in Flivanto verboten. Die Dating-Bio wurde nicht gespeichert. (Haupt-Admin: keine Verwarnung, keine Sperre.)`;
  else if(r.permanent){code='permanent_ban';error=`🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten. Einspruch ist in der App möglich.`}
  else if(r.strike){code='strike';error=`🚫 Strike ${r.strike}: Konto gesperrt${r.days?` für ${r.days} Tag${r.days>1?'e':''}`:' dauerhaft'}${r.until?` (bis ${new Date(r.until).toLocaleString('de-DE')})`:''} – 3 Verwarnungen wegen ${cat}. Einspruch ist in der App möglich.`}
  else if(r.warned){code='warning';error=r.deduped
    ?`⚠️ Blockiert: ${cat} sind in Flivanto verboten. Die Dating-Bio wurde nicht gespeichert. Deine Verwarnung ${r.warnings}/3 gilt weiter – bei 3 Verwarnungen gibt es eine Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`
    :`⚠️ Verwarnung ${r.warnings}/3: ${cat} sind in Flivanto verboten. Die Dating-Bio wurde nicht gespeichert. Bei 3 Verwarnungen gibt es eine Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`}
  return json({ok:false,error,code,moderation:r},403);
}
function cleanText(v,max){
  if(typeof v!=='string')return '';
  return v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,'').trim().slice(0,max);
}
// Normalisierung (Runde 13): E-Mail/Benutzername werden getrimmt und
// kleingeschrieben gespeichert und verglichen (lower(...) auch fuer
// Altbestand), damit Max@Mail.de und max@mail.de dasselbe Konto
// sind. Anzeigename: Steuerzeichen raus, Leerzeichen zusammengefasst.
function normalizeEmail(v){return typeof v==='string'?v.trim().toLowerCase():''}
function normalizeUsername(v){return typeof v==='string'?v.trim().toLowerCase():''}
function normalizeDisplayName(v){return cleanText(v,50).replace(/\s+/g,' ')}
function isValidEmail(email){return email.length>=3&&email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
function isValidUsername(username){return username.length>=3&&username.length<=30&&/^[\p{L}\p{N}._-]+$/u.test(username)}

// --- Profil bearbeiten (Runde 15) ---
// Nur eigenes Profil, Identitaet ausschliesslich aus der Session
// (requireAdult: eingeloggt, E-Mail-verifiziert, nicht gesperrt, 18-120
// nach Europe/Berlin). Strikte Allowlist: Stadt (automatisch ermittelt),
// Geburtstag, Benutzername, E-Mail, Rang und alle Fremdfelder werden mit
// 400 abgelehnt statt ignoriert, damit nichts mitgeschmuggelt werden kann.
// Texte werden als reiner Text gespeichert (Steuer-/Bidi-Zeichen raus bzw.
// abgelehnt) und im Frontend nur per textContent/.value ausgegeben (XSS).
// Profilbild: kein Upload (kein Media-Speicher), keine fremden URLs
// (Tracking) - nur eigener /api/media/-Pfad oder dieselbe Adresse als
// https-URL (wird auf den Pfad normalisiert), leer = kein Bild.
const PROFILE_EDITABLE=new Set(['display_name','bio','interests','gender','dating_visible','show_city','show_distance','avatar_url']);
const codePoints=s=>[...s].length;
// Bidi-/Unsichtbar-Zeichen gegen Namens-Spoofing; U+200D (ZWJ, Emoji) bleibt erlaubt.
const BIDI_OR_INVISIBLE=/[\u200B\u200C\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/;
function isSafeMediaPath(v){
  return typeof v==='string'&&v.length>=12&&v.length<=300
    &&/^\/api\/media\/[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(v)
    &&!v.includes('//')&&!v.split('/').includes('..')&&!v.endsWith('/');
}
function safeStoredAvatarUrl(v){return isSafeMediaPath(v)?v:null}
function normalizeAvatarUrl(v,requestUrl){
  if(v===null||(typeof v==='string'&&v.trim()===''))return {ok:true,value:null};
  if(typeof v!=='string'||v.trim().length>300)return {ok:false};
  const raw=v.trim();
  if(isSafeMediaPath(raw))return {ok:true,value:raw};
  try{
    const u=new URL(raw);
    // Nur https auf derselben Adresse wie die App, ohne Zugangsdaten,
    // Query oder Fragment; gespeichert wird nur der eigene Media-Pfad.
    if(u.protocol==='https:'&&requestUrl&&u.host===requestUrl.host
      &&!u.username&&!u.password&&!u.search&&!u.hash&&isSafeMediaPath(u.pathname))
      return {ok:true,value:u.pathname};
  }catch(e){}
  return {ok:false};
}
function normalizeInterests(v){
  if(v===null)return {ok:true,value:null};
  if(typeof v!=='string'||codePoints(v.trim())>200)return {ok:false};
  const seen=new Set(),tags=[];
  for(const rawPart of v.split(',')){
    const rawTag=rawPart.trim();
    if(!rawTag)continue;
    if(codePoints(rawTag)>30)return {ok:false};
    const tag=cleanText(rawTag,30).replace(/\s+/g,' ');
    if(!tag||BIDI_OR_INVISIBLE.test(tag))return {ok:false};
    const key=tag.toLowerCase();
    if(!seen.has(key)){seen.add(key);tags.push(tag)}
  }
  if(tags.length>10)return {ok:false};
  return {ok:true,value:tags.length?tags.join(', '):null};
}
function profileError(code,error,status=400){return {error:json({ok:false,code,error},status)}}
function validateProfilePatch(body,current,requestUrl){
  if(!body||typeof body!=='object'||Array.isArray(body))
    return profileError('body_invalid','Ungültige Daten. Es wurde nichts gespeichert.');
  const keys=Object.keys(body);
  if(!keys.length)
    return profileError('no_changes','Keine Änderung angegeben. Es wurde nichts gespeichert.');
  const bad=keys.find(k=>!PROFILE_EDITABLE.has(k));
  if(bad)return profileError('field_not_editable',
    '„'+bad+'“ kann nicht geändert werden. Stadt, Geburtstag, Benutzername und E-Mail sind fest. Es wurde nichts gespeichert.');
  const next={...current};
  if('display_name' in body){
    // Laenge VOR cleanText pruefen: nichts still abschneiden.
    if(typeof body.display_name!=='string'||codePoints(body.display_name.trim())<1||codePoints(body.display_name.trim())>50)
      return profileError('display_name_invalid','Anzeigename: bitte 1 bis 50 Zeichen.');
    const name=normalizeDisplayName(body.display_name);
    if(!name||BIDI_OR_INVISIBLE.test(name))
      return profileError('display_name_invalid','Anzeigename: bitte 1 bis 50 Zeichen ohne versteckte Sonderzeichen.');
    next.display_name=name;
  }
  if('bio' in body){
    if(body.bio!==null&&(typeof body.bio!=='string'||codePoints(body.bio.trim())>200))
      return profileError('bio_invalid','Bio: bitte höchstens 200 Zeichen.');
    if(typeof body.bio==='string'&&BIDI_OR_INVISIBLE.test(body.bio))
      return profileError('bio_invalid','Bio: bitte ohne versteckte Sonderzeichen.');
    next.bio=body.bio===null?null:(cleanText(body.bio,200).replace(/\n{3,}/g,'\n\n')||null);
  }
  if('interests' in body){
    const r=normalizeInterests(body.interests);
    if(!r.ok)return profileError('interests_invalid',
      'Interessen: höchstens 10 Begriffe à 30 Zeichen, durch Komma getrennt (insgesamt 200 Zeichen).');
    next.interests=r.value;
  }
  if('gender' in body){
    if(body.gender!==null&&!['female','male','diverse'].includes(body.gender))
      return profileError('gender_invalid','Bitte ein gültiges Geschlecht fürs Dating wählen oder leer lassen.');
    next.gender=body.gender;
  }
  for(const field of ['dating_visible','show_city','show_distance']){
    if(field in body){
      if(typeof body[field]!=='boolean') // kein !!-Coercion: "false" ist kein Opt-in
        return profileError(field+'_invalid','Sichtbarkeit muss an oder aus sein.');
      next[field]=body[field];
    }
  }
  if('avatar_url' in body){
    const r=normalizeAvatarUrl(body.avatar_url,requestUrl);
    if(!r.ok)return profileError('avatar_url_invalid',
      'Profilbild: Nur ein eigener Flivanto-Media-Pfad (/api/media/…) ist erlaubt, keine fremden Links. Leer lassen für kein Bild.');
    next.avatar_url=r.value;
  }
  if(next.dating_visible&&!current.dating_profile_created)
    return profileError('dating_profile_required','Erstelle zuerst dein Dating-Profil selbst. Erst danach kannst du Dating aktivieren.',403);
  if(next.show_city===false)next.dating_visible=false;
  if(next.dating_visible&&!(next.show_city===true&&current.has_dating_location))
    return profileError('dating_location_required','Für Dating musst du Standort/Stadt aktivieren. Ohne aktivierte Stadt und groben Standort bleibt Dating gesperrt.',403);
  if(next.dating_visible&&!next.gender)
    return profileError('gender_required','Bitte zuerst dein Geschlecht fürs Dating wählen oder Dating ausschalten.');
  if(body.dating_visible===true&&current.dating_suspended)
    return profileError('dating_suspended','Dein Dating ist gerade pausiert und kann nicht eingeschaltet werden. Bitte wende dich an den Support.',403);
  return {next};
}
async function readProfileJson(request){
  // Strikt statt safeBody: kaputtes JSON ist kein leeres Update.
  const text=await request.text();
  if(new TextEncoder().encode(text).length>8192)return profileError('body_too_large','Anfrage zu groß. Es wurde nichts gespeichert.',413);
  try{return {body:JSON.parse(text||'{}')}}
  catch(e){return profileError('body_invalid','Ungültige Daten. Es wurde nichts gespeichert.')}
}
function profileEditView(u,p){
  return {username:u.username,email:u.email||null,display_name:u.display_name,
    bio:u.bio||null,interests:p.interests||null,gender:p.gender||null,
    dating_profile_created:hasDatingProfile(p),dating_visible:hasDatingProfile(p)&&!!p.dating_visible,dating_suspended:!!p.dating_suspended,
    show_city:isOptIn(p.show_city),show_distance:isOptIn(p.show_distance),account_visibility:['public','followers','private'].includes(p.account_visibility)?p.account_visibility:'public',
    city:u.city||null,city_editable:false,birthdate_editable:false,
    username_editable:false,email_editable:false,
    avatar_url:safeStoredAvatarUrl(u.avatar_url),avatar_upload_enabled:false};
}
async function loadOwnProfile(env,meId){
  const p=await myDatingProfile(env,meId);
  const u=await env.DB.prepare('SELECT username,email,display_name,bio,city,avatar_url FROM users WHERE id=?').bind(meId).first();
  return u&&p?{u,p}:null;
}
// Upload (Runde 13): ehrlich deaktiviert, bis es eine echte, gepruefte
// Media-Speicherung gibt. Ein etwaiges MEDIA-Binding allein schaltet
// nichts scharf; erst Implementierung + Review duerfen das aendern.
const UPLOAD_ENABLED=false;
const UPLOAD_DISABLED_ERROR='Video-Upload wurde entfernt. Nutze den YouTube-Bereich (YT) zum Ansehen und Merken von YouTube-Videos.';
// Stadt (Runde 8): ausschliesslich serverseitig aus Cloudflare-Request-Daten
// (request.cf.city). Ein Client-Wert (body.city) wird nie gelesen/uebernommen,
// es gibt keinen festen Fallback. Fehlt die Stadt, wird kein Konto erstellt
// und kein Registrierungsversuch/Geraet verbraucht (erneut versuchbar).
const CITY_UNDETECTED_ERROR='Deine Stadt konnte nicht automatisch ermittelt werden. Es wurde kein Konto erstellt. Bitte prüfe deine Internetverbindung (ggf. VPN ausschalten) und versuche es erneut.';
function serverCity(request){
  const raw=request&&request.cf?request.cf.city:null;
  if(typeof raw!=='string')return null;
  const city=cleanText(raw,80).replace(/\s+/g,' ');
  return city||null;
}
// Snapshot 49: Body war unbegrenzt (request.json() ohne Limit =
// Speicher-DoS per Direkt-API) und Arrays galten als Body. Kappe in
// Bytes; ehrliches 413 gibt es im Router-Teil unten per
// Content-Length, hier faellt Uebergrosses auf {} (Validierung lehnt ab).
const MAX_BODY_BYTES=262144;
async function safeBody(request){
  try{
    const len=Number(request.headers.get('content-length')||0);
    if(len>MAX_BODY_BYTES)return {};
    const text=await request.text();
    if(!text||new TextEncoder().encode(text).length>MAX_BODY_BYTES)return {};
    const b=JSON.parse(text);
    return b&&typeof b==='object'&&!Array.isArray(b)?b:{};
  }catch(e){return {}}
}
async function rateLimit(env,userId,action,limit,windowKind){
  const start=windowKind==='day'?new Date().toISOString().slice(0,10):new Date().toISOString().slice(0,16);
  const row=await env.DB.prepare(`INSERT INTO rate_limit_counters (user_id,action,window_start,count) VALUES (?,?,?,1)
    ON CONFLICT(user_id,action,window_start) DO UPDATE SET count=count+1 RETURNING count`).bind(userId,action,start).first();
  await env.DB.prepare("DELETE FROM rate_limit_counters WHERE user_id=? AND action=? AND window_start<date('now','-2 days')").bind(userId,action).run();
  return row&&row.count<=limit;
}

// --- Nachrichtenblasen-Design (Snapshot 22) ---
// Das Design gilt fuer ALLE Chats des Nutzers (Direktnachrichten +
// Live-Chat), aber nur fuer Nachrichten, die NACH dem Speichern
// gesendet werden: users.bubble_design + bubble_design_valid_from
// halten die aktuelle Einstellung, und jede Nachricht bekommt beim
// Senden eine unveraenderliche Kopie (messages.bubble_design bzw.
// live_messages.bubble_design, nur kind='chat'). Alte Nachrichten
// behalten ihr altes Design bzw. NULL = Standard; ein spaeteres
// Speichern aendert nie eine bereits gesendete Nachricht.
// Gespeichert wird nur ein kanonisches JSON aus der Allowlist unten
// (kein freies CSS/HTML vom Client). preset 'standard' bzw. null
// setzt auf Standard zurueck (gespeichert als NULL).
const BUBBLE_DESIGN_PRESETS={
 standard:{label:'Standard',design:null},
 frog:{label:'Frosch',design:{preset:'frog',background:'#14532d',gradient_to:'#22c55e',text_color:'#052e16',border_color:'#16a34a',radius:18,tail:true,pattern:'dots',opacity:1,font_size:15}},
 capybara:{label:'Capybara',design:{preset:'capybara',background:'#8a5a2b',gradient_to:'#d9a066',text_color:'#2b1a0e',border_color:'#8a5a2b',radius:18,tail:true,pattern:'none',opacity:1,font_size:15}},
 fire:{label:'Feuer',design:{preset:'fire',background:'#7f1d1d',gradient_to:'#f97316',text_color:'#ffffff',border_color:'#ef4444',radius:18,tail:true,pattern:'flames',opacity:1,font_size:15}},
 heart:{label:'Herz',design:{preset:'heart',background:'#db2777',gradient_to:'#f472b6',text_color:'#ffffff',border_color:'#f9a8d4',radius:22,tail:true,pattern:'hearts',opacity:1,font_size:15}},
 neon:{label:'Neon',design:{preset:'neon',background:'#1b1035',gradient_to:'#7c3aed',text_color:'#ffffff',border_color:'#22d3ee',radius:18,tail:true,pattern:'none',opacity:0.92,font_size:15}},
 sunset:{label:'Sonnenuntergang',design:{preset:'sunset',background:'#f97316',gradient_to:'#ec4899',text_color:'#ffffff',border_color:null,radius:20,tail:true,pattern:'none',opacity:1,font_size:15}},
 ocean:{label:'Ozean',design:{preset:'ocean',background:'#0369a1',gradient_to:'#06b6d4',text_color:'#ffffff',border_color:null,radius:18,tail:true,pattern:'waves',opacity:1,font_size:15}},
 forest:{label:'Wald',design:{preset:'forest',background:'#14532d',gradient_to:'#22c55e',text_color:'#ffffff',border_color:null,radius:16,tail:true,pattern:'none',opacity:1,font_size:15}},
 candy:{label:'Candy',design:{preset:'candy',background:'#fbcfe8',gradient_to:'#f9a8d4',text_color:'#831843',border_color:'#ec4899',radius:22,tail:true,pattern:'hearts',opacity:1,font_size:15}},
 midnight:{label:'Mitternacht',design:{preset:'midnight',background:'#0f172a',gradient_to:'#334155',text_color:'#e2e8f0',border_color:'#475569',radius:14,tail:false,pattern:'stars',opacity:0.95,font_size:15}},
 gold:{label:'Gold',design:{preset:'gold',background:'#92400e',gradient_to:'#f59e0b',text_color:'#fffbeb',border_color:'#fbbf24',radius:18,tail:true,pattern:'none',opacity:1,font_size:15}},
 flame:{label:'Flamme',design:{preset:'flame',background:'#7f1d1d',gradient_to:'#f97316',text_color:'#ffffff',border_color:'#ef4444',radius:18,tail:true,pattern:'flames',opacity:1,font_size:15}},
};
const BUBBLE_DESIGN_FIELDS=new Set(['preset','background','gradient_to','text_color','border_color','radius','tail','pattern','opacity','font_size']);
const BUBBLE_DESIGN_PATTERNS=new Set(['none','dots','stars','hearts','flames','waves']);
const bubbleHex=v=>typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v)?v.toLowerCase():null;
// Eingabe -> {ok:true,design|null} (null=Standard) oder {ok:false,error}.
// Teilangaben werden ueber die Preset-Vorgaben gelegt; ohne Preset gilt
// 'custom' mit den Neon-Basiswerten als Ausgangspunkt.
function normalizeBubbleDesign(input){
 if(input===null||input==='standard')return {ok:true,design:null};
 if(typeof input==='string')input={preset:input};
 if(!input||typeof input!=='object'||Array.isArray(input))
  return {ok:false,error:'Bitte ein gültiges Nachrichtenblasen-Design wählen.'};
 const bad=Object.keys(input).find(k=>!BUBBLE_DESIGN_FIELDS.has(k));
 if(bad)return {ok:false,error:'„'+bad+'“ gehört nicht zum Nachrichtenblasen-Design.'};
 const preset=input.preset===undefined?'custom':input.preset;
 if(preset!=='custom'&&!Object.prototype.hasOwnProperty.call(BUBBLE_DESIGN_PRESETS,preset))
  return {ok:false,error:'Dieses Nachrichtenblasen-Design gibt es nicht.'};
 if(preset==='standard'){
  // Standard nur pur: Overrides wuerden sonst still verloren gehen.
  if(Object.keys(input).length>1)return {ok:false,error:'Standard hat keine eigenen Farben. Bitte ein anderes Design wählen oder Standard pur speichern.'};
  return {ok:true,design:null};
 }
 const base={...(BUBBLE_DESIGN_PRESETS[preset==='custom'?'neon':preset].design),preset};
 const d={...base,...input,preset};
 const background=bubbleHex(d.background),textColor=bubbleHex(d.text_color);
 const gradientTo=d.gradient_to===null?null:bubbleHex(d.gradient_to);
 const borderColor=d.border_color===null?null:bubbleHex(d.border_color);
 if(!background||!textColor||(d.gradient_to!==null&&!gradientTo)||(d.border_color!==null&&!borderColor))
  return {ok:false,error:'Farben bitte als Hex-Wert wie #7c3aed angeben.'};
 if(!Number.isInteger(d.radius)||d.radius<0||d.radius>28)
  return {ok:false,error:'Die Abrundung muss eine ganze Zahl von 0 bis 28 sein.'};
 if(typeof d.tail!=='boolean')
  return {ok:false,error:'Der Nachrichten-Zipfel muss an oder aus sein.'};
 if(!BUBBLE_DESIGN_PATTERNS.has(d.pattern))
  return {ok:false,error:'Dieses Blasen-Muster gibt es nicht.'};
 if(typeof d.opacity!=='number'||!Number.isFinite(d.opacity)||d.opacity<0.35||d.opacity>1)
  return {ok:false,error:'Die Deckkraft muss zwischen 0.35 und 1 liegen.'};
 if(!Number.isInteger(d.font_size)||d.font_size<12||d.font_size>20)
  return {ok:false,error:'Die Schriftgröße muss eine ganze Zahl von 12 bis 20 sein.'};
 // Feste Schluesselreihenfolge = kanonisches JSON in der DB.
 return {ok:true,design:{preset,background,gradient_to:gradientTo,text_color:textColor,
  border_color:borderColor,radius:d.radius,tail:d.tail,pattern:d.pattern,
  opacity:Math.round(d.opacity*100)/100,font_size:d.font_size}};
}
// Gespeichertes JSON -> Design-Objekt oder null (Standard/Altbestand/
// ungueltig). Nie rohes DB-JSON ans Frontend durchreichen.
function parseBubbleDesign(raw){
 if(!raw||typeof raw!=='string')return null;
 let parsed=null;try{parsed=JSON.parse(raw)}catch(e){return null}
 const n=normalizeBubbleDesign(parsed);
 return n.ok?n.design:null;
}
let bubbleDesignColumnsReady=false;
async function ensureBubbleDesignColumns(env){
 if(bubbleDesignColumnsReady)return;
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS rate_limit_counters (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,action TEXT NOT NULL,window_start TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY (user_id, action, window_start))').run();
 let allPresent=true;
 for(const [table,col] of [['users','bubble_design'],['users','bubble_design_valid_from'],
   ['messages','bubble_design'],['live_messages','bubble_design']]){
  const info=await env.DB.prepare(`PRAGMA table_info(${table})`).all().catch(()=>({results:[]}));
  const cols=(info.results||[]).map(r=>r.name);
  if(!cols.length){allPresent=false;continue} // Tabelle entsteht spaeter (ensureDating/LiveTables), dann erneut pruefen
  if(!cols.includes(col))await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${col} TEXT`).run();
 }
 // Erst cachen, wenn alle vier Spalten wirklich da sind.
 if(allPresent)bubbleDesignColumnsReady=true;
}
async function bubbleDesignView(env,userId){
 const row=await env.DB.prepare('SELECT bubble_design,bubble_design_valid_from FROM users WHERE id=?').bind(userId).first();
 return {bubble_design:parseBubbleDesign(row?.bubble_design),
  bubble_design_valid_from:row?.bubble_design_valid_from||null,
  applies_to:'future_messages_only',
  designs:Object.entries(BUBBLE_DESIGN_PRESETS).map(([preset,v])=>({preset,label:v.label,design:v.design}))};
}

// --- Report-DoS-Schutz (Runde 23) ---
// Eine einzelne underage_suspected-Meldung ist nur ein Signal an die
// Moderation, keine Sanktion: Auto-Pause (dating_suspended) erst ab 3
// verschiedenen Meldern innerhalb von 7 Tagen, nie gegen Admin/
// Haupt-Admin (Rang aus der DB, nicht nur Benutzername) und nicht
// innerhalb von 30 Tagen nach einer verworfenen (dismissed) Meldung
// zum selben Verdacht (Admin-Entscheidung schlaegt Automatik).
// Antworten der Report-Route sind generisch (202, keine ID): ob das
// Ziel existiert, schon gemeldet wurde oder die Nachricht ungueltig
// war, ist von aussen nicht unterscheidbar (kein Existenz-Oracle).
function reportAccepted(){return json({ok:true,message:'Danke. Deine Meldung wird geprüft.'},202)}
function isReportProtectedAdmin(user){
  return isMainAdmin(user)||roleRank(effectiveRole(user))>=roleRank('admin');
}
async function maybeAutoSuspendDatingForUnderageReports(env,targetId){
  let target=null;
  try{target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin FROM users WHERE id=?').bind(targetId).first()}
  catch(e){target=await env.DB.prepare('SELECT id,username,NULL AS role,is_admin FROM users WHERE id=?').bind(targetId).first()}
  if(!target||isReportProtectedAdmin(target))return false;
  const dismissed=await env.DB.prepare(`SELECT 1 AS x FROM reports
    WHERE reported_id=? AND reason='underage_suspected' AND status='dismissed'
      AND COALESCE(resolved_at,created_at)>datetime('now','-30 days') LIMIT 1`).bind(targetId).first();
  if(dismissed)return false;
  const c=await env.DB.prepare(`SELECT COUNT(DISTINCT reporter_id) AS n FROM reports
    WHERE reported_id=? AND reason='underage_suspected'
      AND status IN ('open','reviewing')
      AND created_at>datetime('now','-7 days')`).bind(targetId).first();
  if(!c||c.n<3)return false;
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(targetId).run();
  await env.DB.prepare('UPDATE profiles SET dating_suspended=1 WHERE user_id=?').bind(targetId).run();
  return true;
}
const coarseCoord=v=>Number((Math.round(v/0.05)*0.05).toFixed(2));
function distanceKm(aLat,aLon,bLat,bLon){
  if([aLat,aLon,bLat,bLon].some(v=>v===null||v===undefined||!Number.isFinite(Number(v))))return null;
  const rad=d=>d*Math.PI/180,dLat=rad(bLat-aLat),dLon=rad(bLon-aLon);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(aLat))*Math.cos(rad(bLat))*Math.sin(dLon/2)**2;
  return 6371*2*Math.asin(Math.min(1,Math.sqrt(h)));
}
function distanceBucket(km){
  if(km===null)return null;
  if(km<7)return 'Weniger als ca. 10 km';
  if(km<17)return 'ca. 10 km';
  if(km<37)return 'ca. 25 km';
  if(km<75)return 'ca. 50 km';
  return 'über 50 km';
}
function datingCard(row,myProfile){
  const km=(isOptIn(row.show_distance)&&myProfile)?distanceKm(myProfile.coarse_lat,myProfile.coarse_lon,row.coarse_lat,row.coarse_lon):null;
  return {id:row.id,username:row.username,display_name:row.display_name,age:ageFromBirthdate(row.birthdate),
    avatar_url:safeStoredAvatarUrl(row.avatar_url),
    bio:row.dating_bio||row.bio||null,photos:parseDatingPhotos(row.dating_photos),city:isOptIn(row.show_city)?(row.city||null):null,gender:row.gender||null,
    looking_for:row.looking_for||null,interests:row.interests||null,
    distance_label:distanceBucket(km),email_verified:true,
    premium:!!row.premium,profile_effects:row.profile_effects||[],_km:km,_boost:!!row._boost};
}
const NO_BLOCK_WITH_ME=`NOT EXISTS (SELECT 1 FROM blocks bl WHERE
  (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`;
async function myActiveMatch(env,meId,matchId){
  if(!Number.isInteger(matchId)||matchId<1)return null;
  return env.DB.prepare(`SELECT m.id AS match_id,
      CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END AS other_id
    FROM matches m
    JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
    LEFT JOIN profiles p ON p.user_id=u.id
    LEFT JOIN profiles mp ON mp.user_id=?
    WHERE m.id=? AND m.unmatched_at IS NULL AND (m.user_a_id=? OR m.user_b_id=?)
      AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
      AND p.dating_profile_created_at IS NOT NULL AND mp.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND COALESCE(mp.show_city,0)=1 AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND mp.coarse_lat IS NOT NULL AND mp.coarse_lon IS NOT NULL AND COALESCE(p.dating_visible,0)=1 AND COALESCE(mp.dating_visible,0)=1
      AND COALESCE(p.account_visibility,'public')<>'private' AND COALESCE(mp.account_visibility,'public')<>'private'
      AND COALESCE(mp.dating_suspended,0)=0
      AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE
        (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`)
    .bind(meId,meId,meId,matchId,meId,meId,meId,meId).first();
}
// Kommentarbares Video (Runde 9): existiert wirklich, hat eine abspielbare
// URL und waere fuer mich im Feed sichtbar (verifizierter Erwachsener als
// Ersteller, nicht gesperrt/pausiert, keine Blockade in beide Richtungen).
// --- Sichtbarkeit Feed/Like/Follow/Kommentare (Runde 17) ---
// Kanonisch ist account_visibility (Default 'public' = kein Verhaltens-
// wechsel, es gibt noch keine UI dafuer und keine Follow-Anfragen).
// profiles.is_visible ist ein totes Alt-Feld mit Default 0 fuer ALLE
// (Runde-16-Migration setzte es auf 0); darauf zu gaten wuerde jeden
// Creator verstecken, deshalb wird es bewusst NICHT gelesen.
// dating_visible (Dating-Opt-in) gatet Feed/Follow NICHT: ein Creator
// muss nicht daten wollen. dating_suspended wirkt wie bisher global.
// Runde 27: Follow-Anfragen/privates Konto ehrlich hinter Flag AUS, bis
// UI+Teaser+Listen+Tests vollstaendig stehen (kein Fake-Erfolg, Routen
// antworten 503 visibility_not_activated). Bereits gesetzte
// followers/private-Konten werden nie still oeffentlich: die Lese-Gates
// unten (Feed/Geschenke/Dating) gelten sofort und senken nur Exposition.
const VISIBILITY_REQUESTS_ENABLED=true;
const VISIBILITY_DISABLED={ok:false,code:'visibility_not_activated',
  error:'Privates Konto und Follow-Anfragen sind aktiviert.'};
let visibilityColumnsReady=false;
async function ensureVisibilityColumns(env){
  if(visibilityColumnsReady)return;
  await ensureDatingTables(env);
  for(const sql of [
    `CREATE TABLE IF NOT EXISTS videos (id INTEGER PRIMARY KEY AUTOINCREMENT,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT,
       description TEXT,video_url TEXT NOT NULL,thumbnail_url TEXT,
       views INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','followers','friends','private')))`,
    `CREATE TABLE IF NOT EXISTS follows (follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(follower_id,following_id),CHECK(follower_id<>following_id))`,
    `CREATE TABLE IF NOT EXISTS video_likes (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id))`,
    `CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT,
       video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,live_session_id INTEGER,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS follow_requests (requester_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       target_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','declined')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT,
       PRIMARY KEY(requester_id,target_id),CHECK(requester_id<>target_id))`,
    'CREATE INDEX IF NOT EXISTS idx_follow_requests_target ON follow_requests(target_id,status,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id)',
    'CREATE INDEX IF NOT EXISTS idx_video_likes_video ON video_likes(video_id)'])
    await env.DB.prepare(sql).run();
  for(const [table,col,type] of [
    ['profiles','account_visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(account_visibility IN ('public','followers','private'))"],
    ['videos','visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','followers','friends','private'))"],
    ['videos','moderation_status',"TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden'))"],
    ['comments','moderation_status',"TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden'))"]]){
    const info=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
    if(!(info.results||[]).some(r=>r.name===col))
      await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${col} ${type}`).run();
  }
  visibilityColumnsReady=true;
}
// Sichtbares Video fuer mich (7x "?" = meId, plus NO_BLOCK 2x): Creator echt/verifiziert/
// 18-120 Berlin/nicht gesperrt, nicht pausiert, kein Block in beide
// Richtungen, abspielbare URL, Konto-/Video-Sichtbarkeit. 'friends' =
// gegenseitiges Folgen. Eigenes Video ist fuer den Creator sichtbar.
function visibleVideoWhere(){
  return `${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}
    AND (substr(v.video_url,1,8)='https://' OR substr(v.video_url,1,11)='/api/media/')
    AND (u.id=? OR ((COALESCE(p.account_visibility,'public')='public'
        OR (p.account_visibility='followers' AND EXISTS(SELECT 1 FROM follows af
            WHERE af.follower_id=? AND af.following_id=u.id))) AND (
      COALESCE(v.visibility,'public')='public'
      OR (v.visibility='followers' AND EXISTS(SELECT 1 FROM follows vf
            WHERE vf.follower_id=? AND vf.following_id=u.id))
      OR (v.visibility='friends' AND EXISTS(SELECT 1 FROM follows vf1
            WHERE vf1.follower_id=? AND vf1.following_id=u.id)
          AND EXISTS(SELECT 1 FROM follows vf2
            WHERE vf2.follower_id=u.id AND vf2.following_id=?)))))`;
}
// Followbares Ziel (2x "?" = meId): nur oeffentliches Konto. Direkt-Follow
// auf followers/private wuerde sich selbst Zugang verschaffen, deshalb
// generisch 404 wie nicht existent, bis Follow-Anfragen existieren.
function followableWhere(){
  return `${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
    AND COALESCE(p.account_visibility,'public')='public' AND ${NO_BLOCK_WITH_ME}`;
}
async function visibleRealVideo(env,meId,videoId){
  if(!Number.isSafeInteger(videoId)||videoId<1)return null;
  await ensureVisibilityColumns(env);
  return env.DB.prepare(`SELECT v.id,v.user_id,v.video_url FROM videos v
    JOIN users u ON u.id=v.user_id LEFT JOIN profiles p ON p.user_id=u.id
    WHERE v.id=? AND ${visibleVideoWhere()}`)
    .bind(videoId,meId,meId,meId,meId,meId,meId,meId).first();
}
async function followableUser(env,meId,targetId){
  await ensureVisibilityColumns(env);
  return env.DB.prepare(`SELECT u.id FROM users u
    LEFT JOIN profiles p ON p.user_id=u.id
    WHERE u.id=? AND ${followableWhere()}`).bind(targetId,meId,meId).first();
}
// Zaehler nur von echt berechtigten Personen (Altlasten zaehlen nicht).
async function eligibleLikeCount(env,videoId){
  const r=await env.DB.prepare(`SELECT COUNT(*) AS count FROM video_likes vl
    JOIN users lu ON lu.id=vl.user_id WHERE vl.video_id=? AND ${eligibleTarget('lu')}`)
    .bind(videoId).first();return r?r.count:0;
}
async function eligibleFollowerCount(env,targetId){
  const r=await env.DB.prepare(`SELECT COUNT(*) AS count FROM follows f
    JOIN users fu ON fu.id=f.follower_id WHERE f.following_id=? AND ${eligibleTarget('fu')}`)
    .bind(targetId).first();return r?r.count:0;
}
// Strikt: nur {<idField>,action}, echte Integer, Action-Enum. Fremde IDs
// (user_id/follower_id) werden abgelehnt, nie gelesen. Identitaet=Session.
async function readActionBody(request,idField,actions){
  let body;try{body=await request.json()}catch(e){body=null}
  if(!body||typeof body!=='object'||Array.isArray(body)
     ||Object.keys(body).some(k=>k!==idField&&k!=='action')
     ||!actions.includes(body.action)
     ||!Number.isSafeInteger(body[idField])||body[idField]<1)
    return {error:json({ok:false,code:'body_invalid',error:'Ungültige Anfrage'},400)};
  return {body};
}
// Dating-Altersfilter strikt 18-120 (Runde 17): Altwerte normalisieren
// (99 war die alte Kappe, >120/Junk wird auf das erlaubte Fenster gebracht).
function normalizeAgePrefs(prefs){
  let ageMin=Number(prefs&&prefs.age_min),ageMax=Number(prefs&&prefs.age_max);
  ageMin=Number.isFinite(ageMin)?Math.min(120,Math.max(18,Math.trunc(ageMin))):18;
  ageMax=Number.isFinite(ageMax)?Math.min(120,Math.max(18,Math.trunc(ageMax))):120;
  if(ageMax<ageMin)ageMax=ageMin;
  return {...prefs,age_min:ageMin,age_max:ageMax};
}
// Dating-Opt-out (Runde 17): alle aktiven Matches sofort aufloesen
// (bestehendes Modell unmatched_at/unmatched_by wie Block/Unmatch).
// Chat/Inbox sind danach ueber myActiveMatch/Inbox-Gates zu; ein spaeteres
// Wieder-Einschalten belebt alte Matches nicht (UNIQUE-Paar bleibt).
function dissolveMatchesStmt(env,meId){
  return env.DB.prepare(`UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=?
    WHERE unmatched_at IS NULL AND (user_a_id=? OR user_b_id=?)`).bind(meId,meId,meId);
}
async function getDatingPrefs(env,meId){
  // Keine automatische Dating-Einstellung: Zeile entsteht erst beim
  // ausdruecklichen Erstellen des Dating-Profils durch den Nutzer.
  const prefs=await env.DB.prepare('SELECT * FROM dating_preferences WHERE user_id=?').bind(meId).first();
  return normalizeAgePrefs(prefs||{looking_for_gender:'all',age_min:18,age_max:120,max_distance_km:50});
}

async function hashPassword(password,salt=randomToken().slice(0,32)){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);const hash=[...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('');return `${salt}:${hash}`}
async function checkPassword(password,stored){if(!stored||!stored.includes(':'))return false;const salt=stored.split(':')[0];return await hashPassword(password,salt)===stored}
function escapeHtml(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function sendEmail(env,email,name,subject,htmlBody){name=escapeHtml(name);
  const from=envValue(env,'EMAIL_FROM');
  try{
    const resendKey=envValue(env,'RESEND_API_KEY');
    if(resendKey&&from){
      const r=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(8000),headers:{authorization:`Bearer ${resendKey}`,'content-type':'application/json'},body:JSON.stringify({from,to:[email],subject,html:htmlBody})});
      return r.ok;
    }
    const brevoKey=envValue(env,'BREVO_API_KEY');
    if(brevoKey&&from){
      const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',signal:AbortSignal.timeout(8000),headers:{'api-key':brevoKey,'content-type':'application/json'},body:JSON.stringify({sender:{name:'Flivanto',email:from},to:[{email,name}],subject,htmlContent:htmlBody})});
      return r.ok;
    }
  }catch(e){return false}
  return false;
}
async function sendSocialLinkEmail(env,user,providerLabel){
  // Benachrichtigung bei Erst-Verknuepfung (Runde 21, P1-1): Der
  // Konto-Inhaber erfaehrt davon, auch wenn die Verknuepfung ueber
  // eine bestaetigte Netzwerk-E-Mail entstanden ist.
  if(!user||!user.email)return false;
  return sendEmail(env,user.email,user.display_name,'Flivanto: Netzwerk-Konto verknüpft',
    `<h1>Netzwerk-Konto verknüpft, ${escapeHtml(user.display_name)}!</h1>`+
    `<p>Dein Flivanto-Konto wurde gerade mit einem ${escapeHtml(providerLabel)}-Konto verknüpft. Ab jetzt ist auch die Anmeldung über ${escapeHtml(providerLabel)} möglich. Alle bisherigen Anmeldungen wurden aus Sicherheitsgründen widerrufen.</p>`+
    `<p>Warst du das nicht? Dann melde dich sofort beim Support und ändere dein Passwort.</p>`);
}
async function sendVerificationEmail(env,email,name,link){
  return sendEmail(env,email,name,'Bitte bestätige deine Flivanto-Registrierung',`<h1>Willkommen bei Flivanto, ${escapeHtml(name)}!</h1><p>Bitte bestätige deine E-Mail-Adresse:</p><p><a href="${link}">E-Mail bestätigen</a></p><p>Öffne den Link auf einem beliebigen Gerät – danach bist du direkt in der App. Anmeldung ist auf mehreren Geräten erlaubt. Der Link ist 24 Stunden gültig und nur einmal nutzbar.</p><p>Warst du das nicht? Dann ignoriere diese E-Mail.</p>`);
}
// --- Mehrere Geraete erlaubt (2026-12-31) ---
// 1 Geraet pro Account wurde entfernt: Anmeldung auf mehreren Geraeten
// ist erlaubt, keine Geraetewechsel-E-Mail, device_id ist nirgends
// Pflicht. Bestehende Sessions bleiben gueltig. Sicherheit bleibt:
// Session-Token nur als Hash, HttpOnly-Cookie, Login-Rate-Limit,
// "Ich bin kein Roboter", 18-120 (Europe/Berlin), E-Mail-Bestaetigung.
// Alte Geraetewechsel-Links aus frueheren E-Mails sind harmlos: Die
// Seite unten aendert nichts und widerruft keine Sessions.
function deviceChangeConfirmPage(){
  return html('<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Flivanto Anmeldung</title></head><body style="font-family:system-ui,sans-serif;max-width:480px;margin:40px auto;padding:0 16px;line-height:1.5">'+
  '<h1>✅ Kein Gerätewechsel mehr nötig</h1>'+
  '<p>Du kannst dich bei Flivanto auf mehreren Geräten anmelden. Eine Bestätigung per E-Mail ist dafür nicht mehr nötig, und deine bestehenden Anmeldungen bleiben gültig.</p>'+
  '<p><a href="/">Jetzt anmelden</a></p></body></html>');
}

// --- E-Mail-Bestaetigung Auto-Login ---
// GET aendert NICHTS (Mail-Scanner/Prefetch): nur Zwischenseite, die
// automatisch per POST bestaetigt. Kein Extra-Klick, kein Captcha,
// keine Checkbox (die gab es bei der Registrierung), keine Geraete-ID:
// Bestaetigung und Anmeldung gehen auf jedem Geraet.
function verifyEmailPage(token){
  return html(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Flivanto E-Mail bestätigen</title></head><body style="font-family:system-ui,sans-serif;max-width:480px;margin:40px auto;padding:0 16px;line-height:1.5">`+
  `<h1>E-Mail bestätigen</h1><p id="msg" aria-live="polite">Deine E-Mail-Adresse wird bestätigt …</p>`+
  `<p><button id="btn" style="padding:12px 20px;display:none">E-Mail bestätigen &amp; anmelden</button></p>`+
  `<script>const token=${JSON.stringify(token)};history.replaceState(null,'','/api/verify-email');`+
  `let done=false;async function go(){if(done)return;done=true;const msg=document.getElementById('msg'),btn=document.getElementById('btn');btn.style.display='none';msg.textContent='Deine E-Mail-Adresse wird bestätigt …';try{const r=await fetch('/api/verify-email',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({token})});const d=await r.json().catch(()=>({}));if(r.ok&&d.ok&&d.session){location.replace(d.redirect||'/?verified=1');return}msg.textContent=d.error||d.message||'Das hat nicht geklappt. Bitte melde dich an oder lasse dir eine neue Bestätigungs-E-Mail senden.';if(d.redirect){const a=document.createElement('a');a.href=d.redirect;a.textContent=' Jetzt anmelden';msg.appendChild(a)}}catch(e){msg.textContent='Verbindung fehlgeschlagen. Bitte erneut versuchen.';btn.style.display='';done=false}}`+
  `document.getElementById('btn').onclick=go;go();</script></body></html>`);
}
// --- Social Login / OAuth (vorbereitet, ehrlich deaktiviert ohne Secrets) ---
// Keine Fake-Anmeldung: Ein Anbieter ist nur aktiv, wenn alle seine
// Server-Secrets UND E-Mail-Versand UND die kanonische HTTPS-APP_ORIGIN
// in Cloudflare gesetzt sind (Runde 21, P1-4/P1-6). Client-Secrets und
// Provider-Access-Tokens werden nie ans Frontend gegeben und Provider-
// Tokens werden nicht gespeichert. Nach dem OAuth-Callback entsteht erst
// ein kurzlebiger Pending-Schritt: Geburtstag/18-120 (Europe/Berlin),
// "Ich bin kein Roboter" (kein Captcha) und automatische Stadt nur
// vom Server werden dort serverseitig geprueft. Ein Konto pro Person
// (Benutzername/E-Mail eindeutig), Anmeldung auf mehreren Geraeten.
// bevor ein Konto erstellt oder eine Session ausgegeben wird. Altbestand-
// Zeilen (State/Pending/Identitaeten) werden nie blind vertraut: Pending-
// Berechtigung wird im Complete neu abgeleitet (P0-2).
// Cookies (P0-1): __Secure- statt __Host-, weil __Host- Path=/ erzwingt
// und Browser das Cookie mit Path=/api/auth/social sonst verwerfen.
// Apple-Callback ist Cross-Site-POST (form_post): State-Cookie braucht
// dafuer SameSite=None;Secure, sonst sendet der Browser es nicht.
// CSRF-Schutz bleibt State-Cookie == State-Query == DB-Hash.
const SOCIAL_STATE_COOKIE='__Secure-flivanto_oauth_state';
const SOCIAL_PENDING_COOKIE='__Secure-flivanto_social_pending';
const SOCIAL_STATE_MINUTES=10;
const SOCIAL_PENDING_MINUTES=30;
const SOCIAL_PROVIDER_IDS=['google','facebook','apple','tiktok','instagram','microsoft','github','discord','x'];
const SOCIAL_PROVIDERS={
  google:{label:'Google',required:['GOOGLE_CLIENT_ID','GOOGLE_CLIENT_SECRET'],clientIdEnv:'GOOGLE_CLIENT_ID',clientSecretEnv:'GOOGLE_CLIENT_SECRET',authUrl:()=>'https://accounts.google.com/o/oauth2/v2/auth',tokenUrl:'https://oauth2.googleapis.com/token',scope:'openid email profile',pkce:true,oidc:true,note:'Google Cloud OAuth-Webclient'},
  facebook:{label:'Facebook',required:['FACEBOOK_CLIENT_ID','FACEBOOK_CLIENT_SECRET'],clientIdEnv:'FACEBOOK_CLIENT_ID',clientSecretEnv:'FACEBOOK_CLIENT_SECRET',authUrl:()=>'https://www.facebook.com/dialog/oauth',tokenUrl:'https://graph.facebook.com/oauth/access_token',scope:'public_profile,email',pkce:false,note:'Meta-App mit Facebook Login; E-Mail wird nicht als verifiziert uebernommen'},
  apple:{label:'Apple',required:['APPLE_CLIENT_ID','APPLE_TEAM_ID','APPLE_KEY_ID','APPLE_PRIVATE_KEY'],clientIdEnv:'APPLE_CLIENT_ID',authUrl:()=>'https://appleid.apple.com/auth/authorize',tokenUrl:'https://appleid.apple.com/auth/token',scope:'name email',pkce:false,oidc:true,apple:true,note:'Apple Developer Services ID, Team ID, Key ID und .p8-Privatschluessel'},
  tiktok:{label:'TikTok',required:['TIKTOK_CLIENT_KEY','TIKTOK_CLIENT_SECRET'],clientIdEnv:'TIKTOK_CLIENT_KEY',clientSecretEnv:'TIKTOK_CLIENT_SECRET',clientIdParam:'client_key',authUrl:()=>'https://www.tiktok.com/v2/auth/authorize/',tokenUrl:'https://open.tiktokapis.com/v2/oauth/token/',scope:'user.info.basic',scopeSeparator:',',pkce:true,note:'TikTok Login Kit; liefert keine E-Mail'},
  instagram:{label:'Instagram',required:['INSTAGRAM_CLIENT_ID','INSTAGRAM_CLIENT_SECRET'],clientIdEnv:'INSTAGRAM_CLIENT_ID',clientSecretEnv:'INSTAGRAM_CLIENT_SECRET',authUrl:()=>'https://www.instagram.com/oauth/authorize',tokenUrl:'https://api.instagram.com/oauth/access_token',scope:'instagram_business_basic',pkce:false,note:'Nur Instagram Business/Creator-Konten; liefert keine E-Mail'},
  microsoft:{label:'Microsoft',required:['MICROSOFT_CLIENT_ID','MICROSOFT_CLIENT_SECRET'],clientIdEnv:'MICROSOFT_CLIENT_ID',clientSecretEnv:'MICROSOFT_CLIENT_SECRET',authUrl:env=>`https://login.microsoftonline.com/${encodeURIComponent(envValue(env,'MICROSOFT_TENANT_ID')||'common')}/oauth2/v2.0/authorize`,tokenUrl:env=>`https://login.microsoftonline.com/${encodeURIComponent(envValue(env,'MICROSOFT_TENANT_ID')||'common')}/oauth2/v2.0/token`,scope:'openid profile email',pkce:true,oidc:true,note:'Microsoft Entra App-Registrierung; MICROSOFT_TENANT_ID optional (Standard common); E-Mail zaehlt nur mit Domain-Eigentumsnachweis als bestaetigt'},
  github:{label:'GitHub',required:['GITHUB_CLIENT_ID','GITHUB_CLIENT_SECRET'],clientIdEnv:'GITHUB_CLIENT_ID',clientSecretEnv:'GITHUB_CLIENT_SECRET',authUrl:()=>'https://github.com/login/oauth/authorize',tokenUrl:'https://github.com/login/oauth/access_token',scope:'read:user user:email',pkce:true,note:'GitHub OAuth App'},
  discord:{label:'Discord',required:['DISCORD_CLIENT_ID','DISCORD_CLIENT_SECRET'],clientIdEnv:'DISCORD_CLIENT_ID',clientSecretEnv:'DISCORD_CLIENT_SECRET',authUrl:()=>'https://discord.com/oauth2/authorize',tokenUrl:'https://discord.com/api/oauth2/token',scope:'identify email',pkce:true,note:'Discord Developer Application'},
  x:{label:'X',required:['X_CLIENT_ID','X_CLIENT_SECRET'],clientIdEnv:'X_CLIENT_ID',clientSecretEnv:'X_CLIENT_SECRET',authUrl:()=>'https://x.com/i/oauth2/authorize',tokenUrl:'https://api.x.com/2/oauth2/token',scope:'tweet.read users.read users.email',pkce:true,note:'X Developer App, OAuth 2.0 vertraulicher Client'}
};
function socialProvider(id){return Object.prototype.hasOwnProperty.call(SOCIAL_PROVIDERS,id)?SOCIAL_PROVIDERS[id]:null}
function socialEnabled(env,id){
  const p=socialProvider(id);
  return !!p&&emailConfigured(env)&&!!canonicalAppOrigin(env)
    &&p.required.every(name=>!!envValue(env,name));
}
function socialConfig(env){return Object.entries(SOCIAL_PROVIDERS).map(([id,p])=>({id,label:p.label,enabled:socialEnabled(env,id),note:p.note}))}
function socialRedirectUri(env,id){return `${canonicalAppOrigin(env)}/api/auth/social/callback/${id}`}
function base64UrlBytes(bytes){let bin='';for(const b of bytes)bin+=String.fromCharCode(b);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function base64UrlText(text){return base64UrlBytes(new TextEncoder().encode(text))}
function base64UrlDecode(text){const pad='='.repeat((4-text.length%4)%4);const bin=atob((text+pad).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(bin,c=>c.charCodeAt(0))}
async function sha256Bytes(text){return new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))}
function timingSafeEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0}
const isHex64=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
function socialSubject(v){
  // P1-5: String(undefined) darf nie ein Subjekt werden - sonst teilen
  // sich alle fehlerhaften Profilantworten eine Identitaet.
  const s=(typeof v==='string'||typeof v==='number')?String(v):'';
  if(!s||s==='undefined'||s==='null'||s.length>255)throw new Error('provider subject invalid');
  return s;
}
function socialCookieName(url,kind){
  if(url.protocol==='https:')return kind==='state'?SOCIAL_STATE_COOKIE:SOCIAL_PENDING_COOKIE;
  return kind==='state'?'flivanto_oauth_state':'flivanto_social_pending';
}
function socialSetCookie(url,kind,value,maxAge,providerId){
  const secure=url.protocol==='https:';
  const sameSite=(secure&&kind==='state'&&providerId==='apple')?'None':'Lax';
  return `${socialCookieName(url,kind)}=${value}; HttpOnly${secure?'; Secure':''}; SameSite=${sameSite}; Path=/api/auth/social; Max-Age=${maxAge}`;
}
function socialClearCookie(url,kind,providerId){return socialSetCookie(url,kind,'',0,providerId)}
function socialCookieValue(request,url,kind){
  // Auf HTTPS nur der __Secure--Name, kein Fallback auf den Namen, den
  // eine Subdomain setzen koennte (P1-4). Plain nur localhost-HTTP-Dev.
  if(url.protocol==='https:')return cookieValue(request,socialCookieName(url,kind));
  if(url.protocol==='http:'&&isLocalhostUrl(url))return cookieValue(request,socialCookieName(url,kind));
  return null;
}
function validSocialPending(p){
  // P0-2: Altbestand-Zeilen strikt pruefen. email_verified zaehlt nur
  // als exakt 0/1 (2 oder 'false' waeren truthy), Provider nur Whitelist,
  // Subjekt/Geraete-Hash in gueltiger Form.
  return !!p&&!!socialProvider(p.provider)
    &&typeof p.provider_user_id==='string'
    &&p.provider_user_id.length>=1&&p.provider_user_id.length<=255
    &&!['undefined','null'].includes(p.provider_user_id)
    &&(p.email_verified===0||p.email_verified===1)
    &&isHex64(p.device_hash)
    &&isHex64(p.token_hash);
}
async function socialFetch(url,init={}){
  // P1-5: kein haengender Provider-Fetch ohne Timeout.
  return fetch(url,{...init,signal:AbortSignal.timeout(8000)});
}
let socialTablesReady=false;
async function tableColumns(env,table){
  const info=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
  const rows=(info&&info.results)||[];
  return rows.length?new Set(rows.map(r=>r.name)):null;
}
async function ensureSocialTables(env){
  if(socialTablesReady)return;
  const providerCheck=`CHECK(provider IN (${SOCIAL_PROVIDER_IDS.map(id=>`'${id}'`).join(',')}))`;
  const creates=[
    `CREATE TABLE IF NOT EXISTS social_identities (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,provider TEXT NOT NULL ${providerCheck},provider_user_id TEXT NOT NULL CHECK(length(provider_user_id) BETWEEN 1 AND 255),email_at_link TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_login_at TEXT,UNIQUE(provider,provider_user_id),UNIQUE(user_id,provider))`,
    `CREATE TABLE IF NOT EXISTS oauth_states (state_hash TEXT PRIMARY KEY CHECK(length(state_hash)=64 AND state_hash NOT GLOB '*[^0-9a-f]*'),provider TEXT NOT NULL ${providerCheck},code_verifier TEXT,nonce TEXT,device_hash TEXT NOT NULL CHECK(length(device_hash)=64 AND device_hash NOT GLOB '*[^0-9a-f]*'),expires_at TEXT NOT NULL CHECK(datetime(expires_at) IS NOT NULL),used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS social_pending_logins (token_hash TEXT PRIMARY KEY CHECK(length(token_hash)=64 AND token_hash NOT GLOB '*[^0-9a-f]*'),provider TEXT NOT NULL ${providerCheck},provider_user_id TEXT NOT NULL CHECK(length(provider_user_id) BETWEEN 1 AND 255),existing_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,email TEXT,email_verified INTEGER NOT NULL DEFAULT 0 CHECK(email_verified IN (0,1)),display_name TEXT,username_hint TEXT,avatar_url TEXT,device_hash TEXT NOT NULL CHECK(length(device_hash)=64 AND device_hash NOT GLOB '*[^0-9a-f]*'),expires_at TEXT NOT NULL CHECK(datetime(expires_at) IS NOT NULL),used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    // Audit fuer Verknuepfungen (P1-1), bewusst ohne PII/Token.
    `CREATE TABLE IF NOT EXISTS social_link_events (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,provider TEXT NOT NULL ${providerCheck},event TEXT NOT NULL CHECK(event IN ('linked','created','unlinked')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    'CREATE TABLE IF NOT EXISTS device_accounts (device_hash TEXT PRIMARY KEY,user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    'CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    'CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    'CREATE TABLE IF NOT EXISTS registration_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,email TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    'CREATE INDEX IF NOT EXISTS idx_social_identities_user ON social_identities(user_id)',
    'CREATE INDEX IF NOT EXISTS idx_oauth_states_expires ON oauth_states(expires_at)',
    'CREATE INDEX IF NOT EXISTS idx_social_pending_expires ON social_pending_logins(expires_at)',
    'CREATE INDEX IF NOT EXISTS idx_social_link_events_user ON social_link_events(user_id,created_at)',
    // P1-3: Zaehlabfragen brauchen Indizes, sonst wird Altbestand langsam.
    'CREATE INDEX IF NOT EXISTS idx_login_attempts_hash_created ON login_attempts(login_hash,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_created ON login_attempts(ip_hash,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_registration_attempts_ip_created ON registration_attempts(ip_hash,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_registration_attempts_email_created ON registration_attempts(email,created_at)'
  ];
  for(const sql of creates)await env.DB.prepare(sql).run();
  // P0-3: CREATE TABLE IF NOT EXISTS ist auf Altbestand-Tabellen ein
  // No-op. Deshalb Spalten verifizieren und fail-closed abbrechen
  // (503 social_schema_invalid), statt mit fehlenden Spalten/UNIQUEs
  // weiterzulaufen. Unique-Indizes schlagen bei Dubletten fehl - dann
  // muss der Betreiber erst das Audit aus
  // migration-round21-social-login-hardening.sql ausfuehren.
  const required={
    social_identities:['user_id','provider','provider_user_id','email_at_link','last_login_at'],
    oauth_states:['state_hash','provider','code_verifier','nonce','device_hash','expires_at','used_at'],
    social_pending_logins:['token_hash','provider','provider_user_id','existing_user_id','email','email_verified','display_name','username_hint','avatar_url','device_hash','expires_at','used_at'],
    users:['id','username','display_name','email','city','birthdate','email_verified_at','is_admin','is_banned'],
    device_accounts:['device_hash','user_id'],
    wallets:['user_id']
  };
  for(const [table,cols] of Object.entries(required)){
    const have=await tableColumns(env,table);
    if(!have||cols.some(c=>!have.has(c))){
      const err=new Error('social schema invalid: '+table);err.code='social_schema_invalid';throw err;
    }
    // Klartext-Token-/Secret-Spalten aus einer Altversion duerfen nicht
    // still weiter existieren, waehrend der Flow laeuft.
    if(['social_identities','oauth_states','social_pending_logins'].includes(table)
      &&[...have].some(c=>/token|secret|password/i.test(c)&&!['token_hash'].includes(c))){
      const err=new Error('social schema invalid: '+table);err.code='social_schema_invalid';throw err;
    }
  }
  try{
    await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_social_identities_provider_subject ON social_identities(provider,provider_user_id)').run();
    await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_social_identities_user_provider ON social_identities(user_id,provider)').run();
  }catch(e){
    const err=new Error('social schema invalid: duplicate identities');err.code='social_schema_invalid';throw err;
  }
  socialTablesReady=true;
}
async function cleanupSocialArtifacts(env){
  // P1-9: Abgelaufene/benutzte Zeilen mit PII (Pending) bzw. Verifier/
  // Nonce (State) und alte Rate-Limit-Zeilen nicht unbegrenzt liegen
  // lassen. Opportunistisch bei Social-Traffic; ein Cron bleibt
  // Betreiber-Aufgabe (siehe Bericht).
  try{
    await env.DB.batch([
      env.DB.prepare("DELETE FROM oauth_states WHERE expires_at<=datetime('now') OR used_at IS NOT NULL"),
      env.DB.prepare("DELETE FROM social_pending_logins WHERE expires_at<=datetime('now') OR used_at IS NOT NULL"),
      env.DB.prepare("DELETE FROM login_attempts WHERE created_at<=datetime('now','-1 day')"),
      env.DB.prepare("DELETE FROM registration_attempts WHERE created_at<=datetime('now','-1 day')")
    ]);
  }catch(e){/* Aufraeumen darf den Flow nicht blockieren */}
}
async function socialRateLimit(env,scopeKey,limit,windowMinutes){
  // Eigene Zaehl-Namespaces in login_attempts (P1-3): Social-Versuche
  // duerfen die IP-Zaehlung des Passwort-Logins nicht vergiften, deshalb
  // steht in ip_hash ein eigener Hash-Namespace statt der reinen IP.
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
  const loginHash=await sha256('social-rate:'+scopeKey);
  const row=await env.DB.prepare(`SELECT COUNT(*) AS count FROM login_attempts WHERE login_hash=? AND created_at>datetime('now','-${windowMinutes} minutes')`).bind(loginHash).first();
  if(row&&row.count>=limit)return false;
  await env.DB.prepare('INSERT INTO login_attempts (ip_hash,login_hash) VALUES (?,?)')
    .bind(await sha256('social-rate-ip:'+scopeKey),loginHash).run();
  return true;
}
async function appleClientSecret(env){
  const pem=String(envValue(env,'APPLE_PRIVATE_KEY')||'').replace(/\\n/g,'\n');
  const b64=pem.replace(/-----BEGIN PRIVATE KEY-----/g,'').replace(/-----END PRIVATE KEY-----/g,'').replace(/\s/g,'');
  if(!b64)throw new Error('Apple private key missing');
  const key=await crypto.subtle.importKey('pkcs8',base64UrlDecode(b64.replace(/\+/g,'-').replace(/\//g,'_')),{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const now=Math.floor(Date.now()/1000);
  const header=base64UrlText(JSON.stringify({alg:'ES256',kid:envValue(env,'APPLE_KEY_ID'),typ:'JWT'}));
  const payload=base64UrlText(JSON.stringify({iss:envValue(env,'APPLE_TEAM_ID'),iat:now,exp:now+600,aud:'https://appleid.apple.com',sub:envValue(env,'APPLE_CLIENT_ID')}));
  const signingInput=`${header}.${payload}`;
  const signature=new Uint8Array(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(signingInput)));
  return `${signingInput}.${base64UrlBytes(signature)}`;
}
const socialJwksCache=new Map();
async function verifySocialIdToken(env,providerId,token,nonce){
  if(typeof token!=='string'||token.split('.').length!==3)throw new Error('id_token missing');
  const [headB64,payloadB64,sigB64]=token.split('.');
  const header=JSON.parse(new TextDecoder().decode(base64UrlDecode(headB64)));
  const claims=JSON.parse(new TextDecoder().decode(base64UrlDecode(payloadB64)));
  // P1-5: Algorithmus pro Anbieter festgelegt, kein Downgrade.
  const expectedAlg=providerId==='apple'?'ES256':'RS256';
  if(header.alg!==expectedAlg)throw new Error('unsupported id_token alg');
  const jwksUrl=providerId==='google'?'https://www.googleapis.com/oauth2/v3/certs':providerId==='apple'?'https://appleid.apple.com/auth/keys':'https://login.microsoftonline.com/common/discovery/v2.0/keys';
  const loadJwks=async()=>{
    const r=await socialFetch(jwksUrl,{headers:{accept:'application/json'}});
    if(!r.ok)throw new Error('jwks unavailable');
    const jwks={keys:(await r.json()).keys||[],expires:Date.now()+3600000};
    socialJwksCache.set(jwksUrl,jwks);
    return jwks;
  };
  let jwks=socialJwksCache.get(jwksUrl);
  if(!jwks||jwks.expires<Date.now())jwks=await loadJwks();
  let jwk=jwks.keys.find(k=>k.kid===header.kid);
  if(!jwk){
    // Key-Rotation: einmal frisch laden statt bis zu 1 Std. Ausfall.
    jwks=await loadJwks();
    jwk=jwks.keys.find(k=>k.kid===header.kid);
  }
  if(!jwk)throw new Error('signing key not found');
  const importAlg=expectedAlg==='RS256'?{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'}:{name:'ECDSA',namedCurve:'P-256'};
  const key=await crypto.subtle.importKey('jwk',jwk,importAlg,false,['verify']);
  const verifyAlg=expectedAlg==='RS256'?{name:'RSASSA-PKCS1-v1_5'}:{name:'ECDSA',hash:'SHA-256'};
  const ok=await crypto.subtle.verify(verifyAlg,key,base64UrlDecode(sigB64),new TextEncoder().encode(`${headB64}.${payloadB64}`));
  if(!ok)throw new Error('id_token signature invalid');
  const now=Math.floor(Date.now()/1000);
  const clientId=envValue(env,SOCIAL_PROVIDERS[providerId].clientIdEnv);
  const audiences=Array.isArray(claims.aud)?claims.aud:[claims.aud];
  // Strikte Claims: fehlendes exp/iat darf nicht durch undefined-
  // Vergleiche durchrutschen; nbf/azp werden mitgeprueft.
  if(!audiences.includes(clientId)
    ||typeof claims.sub!=='string'||!claims.sub||claims.sub.length>255
    ||typeof claims.exp!=='number'||claims.exp<=now
    ||typeof claims.iat!=='number'||claims.iat>now+300
    ||(typeof claims.nbf==='number'&&claims.nbf>now+300)
    ||(claims.azp!==undefined&&claims.azp!==clientId))
    throw new Error('id_token claims invalid');
  // P0-2: Nonce ist bei OIDC Pflicht - eine Alt-State-Zeile ohne Nonce
  // darf die Pruefung nicht ueberspringen.
  if(!isHex64(nonce)||claims.nonce!==nonce)throw new Error('id_token nonce invalid');
  if(providerId==='google'&&claims.iss!=='https://accounts.google.com'&&claims.iss!=='accounts.google.com')throw new Error('id_token issuer invalid');
  if(providerId==='apple'&&claims.iss!=='https://appleid.apple.com')throw new Error('id_token issuer invalid');
  if(providerId==='microsoft'){
    const tenant=envValue(env,'MICROSOFT_TENANT_ID')||'common';
    const expected=['common','organizations','consumers'].includes(tenant)?null:`https://login.microsoftonline.com/${tenant}/v2.0`;
    if(expected?claims.iss!==expected:!/^https:\/\/login\.microsoftonline\.com\/[0-9a-f-]{36}\/v2\.0$/i.test(claims.iss||''))throw new Error('id_token issuer invalid');
  }
  return claims;
}
function socialUsernameHint(v){
  if(typeof v!=='string')return null;
  const hint=v.trim().toLowerCase().replace(/^@/,'').replace(/[^a-z0-9._-]/g,'').slice(0,30);
  return hint.length>=3?hint:null;
}
function socialDisplayName(v){
  // Bidi-/Unsichtbar-Zeichen aus Provider-Namen entfernen (Spoofing).
  const name=normalizeDisplayName(typeof v==='string'?v.replace(BIDI_OR_INVISIBLE,''):'');
  return name||null;
}
async function socialTokenExchange(env,providerId,code,codeVerifier){
  const p=SOCIAL_PROVIDERS[providerId];
  const redirectUri=socialRedirectUri(env,providerId);
  const clientId=envValue(env,p.clientIdEnv);
  const clientSecret=p.clientSecretEnv?envValue(env,p.clientSecretEnv):null;
  let response;
  if(providerId==='facebook'){
    // P1-9: Secret im POST-Body statt in der Query-URL (Logs).
    const form=new URLSearchParams({client_id:clientId,client_secret:clientSecret,redirect_uri:redirectUri,code});
    response=await socialFetch(p.tokenUrl,{method:'POST',headers:{accept:'application/json','content-type':'application/x-www-form-urlencoded'},body:form});
  }else if(providerId==='instagram'){
    const form=new FormData();
    form.set('client_id',clientId);form.set('client_secret',clientSecret);form.set('grant_type','authorization_code');form.set('redirect_uri',redirectUri);form.set('code',code);
    response=await socialFetch(p.tokenUrl,{method:'POST',body:form,headers:{accept:'application/json'}});
  }else{
    const form=new URLSearchParams();
    form.set('grant_type','authorization_code');form.set('code',code);form.set('redirect_uri',redirectUri);
    if(codeVerifier)form.set('code_verifier',codeVerifier);
    const headers={accept:'application/json','content-type':'application/x-www-form-urlencoded','user-agent':'Flivanto'};
    if(providerId==='x'){
      // RFC 6749: Client-ID/Secret vor Basic-Auth URL-kodieren.
      headers.authorization='Basic '+btoa(`${encodeURIComponent(clientId)}:${encodeURIComponent(clientSecret)}`);
    }else{
      form.set(p.clientIdParam||'client_id',clientId);
      form.set('client_secret',providerId==='apple'?await appleClientSecret(env):clientSecret);
    }
    const tokenUrl=typeof p.tokenUrl==='function'?p.tokenUrl(env):p.tokenUrl;
    response=await socialFetch(tokenUrl,{method:'POST',headers,body:form});
  }
  const data=await response.json().catch(()=>({}));
  if(!response.ok||data.error||!data.access_token)throw new Error('provider token exchange failed');
  return data;
}
async function hmacSha256Hex(secret,text){
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const sig=new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(text)));
  return [...sig].map(x=>x.toString(16).padStart(2,'0')).join('');
}
async function socialProfile(env,providerId,tokenData,nonce,appleUserJson){
  // Provider-Tokens bleiben im Arbeitsspeicher: nie DB, nie Frontend.
  // Avatar-URLs fremder Anbieter werden nicht gespeichert (Tracking/
  // Altbestand-PII); avatarUrl ist deshalb immer null, bis es echte
  // eigene Media-Speicherung gibt.
  const accessToken=tokenData.access_token;
  const bearer={authorization:`Bearer ${accessToken}`,accept:'application/json','user-agent':'Flivanto'};
  let data=null,claims=null;
  if(providerId==='google'||providerId==='microsoft'||providerId==='apple'){
    claims=await verifySocialIdToken(env,providerId,tokenData.id_token,nonce);
  }
  if(providerId==='google'){
    const r=await socialFetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    if(data.sub!==claims.sub)throw new Error('provider subject mismatch');
    // P0-4: E-Mail und Verifiziert-Flag nur als Paar aus derselben
    // Quelle; ID-Token-E-Mail muss dieselbe sein, sonst unverifiziert.
    const email=normalizeEmail(data.email)||null;
    const claimsEmail=normalizeEmail(claims.email)||null;
    const emailVerified=!!email&&isValidEmail(email)&&data.email_verified===true
      &&(!claimsEmail||claimsEmail===email);
    return {subject:socialSubject(data.sub),email:email&&isValidEmail(email)?email:null,emailVerified,displayName:socialDisplayName(data.name),usernameHint:socialUsernameHint((data.email||'').split('@')[0]),avatarUrl:null};
  }
  if(providerId==='microsoft'){
    const r=await socialFetch('https://graph.microsoft.com/oidc/userinfo',{headers:bearer});
    if(r.ok)data=await r.json();
    // P0-4: preferred_username (UPN) ist ein Login-Name, keine
    // bestaetigte E-Mail, und faellt als Quelle weg. Verifiziert
    // zaehlt die E-Mail nur mit Domain-Eigentumsnachweis
    // (xms_edov / verified_primary_email); sonst ehrlich ueber den
    // Bestaetigungslink. Vor Aktivierung gegen die echte Entra-App
    // verifizieren, ob diese Claims geliefert werden.
    const email=normalizeEmail((data&&data.email)||claims.email)||null;
    const emailVerified=!!email&&isValidEmail(email)&&(
      claims.xms_edov===true||claims.xms_edov==='true'
      ||normalizeEmail(claims.verified_primary_email||'')===email);
    return {subject:socialSubject(claims.sub),email:email&&isValidEmail(email)?email:null,emailVerified,displayName:socialDisplayName((data&&data.name)||claims.name),usernameHint:socialUsernameHint(email?email.split('@')[0]:''),avatarUrl:null};
  }
  if(providerId==='apple'){
    let firstName='',lastName='';
    try{const parsed=appleUserJson?JSON.parse(appleUserJson):null;firstName=parsed?.name?.firstName||'';lastName=parsed?.name?.lastName||''}catch(e){}
    const email=normalizeEmail(claims.email)||null;
    const emailVerified=!!email&&isValidEmail(email)&&(claims.email_verified===true||claims.email_verified==='true');
    return {subject:socialSubject(claims.sub),email:email&&isValidEmail(email)?email:null,emailVerified,displayName:socialDisplayName(`${firstName} ${lastName}`),usernameHint:socialUsernameHint(email?email.split('@')[0]:''),avatarUrl:null};
  }
  if(providerId==='facebook'){
    const proof=await hmacSha256Hex(envValue(env,'FACEBOOK_CLIENT_SECRET'),accessToken);
    // Access-Token als Bearer statt Query (P1-9); appsecret_proof ist
    // ein HMAC, kein Secret, und bleibt Query-Parameter.
    const q=new URLSearchParams({fields:'id,name,email',appsecret_proof:proof});
    const r=await socialFetch(`https://graph.facebook.com/me?${q}`,{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    const email=normalizeEmail(data.email)||null;
    return {subject:socialSubject(data.id),email:email&&isValidEmail(email)?email:null,emailVerified:false,displayName:socialDisplayName(data.name),usernameHint:socialUsernameHint(email?email.split('@')[0]:data.name),avatarUrl:null};
  }
  if(providerId==='tiktok'){
    const subject=socialSubject(tokenData.open_id);
    const r=await socialFetch('https://open.tiktokapis.com/v2/user/info/?fields=open_id,union_id,display_name',{headers:bearer});
    if(r.ok){const body=await r.json().catch(()=>({}));data=body.data?.user||null}
    if(data&&String(data.open_id)!==subject)throw new Error('provider subject mismatch');
    return {subject,email:null,emailVerified:false,displayName:socialDisplayName(data?.display_name),usernameHint:null,avatarUrl:null};
  }
  if(providerId==='instagram'){
    const subject=socialSubject(tokenData.user_id);
    // Instagram-Graph verlangt das Token als Query-Parameter; TLS
    // schuetzt den Transport, die URL wird nirgends geloggt.
    const q=new URLSearchParams({fields:'user_id,username,name,account_type',access_token:accessToken});
    const r=await socialFetch(`https://graph.instagram.com/me?${q}`,{headers:{accept:'application/json'}});
    if(r.ok)data=await r.json().catch(()=>null);
    if(data&&data.user_id!==undefined&&String(data.user_id)!==subject)throw new Error('provider subject mismatch');
    return {subject,email:null,emailVerified:false,displayName:socialDisplayName(data?.name||data?.username),usernameHint:socialUsernameHint(data?.username),avatarUrl:null};
  }
  if(providerId==='github'){
    const r=await socialFetch('https://api.github.com/user',{headers:{...bearer,'x-github-api-version':'2022-11-28'}});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    let email=normalizeEmail(data.email)||null,emailVerified=false;
    if(email&&!isValidEmail(email))email=null;
    const er=await socialFetch('https://api.github.com/user/emails',{headers:{...bearer,'x-github-api-version':'2022-11-28'}});
    if(er.ok){
      const emails=await er.json().catch(()=>[]);
      // noreply-Adressen sind nicht zustellbar (Bestaetigungs-Mail kaeme
      // nie an) und zaehlen nicht als Konto-E-Mail.
      const usable=(Array.isArray(emails)?emails:[]).filter(x=>x&&x.verified
        &&isValidEmail(normalizeEmail(x.email))
        &&!normalizeEmail(x.email).endsWith('@users.noreply.github.com'));
      const chosen=usable.find(x=>x.primary)||usable[0];
      if(chosen){email=normalizeEmail(chosen.email);emailVerified=true}
      else if(email&&email.endsWith('@users.noreply.github.com'))email=null;
    }
    return {subject:socialSubject(data.id),email,emailVerified,displayName:socialDisplayName(data.name||data.login),usernameHint:socialUsernameHint(data.login),avatarUrl:null};
  }
  if(providerId==='discord'){
    const r=await socialFetch('https://discord.com/api/users/@me',{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    const email=normalizeEmail(data.email)||null;
    return {subject:socialSubject(data.id),email:email&&isValidEmail(email)?email:null,emailVerified:!!email&&isValidEmail(email)&&data.verified===true,displayName:socialDisplayName(data.global_name||data.username),usernameHint:socialUsernameHint(data.username),avatarUrl:null};
  }
  if(providerId==='x'){
    const r=await socialFetch('https://api.x.com/2/users/me?user.fields=username,name,confirmed_email',{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    const body=await r.json().catch(()=>({}));
    data=body.data;
    const email=normalizeEmail(data?.confirmed_email)||null;
    return {subject:socialSubject(data?.id),email:email&&isValidEmail(email)?email:null,emailVerified:!!email&&isValidEmail(email),displayName:socialDisplayName(data?.name||data?.username),usernameHint:socialUsernameHint(data?.username),avatarUrl:null};
  }
  throw new Error('unknown provider');
}
async function handleSocialStart(request,env,url){
  const body=await safeBody(request);
  const providerId=typeof body.provider==='string'?body.provider:'';
  const provider=socialProvider(providerId);
  if(!provider)return json({ok:false,code:'social_provider_unknown',error:'Dieses Netzwerk ist nicht vorgesehen.'},400);
  if(!socialEnabled(env,providerId))return json({ok:false,code:'social_not_activated',error:`${provider.label}-Anmeldung ist noch nicht aktiviert. Es fehlen die echten OAuth-Zugangsdaten des Betreibers.`},503);
  // P1-4: Nur auf der kanonischen Origin starten (keine Preview-Domain).
  if(url.origin!==canonicalAppOrigin(env))return json({ok:false,code:'social_not_activated',error:`${provider.label}-Anmeldung ist auf dieser Adresse nicht aktiviert.`},503);
  if(body.website)return json({ok:false,error:'Anmeldung abgelehnt'},400);
  if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
  if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
  // device_id ist optional (Mehrgeraete-Anmeldung). Nur wenn der
  // Client eine mitschickt, wird der Social-Flow an sie gebunden;
  // ohne sie gilt ein fester Platzhalter-Hash (State-Cookie schuetzt).
  await ensureSocialTables(env);
  await cleanupSocialArtifacts(env);
  const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
  if(!(await socialRateLimit(env,`start:${providerId}:${ipHash}`,10,15)))
    return json({ok:false,error:'Zu viele Anmeldeversuche. Bitte später erneut versuchen.'},429,{'retry-after':'900'});
  const state=randomToken();
  const nonce=provider.oidc?randomToken():null;
  const codeVerifier=provider.pkce?(randomToken()+randomToken()).slice(0,96):null;
  const deviceHash=await sha256(typeof body.device_id==='string'&&body.device_id.trim()&&body.device_id.trim().length<=256?body.device_id.trim():'flivanto-no-device');
  await env.DB.prepare(`INSERT INTO oauth_states (state_hash,provider,code_verifier,nonce,device_hash,expires_at) VALUES (?,?,?,?,?,datetime('now','+${SOCIAL_STATE_MINUTES} minutes'))`).bind(await sha256(state),providerId,codeVerifier,nonce,deviceHash).run();
  const authUrl=new URL(provider.authUrl(env));
  authUrl.searchParams.set(provider.clientIdParam||'client_id',envValue(env,provider.clientIdEnv));
  authUrl.searchParams.set('redirect_uri',socialRedirectUri(env,providerId));
  authUrl.searchParams.set('response_type','code');
  authUrl.searchParams.set('scope',provider.scope);
  authUrl.searchParams.set('state',state);
  if(nonce)authUrl.searchParams.set('nonce',nonce);
  if(codeVerifier){
    authUrl.searchParams.set('code_challenge',base64UrlBytes(await sha256Bytes(codeVerifier)));
    authUrl.searchParams.set('code_challenge_method','S256');
  }
  if(providerId==='apple')authUrl.searchParams.set('response_mode','form_post');
  if(providerId==='google'){authUrl.searchParams.set('access_type','online');authUrl.searchParams.set('prompt','select_account')}
  return json({ok:true,provider:providerId,authorize_url:authUrl.toString()},200,{'set-cookie':socialSetCookie(url,'state',state,SOCIAL_STATE_MINUTES*60,providerId)});
}
function socialRedirect(env,url,status,providerId,extraHeaders={}){
  const target=new URL('/',canonicalAppOrigin(env)||url.origin);
  target.searchParams.set('social',status);
  if(providerId)target.searchParams.set('provider',providerId);
  return new Response(null,{status:303,headers:responseHeaders({location:target.toString(),'cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff'},extraHeaders)});
}
async function handleSocialCallback(request,env,url,providerId){
  const provider=socialProvider(providerId);
  if(!provider||!socialEnabled(env,providerId))return socialRedirect(env,url,'not-activated',providerId);
  if(url.origin!==canonicalAppOrigin(env))return socialRedirect(env,url,'error',providerId);
  let code='',state='',providerError='',appleUserJson=null;
  if(request.method==='POST'){
    if(providerId!=='apple')return socialRedirect(env,url,'error',providerId);
    const form=await request.formData().catch(()=>null);
    if(!form)return socialRedirect(env,url,'error',providerId);
    code=String(form.get('code')||'');state=String(form.get('state')||'');providerError=String(form.get('error')||'');appleUserJson=form.get('user')?String(form.get('user')):null;
  }else{
    code=url.searchParams.get('code')||'';state=url.searchParams.get('state')||'';providerError=url.searchParams.get('error')||'';
  }
  // State-Cookie nur loeschen, wenn der Aufruf zum laufenden Flow
  // gehoert (Cookie == State-Parameter). Ein fremder Top-Level-Aufruf
  // mit ?error=x darf den Flow im Opfer-Browser nicht abbrechen.
  const cookieState=socialCookieValue(request,url,'state')||'';
  const stateMatches=isHex64(state)&&timingSafeEqual(cookieState,state);
  const clearState=stateMatches?{'set-cookie':socialClearCookie(url,'state',providerId)}:{};
  if(providerError)return socialRedirect(env,url,'cancelled',providerId,clearState);
  if(!code||!stateMatches)return socialRedirect(env,url,'error',providerId,clearState);
  await ensureSocialTables(env);
  await cleanupSocialArtifacts(env);
  const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
  if(!(await socialRateLimit(env,`callback:${providerId}:${ipHash}`,30,15)))
    return socialRedirect(env,url,'error',providerId,clearState);
  const stateHash=await sha256(state);
  const row=await env.DB.prepare("SELECT provider,code_verifier,nonce,device_hash FROM oauth_states WHERE state_hash=? AND provider=? AND used_at IS NULL AND expires_at>datetime('now')").bind(stateHash,providerId).first();
  if(!row)return socialRedirect(env,url,'error',providerId,clearState);
  // P0-2: Alt-State-Zeilen ohne Nonce/PKCE/Geraete-Hash sind ein
  // Downgrade und werden verworfen statt durchgelassen.
  const stateRowValid=isHex64(row.device_hash)
    &&(!provider.oidc||isHex64(row.nonce))
    &&(!provider.pkce||(typeof row.code_verifier==='string'
      &&row.code_verifier.length>=43&&row.code_verifier.length<=128
      &&/^[A-Za-z0-9._~-]+$/.test(row.code_verifier)));
  if(!stateRowValid){
    await env.DB.prepare('DELETE FROM oauth_states WHERE state_hash=?').bind(stateHash).run();
    return socialRedirect(env,url,'error',providerId,clearState);
  }
  // Atomar beanspruchen und Verifier/Nonce sofort wischen (P1-9).
  const claim=await env.DB.prepare("UPDATE oauth_states SET used_at=CURRENT_TIMESTAMP,code_verifier=NULL,nonce=NULL WHERE state_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(stateHash).run();
  if(!claim.meta||!claim.meta.changes)return socialRedirect(env,url,'error',providerId,clearState);
  try{
    const tokenData=await socialTokenExchange(env,providerId,code,row.code_verifier);
    const profile=await socialProfile(env,providerId,tokenData,row.nonce,appleUserJson);
    const subject=socialSubject(profile.subject);
    const profileEmail=profile.email&&isValidEmail(profile.email)?profile.email:null;
    const profileEmailVerified=!!profileEmail&&profile.emailVerified===true;
    let existingUserId=null;
    const identities=await env.DB.prepare('SELECT user_id FROM social_identities WHERE provider=? AND provider_user_id=?').bind(providerId,subject).all();
    const identityRows=(identities&&identities.results)||[];
    if(identityRows.length>1)throw new Error('duplicate identity');
    if(identityRows.length===1)existingUserId=identityRows[0].user_id;
    else if(profileEmail&&profileEmailVerified){
      // Auto-Verknuepfung nur an ein eindeutig gefundenes, verifiziertes,
      // nicht gesperrtes Konto - und nie an ein Admin-Konto (P1-1: Admin
      // nur ueber bereits verknuepfte Identitaet, nicht per E-Mail).
      const matches=await env.DB.prepare('SELECT id,is_admin,is_banned FROM users WHERE lower(email)=? AND email_verified_at IS NOT NULL').bind(profileEmail).all();
      const matchRows=(matches&&matches.results)||[];
      if(matchRows.length===1&&!matchRows[0].is_admin&&!matchRows[0].is_banned)
        existingUserId=matchRows[0].id;
    }
    if(existingUserId){
      const existing=await env.DB.prepare('SELECT is_banned FROM users WHERE id=?').bind(existingUserId).first();
      if(!existing||existing.is_banned)return socialRedirect(env,url,'error',providerId,clearState);
    }
    const pendingToken=randomToken();
    await env.DB.prepare(`INSERT INTO social_pending_logins (token_hash,provider,provider_user_id,existing_user_id,email,email_verified,display_name,username_hint,avatar_url,device_hash,expires_at) VALUES (?,?,?,?,?,?,?,?,?,?,datetime('now','+${SOCIAL_PENDING_MINUTES} minutes'))`)
      .bind(await sha256(pendingToken),providerId,subject,existingUserId,profileEmail,profileEmailVerified?1:0,socialDisplayName(profile.displayName),profile.usernameHint,null,row.device_hash).run();
    const headers=new Headers();
    headers.append('set-cookie',socialClearCookie(url,'state',providerId));
    headers.append('set-cookie',socialSetCookie(url,'pending',pendingToken,SOCIAL_PENDING_MINUTES*60,providerId));
    return socialRedirect(env,url,'complete',providerId,headers);
  }catch(e){
    if(e&&e.code==='social_schema_invalid')throw e;
    return socialRedirect(env,url,'error',providerId,clearState);
  }
}
async function socialPendingRow(request,env,url){
  const pendingCookie=socialCookieValue(request,url,'pending')||'';
  if(!isHex64(pendingCookie))return null;
  await ensureSocialTables(env);
  const row=await env.DB.prepare("SELECT * FROM social_pending_logins WHERE token_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(await sha256(pendingCookie)).first();
  // P0-2: Ungueltige Altbestand-Zeile gilt als abgelaufen (410),
  // nie als Berechtigung und nie als 500.
  return validSocialPending(row)?row:null;
}
async function handleSocialPending(request,env,url){
  const pending=await socialPendingRow(request,env,url);
  if(!pending)return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
  if(!(await socialRateLimit(env,`pending:${pending.token_hash}`,60,30)))
    return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
  let requiresBirthdate=true,existingAccount=false,city=serverCity(request);
  if(pending.existing_user_id){
    const user=await env.DB.prepare('SELECT birthdate,city FROM users WHERE id=?').bind(pending.existing_user_id).first();
    if(!user)return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
    existingAccount=true;
    const age=ageFromBirthdate(user.birthdate);
    requiresBirthdate=!(age!==null&&age>=18);
    city=user.city||city;
  }
  return json({ok:true,pending:{provider:pending.provider,label:SOCIAL_PROVIDERS[pending.provider].label,existing_account:existingAccount,requires_birthdate:requiresBirthdate,email:pending.email,email_verified:pending.email_verified===1,display_name:pending.display_name,username_hint:pending.username_hint,city}});
}
async function handleSocialComplete(request,env,url){
  await ensureDatingTables(env); // Profil-Spalten mit show_city/show_distance Default 0
  const body=await safeBody(request);
  if(body.website)return json({ok:false,error:'Anmeldung abgelehnt'},400);
  if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
  if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
  const pending=await socialPendingRow(request,env,url);
  if(!pending)return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
  // device_id optional: Nur wenn Start UND Abschluss eine mitschicken,
  // muessen sie uebereinstimmen (Flow-Schutz). Kein Geraete-Limit.
  if(typeof body.device_id==='string'&&body.device_id.trim()&&body.device_id.trim().length<=256){
    const deviceHash=await sha256(body.device_id.trim());
    const noDeviceHash=await sha256('flivanto-no-device');
    if(!timingSafeEqual(pending.device_hash,noDeviceHash)&&!timingSafeEqual(deviceHash,pending.device_hash))
      return json({ok:false,code:'social_device_mismatch',error:'Diese Social-Anmeldung wurde in einem anderen Browser gestartet. Bitte starte sie hier erneut.'},409);
  }
  // Pending wird beim Beanspruchen geloescht statt mit PII als
  // used_at-Zeile liegen zu bleiben (P1-9). Atomar: genau ein Erfolg.
  const claimPending=async()=>{
    const claim=await env.DB.prepare("DELETE FROM social_pending_logins WHERE token_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(pending.token_hash).run();
    return !!(claim.meta&&claim.meta.changes);
  };
  const pendingGone=()=>json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
  // P1-3: Jeden Complete-Versuch zaehlen, BEVOR Existenz von
  // Benutzername/E-Mail verraten wird (Enumeration-Orakel). Nach
  // 10 Versuchen ist das Pending entwertet.
  if(!(await socialRateLimit(env,`complete:${pending.token_hash}`,10,30))){
    await claimPending();
    return pendingGone();
  }
  await cleanupSocialArtifacts(env);
  if(pending.existing_user_id){
    const user=await env.DB.prepare('SELECT id,username,display_name,email,city,birthdate,email_verified_at,is_admin,is_banned,role FROM users WHERE id=?').bind(pending.existing_user_id).first();
    if(!user){await claimPending();return pendingGone()}
    if(user.is_banned){await claimPending();return json({ok:false,error:'Dieses Konto ist gesperrt'},403,{'set-cookie':socialClearCookie(url,'pending',pending.provider)})}
    // P0-2: Berechtigung neu ableiten statt existing_user_id zu
    // vertrauen. Entweder die Identitaet gehoert genau diesem Konto,
    // oder die anbieter-bestaetigte E-Mail passt zur verifizierten
    // Konto-E-Mail. Admin-Konten: kein Auto-Link per E-Mail (P1-1).
    const identity=await env.DB.prepare('SELECT user_id FROM social_identities WHERE provider=? AND provider_user_id=?').bind(pending.provider,pending.provider_user_id).first();
    const identityMatches=!!identity&&identity.user_id===user.id;
    const emailLinkOk=!identity&&pending.email_verified===1&&!!pending.email
      &&isValidEmail(normalizeEmail(pending.email))
      &&normalizeEmail(pending.email)===normalizeEmail(user.email||'')
      &&!!user.email_verified_at&&!user.is_admin;
    if(!identityMatches&&!emailLinkOk){
      await claimPending();
      return json({ok:false,code:'social_link_not_proven',error:'Diese Social-Anmeldung konnte nicht sicher zugeordnet werden. Bitte starte sie erneut.'},409,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
    }
    // P1-1: Zweite Identitaet desselben Anbieters bekommt keine
    // stille Session (frueher INSERT OR IGNORE auf UNIQUE-Konflikt).
    const sameProvider=await env.DB.prepare('SELECT provider_user_id FROM social_identities WHERE user_id=? AND provider=?').bind(user.id,pending.provider).first();
    if(sameProvider&&sameProvider.provider_user_id!==pending.provider_user_id){
      await claimPending();
      return json({ok:false,code:'social_identity_conflict',error:'Für dieses Netzwerk ist schon ein anderes Konto mit deinem Flivanto-Konto verbunden. Es wurde keine Anmeldung erstellt.'},409,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
    }
    const isNewLink=!identityMatches;
    // Alter 18-120 Europe/Berlin (Altbestand): Nur fehlendes
    // Geburtsdatum darf einmalig nachgetragen werden, vorhandene
    // ungueltige/<18/>120-Werte nie ueberschrieben. Geschrieben wird
    // erst nach allen Pruefungen im Batch unten (P1-2).
    let birthdateToFill=null;
    const age=ageFromBirthdate(user.birthdate);
    if(age===null||age<18){
      if(user.birthdate!==null&&user.birthdate!==undefined&&user.birthdate!==''){
        await claimPending();
        return json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Mit diesem Konto ist keine Anmeldung möglich.'},403,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
      }
      const check=validateRegistrationBirthdate(body.birthdate);
      if(!check.ok)return json({ok:false,error:check.error,code:check.code},check.status);
      birthdateToFill=check.birthdate;
    }
    // P1-2: E-Mail-Status VOR Identitaet/Geburtstag pruefen.
    // Unverifiziert -> Bestaetigungs-Mail, aber nichts binden.
    if(!user.email_verified_at){
      if(!(await claimPending()))return pendingGone();
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
      await env.DB.prepare('UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL').bind(user.id).run();
      const verificationValue=randomToken();
      await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(user.id,await sha256(verificationValue)).run();
      const sent=await sendVerificationEmail(env,user.email,user.display_name,`${emailLinkOrigin(env,url)}/api/verify-email?token=${verificationValue}`);
      return json({ok:false,code:'email_not_verified',email_sent:sent,error:sent?'Bitte bestätige zuerst deine E-Mail-Adresse. Wir haben dir eine neue Bestätigungs-E-Mail gesendet.':'Bitte bestätige zuerst deine E-Mail-Adresse. Die E-Mail konnte gerade nicht gesendet werden.'},403,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
    }
    // Mehrere Geraete erlaubt: keine Geraetebindung, keine
    // Geraetewechsel-E-Mail, bestehende Sessions bleiben.
    // Stadt Bestandskonto: fehlende Stadt einmalig serverseitig
    // nachtragen, nie Client-Wert; ohne erkannte Stadt kein Abschluss.
    let cityToFill=null;
    if(!user.city||!String(user.city).trim()){
      cityToFill=serverCity(request);
      if(!cityToFill)return json({ok:false,error:CITY_UNDETECTED_ERROR,code:'city_not_detected'},503);
    }
    if(!(await claimPending()))return pendingGone();
    const stmts=[];
    if(birthdateToFill)stmts.push(env.DB.prepare("UPDATE users SET birthdate=? WHERE id=? AND (birthdate IS NULL OR birthdate='')").bind(birthdateToFill,user.id));
    if(cityToFill)stmts.push(env.DB.prepare("UPDATE users SET city=? WHERE id=? AND (city IS NULL OR trim(city)='')").bind(cityToFill,user.id));
    if(isNewLink)stmts.push(env.DB.prepare('INSERT INTO social_identities (user_id,provider,provider_user_id,email_at_link,last_login_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP)').bind(user.id,pending.provider,pending.provider_user_id,null));
    else stmts.push(env.DB.prepare('UPDATE social_identities SET last_login_at=CURRENT_TIMESTAMP WHERE provider=? AND provider_user_id=? AND user_id=?').bind(pending.provider,pending.provider_user_id,user.id));
    stmts.push(env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(user.id));
    stmts.push(env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(user.id));
    try{
      await env.DB.batch(stmts);
    }catch(e){
      if(e&&/unique|constraint/i.test(String(e.message||e)))
        return json({ok:false,code:'social_identity_conflict',error:'Diese Social-Anmeldung steht im Konflikt mit einer vorhandenen Verbindung. Es wurde keine Anmeldung erstellt. Bitte starte sie erneut.'},409,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
      throw e;
    }
    if(birthdateToFill)user.birthdate=birthdateToFill;
    if(cityToFill)user.city=cityToFill;
    if(isNewLink){
      // Erst-Verknuepfung: alte Sessions widerrufen, Audit-Eintrag und
      // Benachrichtigungs-E-Mail an die Konto-Adresse (P1-1/P1-8).
      await ensureSessionsTable(env);
      await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(user.id).run();
      try{await env.DB.prepare("INSERT INTO social_link_events (user_id,provider,event) VALUES (?,?, 'linked')").bind(user.id,pending.provider).run()}catch(e){}
      await sendSocialLinkEmail(env,user,SOCIAL_PROVIDERS[pending.provider].label);
    }
    const sessionTokenValue=await createSession(env,user.id,request);
    const headers=new Headers();
    headers.append('set-cookie',sessionSetCookie(url,sessionTokenValue));
    headers.append('set-cookie',socialClearCookie(url,'pending',pending.provider));
    return json({ok:true,user:selfUser(user),provider:pending.provider,session:{expires_in:SESSION_MAX_AGE}},200,headers);
  }
  // Neuanlage: erst alles validieren, dann Pending beanspruchen,
  // dann schreiben; bei Batch-Fehler Waisen-Konto zurueckabwickeln.
  const username=normalizeUsername(body.username||pending.username_hint);
  const displayName=normalizeDisplayName(body.display_name||pending.display_name);
  const email=normalizeEmail(body.email||pending.email);
  if(!username||!displayName||!email||!body.birthdate)return json({ok:false,error:'Benutzername, Name, E-Mail und Geburtstag sind Pflicht'},400);
  if(BIDI_OR_INVISIBLE.test(displayName))return json({ok:false,code:'display_name_invalid',error:'Anzeigename: bitte ohne versteckte Sonderzeichen.'},400);
  const birthdateCheck=validateRegistrationBirthdate(body.birthdate);
  if(!birthdateCheck.ok)return json({ok:false,error:birthdateCheck.error,code:birthdateCheck.code},birthdateCheck.status);
  if(!isValidUsername(username))return json({ok:false,code:'username_invalid',error:'Benutzername: bitte 3 bis 30 Zeichen, nur Buchstaben, Zahlen, Punkt, Unterstrich oder Bindestrich (keine Leerzeichen).'},400);
  if(!isValidEmail(email))return json({ok:false,code:'email_invalid',error:'Bitte eine gültige E-Mail-Adresse eingeben.'},400);
  if(displayName.length>50)return json({ok:false,code:'display_name_invalid',error:'Anzeigename: bitte höchstens 50 Zeichen.'},400);
  const city=serverCity(request);
  if(!city)return json({ok:false,error:CITY_UNDETECTED_ERROR,code:'city_not_detected'},503);
  const orphanIdentity=await env.DB.prepare('SELECT user_id FROM social_identities WHERE provider=? AND provider_user_id=?').bind(pending.provider,pending.provider_user_id).first();
  if(orphanIdentity){
    await claimPending();
    return json({ok:false,code:'social_link_not_proven',error:'Diese Social-Anmeldung konnte nicht sicher zugeordnet werden. Bitte starte sie erneut.'},409,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
  }
  const existingUser=await env.DB.prepare('SELECT id FROM users WHERE lower(username)=? OR lower(email)=?').bind(username,email).first();
  if(existingUser)return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich mit dem vorhandenen Konto an; eine Verknüpfung mit unverifizierter Netzwerk-E-Mail ist aus Sicherheitsgründen nicht möglich.'},409);
  const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
  const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,email).first();
  if(attempts&&attempts.count>=5)return json({ok:false,error:'Zu viele Versuche. Bitte später erneut versuchen.'},429);
  if(!(await claimPending()))return pendingGone();
  await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,email).run();
  const providerEmailVerified=pending.email_verified===1&&!!pending.email
    &&isValidEmail(normalizeEmail(pending.email))&&normalizeEmail(pending.email)===email;
  let userId=null;
  try{
    const result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,avatar_url,city,birthdate,email_verified_at) VALUES (?,?,?,?,?,?,?,CASE WHEN ? THEN CURRENT_TIMESTAMP ELSE NULL END)')
      .bind(username,displayName,email,null,null,city,birthdateCheck.birthdate,providerEmailVerified?1:0).run();
    userId=result.meta.last_row_id;
    await env.DB.batch([
      env.DB.prepare('INSERT INTO social_identities (user_id,provider,provider_user_id,email_at_link,last_login_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP)').bind(userId,pending.provider,pending.provider_user_id,null),
      env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(userId),
      env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId)
    ]);
  }catch(e){
    // Rueckabwicklung: kein Waisen-Konto, das Benutzername/E-Mail
    // blockiert, wenn die Identitaet im Rennen verloren ging.
    if(userId)try{await env.DB.prepare('DELETE FROM users WHERE id=?').bind(userId).run()}catch(_){}
    if(e&&/unique|constraint/i.test(String(e.message||e)))
      return json({ok:false,code:'account_exists',error:'Benutzername, E-Mail oder Netzwerk-Konto ist schon registriert. Bitte melde dich mit dem vorhandenen Konto an.'},409,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
    throw e;
  }
  try{await env.DB.prepare("INSERT INTO social_link_events (user_id,provider,event) VALUES (?,?, 'created')").bind(userId,pending.provider).run()}catch(e){}
  const user=await env.DB.prepare('SELECT id,username,display_name,email,city,is_admin,role FROM users WHERE id=?').bind(userId).first();
  if(!providerEmailVerified){
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    const verificationValue=randomToken();
    await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,await sha256(verificationValue)).run();
    const sent=await sendVerificationEmail(env,email,displayName,`${emailLinkOrigin(env,url)}/api/verify-email?token=${verificationValue}`);
    return json({ok:true,created:true,email_verified:false,email_sent:sent,city,message:sent?'Konto erstellt. Bitte bestätige deine E-Mail-Adresse über den Link in deinem Postfach; danach kommst du direkt in die App.':'Konto erstellt, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte lasse sie dir im Anmeldebereich erneut senden.'},201,{'set-cookie':socialClearCookie(url,'pending',pending.provider)});
  }
  const sessionTokenValue=await createSession(env,userId,request);
  const headers=new Headers();
  headers.append('set-cookie',sessionSetCookie(url,sessionTokenValue));
  headers.append('set-cookie',socialClearCookie(url,'pending',pending.provider));
  return json({ok:true,created:true,email_verified:true,user:selfUser(user),provider:pending.provider,city,session:{expires_in:SESSION_MAX_AGE}},201,headers);
}
async function handleSocialUnlink(request,env,url){
  // Verknuepfung widerrufen (P1-1): nur eingeloggt (requireAdult),
  // nur "Ich bin kein Roboter", nie die letzte Anmeldemethode loeschen.
  const auth=await requireAdult(request,env);if(auth.error)return auth.error;
  const body=await safeBody(request);
  if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
  const providerId=typeof body.provider==='string'?body.provider:'';
  if(!socialProvider(providerId))return json({ok:false,code:'social_provider_unknown',error:'Dieses Netzwerk ist nicht vorgesehen.'},400);
  await ensureSocialTables(env);
  const me=auth.user;
  const identity=await env.DB.prepare('SELECT id FROM social_identities WHERE user_id=? AND provider=?').bind(me.id,providerId).first();
  if(!identity)return json({ok:false,code:'social_not_linked',error:'Dieses Netzwerk ist nicht mit deinem Konto verbunden.'},404);
  const account=await env.DB.prepare('SELECT password_hash FROM users WHERE id=?').bind(me.id).first();
  const others=await env.DB.prepare('SELECT COUNT(*) AS count FROM social_identities WHERE user_id=? AND provider<>?').bind(me.id,providerId).first();
  if(!(account&&account.password_hash)&&!(others&&others.count>0))
    return json({ok:false,code:'social_last_login_method',error:'Das ist deine einzige Anmeldemethode. Lege zuerst ein Passwort fest oder verknüpfe ein weiteres Netzwerk, sonst würdest du dich aussperren.'},409);
  await env.DB.prepare('DELETE FROM social_identities WHERE user_id=? AND provider=?').bind(me.id,providerId).run();
  try{await env.DB.prepare("INSERT INTO social_link_events (user_id,provider,event) VALUES (?,?, 'unlinked')").bind(me.id,providerId).run()}catch(e){}
  // Andere Sessions widerrufen, aktuelle bleibt.
  const token=sessionToken(request);
  if(token)await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(me.id,await sha256(token)).run();
  await sendEmail(env,me.email,me.display_name,'Flivanto: Netzwerk-Konto getrennt',
    `<h1>Netzwerk-Konto getrennt, ${escapeHtml(me.display_name)}!</h1>`+
    `<p>Die Verbindung zu ${escapeHtml(SOCIAL_PROVIDERS[providerId].label)} wurde von deinem Flivanto-Konto entfernt. Alle anderen Anmeldungen wurden widerrufen.</p>`+
    `<p>Warst du das nicht? Dann ändere sofort dein Passwort und melde dich beim Support.</p>`);
  return json({ok:true,provider:providerId,unlinked:true});
}

async function revokeAccountArtifacts(env,targetId,includeIdentities){
  // P1-7: Sperre/Loeschung widerruft Social-Pending, Geraetewechsel-
  // und Bestaetigungs-Token explizit, unabhaengig von FK-Cascade im
  // Altbestand. Nur Tabellen/Spalten anfassen, die wirklich existieren,
  // damit eine Uralt-DB die Sperre nicht blockiert. Bei Loeschung
  // zusaetzlich Identitaeten + Geraetebindung (keine Waisen).
  const wanted=[
    ['social_pending_logins','existing_user_id','DELETE FROM social_pending_logins WHERE existing_user_id=?'],
    ['device_change_tokens','user_id','DELETE FROM device_change_tokens WHERE user_id=?'],
    ['email_verification_tokens','user_id','DELETE FROM email_verification_tokens WHERE user_id=?']
  ];
  if(includeIdentities)wanted.push(
    ['social_identities','user_id','DELETE FROM social_identities WHERE user_id=?'],
    ['social_link_events','user_id','DELETE FROM social_link_events WHERE user_id=?'],
    ['device_accounts','user_id','DELETE FROM device_accounts WHERE user_id=?']);
  const stmts=[];
  for(const [table,col,sql] of wanted){
    try{
      const cols=await tableColumns(env,table);
      if(cols&&cols.has(col))stmts.push(env.DB.prepare(sql).bind(targetId));
    }catch(e){}
  }
  return stmts;
}

// --- Shop / Konto-Guthaben ---
// Kauf nur mit vorhandenem Server-Guthaben (Coins oder Diamanten).
// Echtgeld-Aufladung ist ehrlich deaktiviert, bis PayPal/Stripe echt
// verbunden und per Webhook verifiziert sind: keine Fake-Zahlung.
// Kurse (Runde 27, Arbitrage-Fix): Wert 100 Coins = 1,49 EUR,
// 100 Diamanten = 1,00 EUR. Umtausch OHNE Mengenrabatt und mit Spread:
// Diamanten->Coins fair linear (149 Diamanten = 100 Coins, jedes Paket
// exakt grant*1,49), Coins->Diamanten schlechter als fair linear
// (75 Coins = 100 Diamanten statt fair 67,1; jedes Paket exakt
// grant*0,75). Ruecktausch gibt nie mehr als den Einsatz:
// 149 D -> 100 C -> 133,3 D bzw. 75 C -> 100 D -> 67,1 C (Produkt der
// Kurse 0,895 < 1, keine Paket-Kombination erzeugt Guthaben).
const COIN_EUR=0.0149,DIAMOND_EUR=0.01;
// Guthaben-Floor Haupt-Admin (Runde 24): Coins mind. 6.711.409.396
// (=100 Mio. EUR), Diamanten mind. 55.500.000.000 (=555 Mio. EUR),
// gesamt 655 Mio. EUR. Shop-Kauf und Wallet-Adjust duerfen nie darunter.
const MAIN_ADMIN_WALLET_FLOOR={coins:6711409396,diamonds:55500000000};
const walletFloorFor=u=>isMainAdmin(u)?MAIN_ADMIN_WALLET_FLOOR:{coins:0,diamonds:0};
const SHOP_CATEGORIES=[
 {id:'coins',label:'Coins aufladen',icon:'🪙'},
 {id:'diamonds',label:'Diamanten',icon:'💎'},
 {id:'gifts',label:'Geschenke',icon:'🎁'},
 {id:'premium',label:'Premium',icon:'⭐'},
 {id:'boosts',label:'Boosts',icon:'🚀'},
 {id:'profile_effects',label:'Profil-Effekte',icon:'✨'},
 {id:'live_effects',label:'Live-Effekte',icon:'🎥'}
];
const SHOP_CATALOG=[
 {id:'coins_100',category:'coins',name:'100 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:149,grant_type:'coins',grant_amount:100},
 {id:'coins_500',category:'coins',name:'500 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:745,grant_type:'coins',grant_amount:500},
 {id:'coins_1000',category:'coins',name:'1.000 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:1490,grant_type:'coins',grant_amount:1000},
 {id:'coins_5000',category:'coins',name:'5.000 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:7450,grant_type:'coins',grant_amount:5000},
 {id:'coins_10000',category:'coins',name:'10.000 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:14900,grant_type:'coins',grant_amount:10000},
 {id:'diamonds_100',category:'diamonds',name:'100 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:75,grant_type:'diamonds',grant_amount:100},
 {id:'diamonds_500',category:'diamonds',name:'500 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:375,grant_type:'diamonds',grant_amount:500},
 {id:'diamonds_1000',category:'diamonds',name:'1.000 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:750,grant_type:'diamonds',grant_amount:1000},
 {id:'diamonds_5000',category:'diamonds',name:'5.000 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:3750,grant_type:'diamonds',grant_amount:5000},
 {id:'diamonds_10000',category:'diamonds',name:'10.000 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:7500,grant_type:'diamonds',grant_amount:10000},
 {id:'gift_rose',category:'gifts',name:'Rose',icon:'🌹',description:'Nur im echten Flivanto Live mit Coins versendbar (nicht im Feed, Dating oder in der Nähe). Im Shop nicht als Inventar kaufbar; Host erhält Diamanten, keine Auszahlung.',price_coins:1,price_diamonds:2,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_heart',category:'gifts',name:'Herz',icon:'❤️',description:'Nur im echten Flivanto Live mit Coins versendbar (nicht im Feed, Dating oder in der Nähe). Im Shop nicht als Inventar kaufbar; Host erhält Diamanten, keine Auszahlung.',price_coins:5,price_diamonds:8,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_fire',category:'gifts',name:'Feuer',icon:'🔥',description:'Nur im echten Flivanto Live mit Coins versendbar (nicht im Feed, Dating oder in der Nähe). Im Shop nicht als Inventar kaufbar; Host erhält Diamanten, keine Auszahlung.',price_coins:20,price_diamonds:30,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_crown',category:'gifts',name:'Stern',icon:'⭐',description:'Nur im echten Flivanto Live mit Coins versendbar (nicht im Feed, Dating oder in der Nähe). Im Shop nicht als Inventar kaufbar; Host erhält Diamanten, keine Auszahlung.',price_coins:100,price_diamonds:149,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_rocket',category:'gifts',name:'Rakete',icon:'🚀',description:'Nur im echten Flivanto Live mit Coins versendbar (nicht im Feed, Dating oder in der Nähe). Im Shop nicht als Inventar kaufbar; Host erhält Diamanten, keine Auszahlung.',price_coins:1000,price_diamonds:1490,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_castle',category:'gifts',name:'Schloss',icon:'🏰',description:'Nur im echten Flivanto Live mit Coins versendbar (nicht im Feed, Dating oder in der Nähe). Im Shop nicht als Inventar kaufbar; Host erhält Diamanten, keine Auszahlung.',price_coins:5000,price_diamonds:7450,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'premium_7d',category:'premium',name:'Premium 7 Tage',icon:'⭐',description:'⭐ Premium-Zeichen am Namen in Feed, Dating und Kommentaren, bis zu 5 Super-Herzen pro Tag statt 1 und bis zu 50 Dating-Profile pro Laden statt 20. Gilt 7 Tage ab Kauf; Wiederkauf verlängert die Premium-Zeit.',price_coins:700,price_diamonds:1043,grant_type:'entitlement',grant_amount:1,duration_days:7},
 {id:'premium_30d',category:'premium',name:'Premium 30 Tage',icon:'⭐',description:'⭐ Premium-Zeichen am Namen in Feed, Dating und Kommentaren, bis zu 5 Super-Herzen pro Tag statt 1 und bis zu 50 Dating-Profile pro Laden statt 20. Gilt 30 Tage ab Kauf; Wiederkauf verlängert die Premium-Zeit.',price_coins:2000,price_diamonds:2980,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'premium_90d',category:'premium',name:'Premium 90 Tage',icon:'⭐',description:'⭐ Premium-Zeichen am Namen in Feed, Dating und Kommentaren, bis zu 5 Super-Herzen pro Tag statt 1 und bis zu 50 Dating-Profile pro Laden statt 20. Gilt 90 Tage ab Kauf; Wiederkauf verlängert die Premium-Zeit.',price_coins:5000,price_diamonds:7450,grant_type:'entitlement',grant_amount:1,duration_days:90},
 {id:'boost_profile_24h',category:'boosts',name:'Profil-Boost 24 Stunden',icon:'🚀',description:'24 Stunden: Dein Profil wird in Dating-Entdecken und „In der Nähe“ innerhalb derselben Entfernungsstufe vor Profilen ohne Boost einsortiert.',price_coins:300,price_diamonds:447,grant_type:'entitlement',grant_amount:1,duration_days:1},
 {id:'boost_video_24h',category:'boosts',name:'Video-Boost 24 Stunden',icon:'📈',description:'24 Stunden: Deine sichtbaren Videos werden im Feed vor Videos ohne Boost einsortiert.',price_coins:500,price_diamonds:745,grant_type:'entitlement',grant_amount:1,duration_days:1,effect_status:'active'},
 {id:'boost_dating_7d',category:'boosts',name:'Dating-Boost 7 Tage',icon:'💘',description:'7 Tage: Dein Profil wird in Dating-Entdecken innerhalb derselben Entfernungsstufe vor Profilen ohne Boost einsortiert.',price_coins:800,price_diamonds:1192,grant_type:'entitlement',grant_amount:1,duration_days:7},
 {id:'profile_frame_neon',category:'profile_effects',name:'Neon-Profilrahmen',icon:'✨',description:'30 Tage: ✨ Neon-Zeichen und Leucht-Effekt an deinem Namen in Feed, Dating und Kommentaren.',price_coins:250,price_diamonds:373,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'profile_name_flame',category:'profile_effects',name:'Flammen-Name',icon:'🔥',description:'30 Tage: 🔥 Flammen-Zeichen und Feuer-Farbe an deinem Namen in Feed, Dating und Kommentaren.',price_coins:400,price_diamonds:596,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'profile_badge_king',category:'profile_effects',name:'Stern-Abzeichen',icon:'🌟',description:'30 Tage: 🌟 Stern-Abzeichen an deinem Namen in Feed, Dating und Kommentaren.',price_coins:1000,price_diamonds:1490,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'live_hearts',category:'live_effects',name:'Herz-Regen Live-Effekt',icon:'💖',description:'30 Tage: Herz-Regen-Effekt in deinem echten Live.',price_coins:300,price_diamonds:447,grant_type:'entitlement',grant_amount:1,duration_days:30,effect_status:'active'},
 {id:'live_fire',category:'live_effects',name:'Feuer Live-Effekt',icon:'🔥',description:'30 Tage: Feuer-Effekt in deinem echten Live.',price_coins:500,price_diamonds:745,grant_type:'entitlement',grant_amount:1,duration_days:30,effect_status:'active'},
 {id:'live_crown',category:'live_effects',name:'Stern Live-Effekt',icon:'⭐',description:'30 Tage: Stern-Effekt in deinem echten Live.',price_coins:1500,price_diamonds:2235,grant_type:'entitlement',grant_amount:1,duration_days:30,effect_status:'active'}
];
// Topup-Pakete ebenfalls linear ohne Mengenrabatt (1 Coin = 0,0149 EUR,
// 1 Diamant = 0,01 EUR), damit Echtgeld->Coins->Diamanten nie mehr
// Wert erzeugt als eingezahlt. Echtgeld bleibt deaktiviert (503).
const TOPUP_PACKS=[
 {id:'topup_coins_100',name:'100 Coins',coins:100,price_eur:1.49},
 {id:'topup_coins_500',name:'500 Coins',coins:500,price_eur:7.45},
 {id:'topup_coins_1000',name:'1.000 Coins',coins:1000,price_eur:14.9},
 {id:'topup_coins_5000',name:'5.000 Coins',coins:5000,price_eur:74.5},
 {id:'topup_coins_10000',name:'10.000 Coins',coins:10000,price_eur:149},
 {id:'topup_diamonds_500',name:'500 Diamanten',diamonds:500,price_eur:5},
 {id:'topup_diamonds_1000',name:'1.000 Diamanten',diamonds:1000,price_eur:10},
 {id:'topup_diamonds_5000',name:'5.000 Diamanten',diamonds:5000,price_eur:50}
];
let shopTablesReady=false;
async function ensureShopTables(env){
 if(shopTablesReady)return;
 const creates=[
  'CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
  `CREATE TABLE IF NOT EXISTS shop_purchases (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,pay_currency TEXT NOT NULL CHECK(pay_currency IN ('coins','diamonds')),price_amount REAL NOT NULL CHECK(price_amount>0),grant_type TEXT NOT NULL,grant_amount REAL NOT NULL CHECK(grant_amount>0),idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key))`,
  'CREATE INDEX IF NOT EXISTS idx_shop_purchases_user_created ON shop_purchases(user_id,created_at)',
  `CREATE TABLE IF NOT EXISTS user_entitlements (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,quantity INTEGER NOT NULL DEFAULT 0 CHECK(quantity>=0),expires_at TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,item_id))`,
  // Runde 25: echter Geschenke-Versand. applied=0/1 macht Verbrauch
  // idempotent (Retry/Race verbraucht nie ein zweites Geschenk).
  `CREATE TABLE IF NOT EXISTS gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key),CHECK(sender_id<>receiver_id))`,
  'CREATE INDEX IF NOT EXISTS idx_gift_events_receiver_created ON gift_events(receiver_id,created_at DESC,id DESC)',
  'CREATE INDEX IF NOT EXISTS idx_user_entitlements_expiry ON user_entitlements(expires_at)',
  // Snapshot 26: Claim-Tabellen fuer bezahlte Live-Extras und Admin-
  // Wallet-Adjustments. applied 0->2->1 + claim_token macht Abbuchung
  // und Wirkung atomar/idempotent (Retry bucht nie doppelt, Wirkung
  // gibt es nie ohne Abbuchung).
  `CREATE TABLE IF NOT EXISTS live_extra_charges (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,room_id TEXT NOT NULL,action TEXT NOT NULL CHECK(action IN ('boost','fog','hammer','time')),coins INTEGER NOT NULL CHECK(coins>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key))`,
  `CREATE TABLE IF NOT EXISTS wallet_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  'CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL',
  `CREATE TABLE IF NOT EXISTS admin_wallet_adjustments (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER NOT NULL,target_user_id INTEGER NOT NULL,currency TEXT NOT NULL CHECK(currency IN ('coins','diamonds')),delta INTEGER NOT NULL CHECK(delta<>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(actor_id,idempotency_key))`
 ];
 for(const sql of creates)await env.DB.prepare(sql).run();
 // Bestands-DB: applied-Spalte fuer atomaren Kauf nachruesten.
 const cols=await env.DB.prepare('PRAGMA table_info(shop_purchases)').all();
 if(!(cols.results||[]).some(r=>r.name==='applied'))
   await env.DB.prepare('ALTER TABLE shop_purchases ADD COLUMN applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1))').run();
 shopTablesReady=true;
}
function walletView(w){
 const coins=Number(w?.coins||0),diamonds=Number(w?.diamonds||0);
 const coinsEur=Math.round(coins*COIN_EUR*100)/100,diamondsEur=Math.round(diamonds*DIAMOND_EUR*100)/100;
 return {coins,diamonds,coins_eur:coinsEur,diamonds_eur:diamondsEur,total_eur:Math.round((coinsEur+diamondsEur)*100)/100,coin_eur_rate:COIN_EUR,diamonds_per_euro:100,real_money_topup_enabled:false};
}
async function loadWallet(env,userId,user){
 await ensureShopTables(env);
 await env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId).run();
 // Floor auch ohne Migration durchsetzen (Runde 27): Haupt-Admin-Wallet
 // wird nur angehoben (MAX), nie gesenkt. Name allein reicht nicht:
 // isMainAdmin verlangt zusaetzlich Admin-Flag oder Admin-Rang aus der DB.
 if(isMainAdmin(user)&&user.id===userId)
   await env.DB.prepare('UPDATE wallets SET coins=MAX(coins,?),diamonds=MAX(diamonds,?),updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND (coins<? OR diamonds<?)')
     .bind(MAIN_ADMIN_WALLET_FLOOR.coins,MAIN_ADMIN_WALLET_FLOOR.diamonds,userId,MAIN_ADMIN_WALLET_FLOOR.coins,MAIN_ADMIN_WALLET_FLOOR.diamonds).run();
 const w=await env.DB.prepare('SELECT coins,diamonds FROM wallets WHERE user_id=?').bind(userId).first();
 return walletView(w);
}
// Wallet-Transaktionen/Belohnungen: nur echte, angewandte Buchungen
// des eigenen Kontos (Session). Keine erfundenen Belohnungen; normale
// Nutzer ohne Buchungen bekommen ehrlich 0 / leere Liste.
async function loadWalletTransactions(env,userId){
 await ensureShopTables(env);
 try{await ensureLiveTables(env)}catch(e){}
 const safe=async p=>{try{const r=await p;return r.results||[]}catch(e){return[]}};
 let [shop,liveIn,liveOut,giftIn,giftOut,ledger,extras,treasure]=await Promise.all([
  safe(env.DB.prepare('SELECT id,item_id,category,pay_currency,price_amount,grant_type,grant_amount,created_at FROM shop_purchases WHERE user_id=? AND applied=1 ORDER BY created_at DESC,id DESC LIMIT 101').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.gift_name,g.coins,g.diamonds,g.created_at,u.username AS from_username FROM live_gift_events g LEFT JOIN users u ON u.id=g.sender_id WHERE g.host_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.gift_name,g.coins,g.diamonds,g.created_at,u.username AS to_username FROM live_gift_events g LEFT JOIN users u ON u.id=g.host_id WHERE g.sender_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.item_id,g.created_at,u.username AS from_username FROM gift_events g LEFT JOIN users u ON u.id=g.sender_id WHERE g.receiver_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.item_id,g.created_at,u.username AS to_username FROM gift_events g LEFT JOIN users u ON u.id=g.receiver_id WHERE g.sender_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  // Snapshot 42: Ledger (Tausch/Admin/Schatztruhe-Einsatz+Refund/Live-Abo
  // Host-Gutschrift) + Live-Extras + Truhen-Claims fehlten im Export.
  safe(env.DB.prepare('SELECT id,kind,coins_delta,diamonds_delta,created_at FROM wallet_transactions WHERE user_id=? ORDER BY id DESC LIMIT 201').bind(userId).all()),
  safe(env.DB.prepare('SELECT id,action,coins,created_at FROM live_extra_charges WHERE user_id=? AND applied=1 ORDER BY id DESC LIMIT 101').bind(userId).all()),
  safe(env.DB.prepare('SELECT coins,created_at FROM live_treasure_claims WHERE user_id=? AND applied=1 ORDER BY created_at DESC LIMIT 101').bind(userId).all())
 ]);
 // LIMIT+1-Probe: exakt am Limit ist NICHT gekuerzt.
 const sourceTruncated=shop.length>100||liveIn.length>30||liveOut.length>30||giftIn.length>30||giftOut.length>30||ledger.length>200||extras.length>100||treasure.length>100;
 shop=shop.slice(0,100);liveIn=liveIn.slice(0,30);liveOut=liveOut.slice(0,30);giftIn=giftIn.slice(0,30);giftOut=giftOut.slice(0,30);ledger=ledger.slice(0,200);extras=extras.slice(0,100);treasure=treasure.slice(0,100);
 const itemName=id=>(SHOP_CATALOG.find(x=>x.id===id)||{}).name||String(id||'Artikel');
 const transactions=[];
 for(const r of shop){
  const t={id:'shop-'+r.id,kind:'shop',kind_group:(r.category==='premium'?'abo':r.category==='boosts'?'boost':'shop'),title:'Shop: '+itemName(r.item_id),detail:'Kauf im Flivanto Shop',coins_delta:0,diamonds_delta:0,created_at:r.created_at};
  if(r.pay_currency==='coins')t.coins_delta-=Number(r.price_amount||0);else t.diamonds_delta-=Number(r.price_amount||0);
  if(r.grant_type==='coins')t.coins_delta+=Number(r.grant_amount||0);
  if(r.grant_type==='diamonds')t.diamonds_delta+=Number(r.grant_amount||0);
  transactions.push(t);
 }
 let receivedDiamonds=0;
 for(const r of liveIn){receivedDiamonds+=Number(r.diamonds||0);transactions.push({id:'live-'+r.id,kind:'live_reward',kind_group:'live',title:'LIVE-Belohnung: '+String(r.gift_name||'Geschenk'),detail:'Geschenk im Live'+(r.from_username?' von @'+r.from_username:''),coins_delta:0,diamonds_delta:Number(r.diamonds||0),created_at:r.created_at})}
 for(const r of liveOut)transactions.push({id:'live-'+r.id,kind:'live_gift_sent',kind_group:'live',title:'Geschenk im Live gesendet: '+String(r.gift_name||'Geschenk'),detail:'Nur im Live'+(r.to_username?' an @'+r.to_username:''),coins_delta:-Number(r.coins||0),diamonds_delta:0,created_at:r.created_at});
 for(const r of giftIn)transactions.push({id:'gift-'+r.id,kind:'gift_received',kind_group:'live',title:'Geschenk erhalten: '+itemName(r.item_id),detail:r.from_username?'Von @'+r.from_username:'',coins_delta:0,diamonds_delta:0,created_at:r.created_at});
 for(const r of giftOut)transactions.push({id:'gift-'+r.id,kind:'gift_sent',kind_group:'live',title:'Geschenk gesendet: '+itemName(r.item_id),detail:r.to_username?'An @'+r.to_username:'',coins_delta:0,diamonds_delta:0,created_at:r.created_at});
 const ledgerTitle={exchange:'Tausch Coins/Diamanten',admin_adjust:'Admin-Anpassung',live_treasure_create:'Schatztruhe im Live erstellt',live_treasure_refund:'Schatztruhe-Rest zurück',live_subscription_received:'Live-Abo erhalten'};
 for(const r of ledger)transactions.push({id:'ledger-'+r.id,kind:r.kind,kind_group:'wallet',title:ledgerTitle[r.kind]||'Wallet-Buchung',detail:'',coins_delta:Number(r.coins_delta||0),diamonds_delta:Number(r.diamonds_delta||0),created_at:r.created_at});
 for(const r of extras)transactions.push({id:'extra-'+r.id,kind:'live_extra',kind_group:'live',title:'Live-Extra: '+String(r.action||''),detail:'',coins_delta:-Number(r.coins||0),diamonds_delta:0,created_at:r.created_at});
 for(const r of treasure)transactions.push({id:'treasure-'+r.created_at+'-'+r.coins,kind:'live_treasure',kind_group:'live',title:'Schatztruhe im Live',detail:'',coins_delta:Number(r.coins||0),diamonds_delta:0,created_at:r.created_at});
 // Zeitformate normalisieren (ISO-T vs. Leerzeichen), sonst falsche Ordnung.
 transactions.sort((x,y)=>String(y.created_at||'').replace(' ','T').localeCompare(String(x.created_at||'').replace(' ','T')));
 const rewards={received_diamonds:Math.round(receivedDiamonds*100)/100,received_eur:Math.round(receivedDiamonds*DIAMOND_EUR*100)/100,live_gifts_received:liveIn.length,gifts_received:giftIn.length};
 // Snapshot 47: Kappung ehrlich melden (Quelle am Limit oder >200 gesamt).
 const truncated=sourceTruncated||transactions.length>200;
 return {transactions:transactions.slice(0,200),truncated,rewards};
}
async function loadInventory(env,userId){
 await ensureShopTables(env);
 const rows=await env.DB.prepare("SELECT item_id,category,quantity,expires_at,updated_at,(expires_at IS NULL OR expires_at>datetime('now')) AS active FROM user_entitlements WHERE user_id=? AND quantity>0 ORDER BY active DESC,category,item_id").bind(userId).all();
 return (rows.results||[]).map(x=>({...x,active:!!x.active}));
}
// --- Runde 25: echte Berechtigungen (Premium/Effekte/Boosts) ---
// Aktiv nur mit quantity>0 und Ablauf in der Zukunft (oder ohne Ablauf
// bei Geschenken). Abgelaufene Zeilen wirken nie. Boosts werden nur
// intern zur Sortierung genutzt und nie oeffentlich gekennzeichnet;
// Premium/Effekte sind gekaufte Anzeige, kein Admin-/Rang-Zeichen.
async function activeEffectsFor(env,userIds){
 const ids=[...new Set((userIds||[]).filter(id=>Number.isInteger(id)&&id>0))];
 const out=new Map(ids.map(id=>[id,{premium:false,profile_effects:[],profile_boost:false,dating_boost:false,video_boost:false,live_effects:[]}]));
 if(!ids.length)return out;
 await ensureShopTables(env);
 const rows=await env.DB.prepare(`SELECT user_id,item_id,category FROM user_entitlements
   WHERE user_id IN (${ids.map(()=>'?').join(',')}) AND quantity>0
     AND (expires_at IS NULL OR expires_at>datetime('now'))`).bind(...ids).all();
 for(const r of rows.results||[]){
   const e=out.get(r.user_id);if(!e)continue;
   if(r.category==='premium')e.premium=true;
   else if(r.category==='profile_effects')e.profile_effects.push(r.item_id);
   else if(r.item_id==='boost_profile_24h')e.profile_boost=true;
   else if(r.item_id==='boost_dating_7d')e.dating_boost=true;
   else if(r.item_id==='boost_video_24h')e.video_boost=true;
   else if(r.category==='live_effects')e.live_effects.push(r.item_id);
 }
 return out;
}
const effectView=e=>({premium:!!(e&&e.premium),profile_effects:(e&&e.profile_effects)||[],live_effects:(e&&e.live_effects)||[],video_boost:!!(e&&e.video_boost)});
async function hasActivePremium(env,userId){
 const m=await activeEffectsFor(env,[userId]);return !!(m.get(userId)&&m.get(userId).premium);
}
function shopItemView(item){
 return {id:item.id,category:item.category,name:item.name,icon:item.icon,description:item.description,
  price_coins:item.price_coins??null,price_diamonds:item.price_diamonds??null,
  grant_type:item.grant_type,grant_amount:item.grant_amount,duration_days:item.duration_days||null,
  purchasable:item.purchasable!==false,effect_status:item.effect_status||'active'};
}
async function handleShopPurchase(request,env,user){
 const body=await safeBody(request);
 const item=SHOP_CATALOG.find(x=>x.id===body.item_id);
 const currency=body.pay_currency;
 const idempotencyKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
 if(!item)return json({ok:false,code:'shop_item_unknown',error:'Dieser Artikel existiert nicht.'},404);
 if(!['coins','diamonds'].includes(currency))return json({ok:false,code:'shop_currency_invalid',error:'Bitte mit Coins oder Diamanten bezahlen.'},400);
 const price=currency==='coins'?item.price_coins:item.price_diamonds;
 if(!Number.isFinite(price)||price<=0)return json({ok:false,code:'shop_currency_not_available',error:currency==='coins'?'Dieser Artikel kann nur mit Diamanten gekauft werden.':'Dieser Artikel kann nur mit Coins gekauft werden.'},400);
 if(item.purchasable===false)return json({ok:false,code:'gifts_live_only',error:item.name+' gibt es nur im Flivanto Live, nicht als Shop-Inventar. Es wurde nichts abgebucht.'},403);
 if(!/^[A-Za-z0-9_-]{8,100}$/.test(idempotencyKey))return json({ok:false,code:'idempotency_key_invalid',error:'Kauf konnte nicht sicher gestartet werden. Bitte erneut versuchen.'},400);
 if(!await rateLimit(env,user.id,'shop_purchase',30,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Käufe in kurzer Zeit. Bitte kurz warten.'},429);
 await ensureShopTables(env);
 const existing=await env.DB.prepare('SELECT id,item_id,pay_currency,price_amount,applied FROM shop_purchases WHERE user_id=? AND idempotency_key=?').bind(user.id,idempotencyKey).first();
 if(existing){
   if(existing.item_id!==item.id||existing.pay_currency!==currency)return json({ok:false,code:'idempotency_conflict',error:'Dieser Kauf wurde bereits anders gestartet.'},409);
   if(!existing.applied)return json({ok:false,code:'purchase_incomplete',error:'Dieser Kauf wurde nicht abgeschlossen. Es wird nichts erneut abgebucht; bitte versuche es mit einem neuen Kauf erneut.'},409);
   return json({ok:true,already_purchased:true,purchase_id:existing.id,item:shopItemView(item),wallet:await loadWallet(env,user.id,user),inventory:await loadInventory(env,user.id)});
 }
 await loadWallet(env,user.id,user); // Wallet-Zeile + Haupt-Admin-Floor (nur MAX) vor der Pruefung
 // Atomarer Kauf in EINEM D1-Batch (Transaktion): Kaufdatensatz entsteht
 // nur bei genug Server-Guthaben, Abbuchung+Gutschrift/Inventar laufen nur
 // fuer den noch nicht angewendeten (applied=0) Datensatz dieses
 // Idempotency-Keys, danach applied=1. Kein Client-Betrag, nie negativ,
 // kein Doppelkauf bei Retry/Race, kein Teilzustand bei Fehler.
 const floor=walletFloorFor(user)[currency];
 const pending=`EXISTS(SELECT 1 FROM shop_purchases WHERE user_id=? AND idempotency_key=? AND applied=0)`;
 const stmts=[
  env.DB.prepare(`INSERT OR IGNORE INTO shop_purchases (user_id,item_id,category,pay_currency,price_amount,grant_type,grant_amount,idempotency_key,applied)
    SELECT ?,?,?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND ${currency}>=?)`)
    .bind(user.id,item.id,item.category,currency,price,item.grant_type,item.grant_amount,idempotencyKey,user.id,price+floor)
 ];
 if(item.grant_type==='coins'||item.grant_type==='diamonds'){
   stmts.push(env.DB.prepare(`UPDATE wallets SET ${currency}=${currency}-?,${item.grant_type}=${item.grant_type}+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND ${currency}>=? AND ${pending}`)
     .bind(price,item.grant_amount,user.id,price+floor,user.id,idempotencyKey));
 }else{
   stmts.push(env.DB.prepare(`UPDATE wallets SET ${currency}=${currency}-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND ${currency}>=? AND ${pending}`)
     .bind(price,user.id,price+floor,user.id,idempotencyKey));
   const days=Number(item.duration_days||0);
   if(days>0){
     // Zeit-Artikel: quantity bleibt 1 (kein Zaehler), Ablauf verlaengert
     // sich. Premium stapelt ueber alle Premium-Pakete: Basis ist das
     // spaeteste noch aktive Premium-Ende, sonst jetzt.
     if(item.category==='premium'){
       stmts.push(env.DB.prepare(`INSERT INTO user_entitlements (user_id,item_id,category,quantity,expires_at)
         SELECT ?,?,?,1,datetime(COALESCE((SELECT MAX(expires_at) FROM user_entitlements WHERE user_id=? AND category='premium' AND expires_at>datetime('now')),datetime('now')),?) WHERE ${pending}
         ON CONFLICT(user_id,item_id) DO UPDATE SET quantity=1,category=excluded.category,
         expires_at=excluded.expires_at,updated_at=CURRENT_TIMESTAMP`)
         .bind(user.id,item.id,item.category,user.id,`+${days} days`,user.id,idempotencyKey));
     }else{
       stmts.push(env.DB.prepare(`INSERT INTO user_entitlements (user_id,item_id,category,quantity,expires_at)
         SELECT ?,?,?,1,datetime('now',?) WHERE ${pending}
         ON CONFLICT(user_id,item_id) DO UPDATE SET quantity=1,category=excluded.category,
         expires_at=CASE WHEN user_entitlements.expires_at IS NOT NULL AND user_entitlements.expires_at>datetime('now') THEN datetime(user_entitlements.expires_at,?) ELSE datetime('now',?) END,
         updated_at=CURRENT_TIMESTAMP`).bind(user.id,item.id,item.category,`+${days} days`,user.id,idempotencyKey,`+${days} days`,`+${days} days`));
     }
   }else{
     stmts.push(env.DB.prepare(`INSERT INTO user_entitlements (user_id,item_id,category,quantity,expires_at)
       SELECT ?,?,?,1,NULL WHERE ${pending}
       ON CONFLICT(user_id,item_id) DO UPDATE SET quantity=user_entitlements.quantity+1,category=excluded.category,updated_at=CURRENT_TIMESTAMP`)
       .bind(user.id,item.id,item.category,user.id,idempotencyKey));
   }
 }
 stmts.push(env.DB.prepare('UPDATE shop_purchases SET applied=1 WHERE user_id=? AND idempotency_key=? AND applied=0').bind(user.id,idempotencyKey));
 const results=await env.DB.batch(stmts);
 if(!results[0].meta||results[0].meta.changes!==1){
   // Entweder zu wenig Guthaben oder paralleler Kauf mit gleichem Key.
   const again=await env.DB.prepare('SELECT id,item_id,pay_currency FROM shop_purchases WHERE user_id=? AND idempotency_key=? AND applied=1').bind(user.id,idempotencyKey).first();
   if(again&&again.item_id===item.id&&again.pay_currency===currency)
     return json({ok:true,already_purchased:true,purchase_id:again.id,item:shopItemView(item),wallet:await loadWallet(env,user.id,user),inventory:await loadInventory(env,user.id)});
   const wallet=await loadWallet(env,user.id,user);
   if(floor>0&&Number(wallet[currency]||0)>=price)return json({ok:false,code:'wallet_floor_protected',error:'Dieser Kauf würde dein geschütztes Mindestguthaben unterschreiten. Es wurde nichts abgebucht.',wallet},402);
   return json({ok:false,code:'insufficient_balance',error:currency==='coins'?'Nicht genug Coins. Bitte Coins kaufen oder mit Diamanten bezahlen.':'Nicht genug Diamanten. Bitte Diamanten kaufen oder mit Coins bezahlen.',wallet},402);
 }
 const purchase=await env.DB.prepare('SELECT id FROM shop_purchases WHERE user_id=? AND idempotency_key=?').bind(user.id,idempotencyKey).first();
 return json({ok:true,purchase_id:purchase?.id||null,item:shopItemView(item),paid:{currency,amount:price},wallet:await loadWallet(env,user.id,user),inventory:await loadInventory(env,user.id)});
}

// --- Geschenke: NUR im Live (Runde 27) ---
// Solange es kein echtes Multi-User-Live gibt, ist Senden ehrlich
// deaktiviert (503, nichts verbraucht/abgebucht) - auch nicht ueber
// Feed/Dating/Naehe. Der Versand-Code unten bleibt fuer den Live-Start
// bestehen, inkl. Sichtbarkeits-Gate: nur oeffentliches Konto oder
// bestaetigter Follower eines followers-Kontos; private/Junk/Phantom/
// geblockt identisch 404 (kein Existenz-Oracle, auch nicht fuer Admins).
const LIVE_GIFT_SENDING_ENABLED=false; // Snapshot 24: Geschenke nur im Live, kein Inventar-Versand ausserhalb
const GIFT_LIVE_ONLY={ok:false,code:'gifts_live_only',
  error:'Geschenke gibt es nur im Flivanto Live. Bitte öffne ein echtes Live und sende dort. Es wurde nichts verbraucht und nichts abgebucht.'};
async function handleGiftSend(request,env,user){
 if(!LIVE_GIFT_SENDING_ENABLED)return json(GIFT_LIVE_ONLY,403);
 const body=await safeBody(request);
 const toId=body.to_user_id; // strikt: nur echte Integer, kein Coercion
 const item=SHOP_CATALOG.find(x=>x.id===body.item_id&&x.category==='gifts');
 const idempotencyKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
 if(!item)return json({ok:false,code:'gift_unknown',error:'Dieses Geschenk gibt es nicht.'},404);
 if(!Number.isSafeInteger(toId)||toId<1)return json({ok:false,code:'gift_receiver_invalid',error:'Empfänger nicht verfügbar. Es wurde nichts verbraucht.'},404);
 if(toId===user.id)return json({ok:false,code:'gift_self',error:'Du kannst dir selbst kein Geschenk senden. Es wurde nichts verbraucht.'},400);
 if(!/^[A-Za-z0-9_-]{8,100}$/.test(idempotencyKey))return json({ok:false,code:'idempotency_key_invalid',error:'Versand konnte nicht sicher gestartet werden. Bitte erneut versuchen.'},400);
 await ensureDatingTables(env);await ensureShopTables(env);
 const existing=await env.DB.prepare('SELECT id,receiver_id,item_id,applied FROM gift_events WHERE sender_id=? AND idempotency_key=?').bind(user.id,idempotencyKey).first();
 if(existing){
   if(existing.receiver_id!==toId||existing.item_id!==item.id)return json({ok:false,code:'idempotency_conflict',error:'Dieser Versand wurde bereits anders gestartet.'},409);
   if(existing.applied)return json({ok:true,already_sent:true,gift_event_id:existing.id,item:shopItemView(item),to_user_id:toId,inventory:await loadInventory(env,user.id)});
   return json({ok:false,code:'gift_incomplete',error:'Dieser Versand wurde nicht abgeschlossen. Es wird nichts erneut verbraucht; bitte versuche es erneut.'},409);
 }
 await ensureVisibilityColumns(env);
 const target=await env.DB.prepare(`SELECT u.id FROM users u LEFT JOIN profiles p ON p.user_id=u.id
   WHERE u.id=? AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}
     AND (COALESCE(p.account_visibility,'public')='public'
       OR (p.account_visibility='followers' AND EXISTS(SELECT 1 FROM follows gf
             WHERE gf.follower_id=? AND gf.following_id=u.id)))`)
   .bind(toId,user.id,user.id,user.id).first();
 if(!target)return json({ok:false,code:'gift_receiver_unavailable',error:'Empfänger nicht verfügbar. Es wurde nichts verbraucht.'},404);
 if(!await rateLimit(env,user.id,'gift_send',30,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Geschenke in kurzer Zeit. Bitte kurz warten.'},429);
 const results=await env.DB.batch([
  env.DB.prepare(`INSERT OR IGNORE INTO gift_events (sender_id,receiver_id,item_id,idempotency_key,applied)
    SELECT ?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM user_entitlements WHERE user_id=? AND item_id=? AND quantity>0 AND (expires_at IS NULL OR expires_at>datetime('now')))
      AND EXISTS(SELECT 1 FROM users u LEFT JOIN profiles p ON p.user_id=u.id
        WHERE u.id=? AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}
          AND (COALESCE(p.account_visibility,'public')='public'
            OR (p.account_visibility='followers' AND EXISTS(SELECT 1 FROM follows gf
                  WHERE gf.follower_id=? AND gf.following_id=u.id))))`)
    .bind(user.id,toId,item.id,idempotencyKey,user.id,item.id,toId,user.id,user.id,user.id),
  env.DB.prepare(`UPDATE user_entitlements SET quantity=quantity-1,updated_at=CURRENT_TIMESTAMP
    WHERE user_id=? AND item_id=? AND quantity>0
      AND EXISTS(SELECT 1 FROM gift_events WHERE sender_id=? AND idempotency_key=? AND applied=0)`)
    .bind(user.id,item.id,user.id,idempotencyKey),
  env.DB.prepare('UPDATE gift_events SET applied=1 WHERE sender_id=? AND idempotency_key=? AND applied=0').bind(user.id,idempotencyKey)
 ]);
 if(!results[0].meta||results[0].meta.changes!==1){
   const again=await env.DB.prepare('SELECT id,receiver_id,item_id FROM gift_events WHERE sender_id=? AND idempotency_key=? AND applied=1').bind(user.id,idempotencyKey).first();
   if(again&&again.receiver_id===toId&&again.item_id===item.id)
     return json({ok:true,already_sent:true,gift_event_id:again.id,item:shopItemView(item),to_user_id:toId,inventory:await loadInventory(env,user.id)});
   return json({ok:false,code:'gift_not_owned',error:'Du hast dieses Geschenk nicht im Inventar. Bitte kaufe es zuerst im Shop. Es wurde nichts verbraucht.',inventory:await loadInventory(env,user.id)},402);
 }
 const ev=await env.DB.prepare('SELECT id FROM gift_events WHERE sender_id=? AND idempotency_key=?').bind(user.id,idempotencyKey).first();
 return json({ok:true,gift_event_id:ev?ev.id:null,item:shopItemView(item),to_user_id:toId,inventory:await loadInventory(env,user.id)});
}
async function handleGiftsReceived(env,user){
 await ensureDatingTables(env);await ensureShopTables(env);
 const rows=await env.DB.prepare(`SELECT g.id,g.item_id,g.created_at,u.id AS sender_id,u.username,u.display_name
   FROM gift_events g JOIN users u ON u.id=g.sender_id
   WHERE g.receiver_id=? AND g.applied=1 AND ${eligibleTarget()}
     AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))
   ORDER BY g.id DESC LIMIT 51`).bind(user.id,user.id,user.id).all();
 const gifts=(rows.results||[]).map(g=>{const item=SHOP_CATALOG.find(x=>x.id===g.item_id);
   return {id:g.id,item_id:g.item_id,name:item?item.name:g.item_id,icon:item?item.icon:'🎁',
     from:{id:g.sender_id,username:g.username,display_name:g.display_name},created_at:g.created_at}});
 // Snapshot 37: echte Live-Geschenke mit anzeigen (vorher nur Inventar).
 try{await ensureLiveTables(env);
  const live=await env.DB.prepare(`SELECT g.id,g.gift_name,g.coins,g.diamonds,g.created_at,u.id AS sender_id,u.username,u.display_name
    FROM live_gift_events g JOIN users u ON u.id=g.sender_id
    WHERE g.host_id=? AND g.applied=1 ORDER BY g.id DESC LIMIT 51`).bind(user.id).all();
  for(const g of (live.results||[]))gifts.push({id:'live-'+g.id,item_id:'live_gift',name:g.gift_name,icon:'🎁',
    coins:g.coins,diamonds:g.diamonds,
    from:{id:g.sender_id,username:g.username,display_name:g.display_name},created_at:g.created_at});
  gifts.sort((a,b)=>String(b.created_at||'').replace(' ','T').localeCompare(String(a.created_at||'').replace(' ','T')));
 }catch(e){}
 // Snapshot 47: ehrlich melden, ob aeltere Geschenke fehlen (51er-Probe).
 return json({ok:true,gifts:gifts.slice(0,50),truncated:gifts.length>50});
}

// --- Admin-Panel: Rollen, Audit, Inhaltsmoderation ---
// Rollen user < moderator < admin < superadmin. is_admin bleibt als
// Kompatibilitaets-Flag fuer admin/superadmin synchron. Haupt-Admin
// MrFlammenfurz ist effektiv Superadmin und gegen Sperre/Degradierung/
// Loeschung geschuetzt; der Name allein vergibt keine Rechte (is_admin
// muss in der DB gesetzt sein).
let adminPanelSchemaReady=false;
async function ensureAdminPanelSchema(env){
  if(adminPanelSchemaReady)return;
  await ensureDatingTables(env);
  await ensureVisibilityColumns(env);
  await ensureShopTables(env);
  const userCols=await env.DB.prepare('PRAGMA table_info(users)').all();
  if(!(userCols.results||[]).some(r=>r.name==='is_main_admin'))
    await env.DB.prepare('ALTER TABLE users ADD COLUMN is_main_admin INTEGER NOT NULL DEFAULT 0').run();
  if(!(userCols.results||[]).some(r=>r.name==='role'))
    await env.DB.prepare("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','moderator','admin','superadmin'))").run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS admin_audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,admin_user_id INTEGER NOT NULL,
    action TEXT NOT NULL,target_user_id INTEGER,details TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  const auditCols=await env.DB.prepare('PRAGMA table_info(admin_audit_log)').all();
  if(!(auditCols.results||[]).some(r=>r.name==='details'))
    await env.DB.prepare('ALTER TABLE admin_audit_log ADD COLUMN details TEXT').run();
  for(const table of ['videos','comments']){
    const cols=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
    if(!(cols.results||[]).some(r=>r.name==='moderation_status'))
      await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN moderation_status TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden'))`).run();
  }
  // Bestand synchronisieren, ohne jemandem neue Rechte zu schenken:
  // vorhandene is_admin-Konten werden admin, der bereits gesetzte
  // Haupt-Admin superadmin, Admin-Rollen ohne Flag bekommen das Flag.
  await env.DB.batch([
    env.DB.prepare("UPDATE users SET role='superadmin',is_admin=1,is_main_admin=1 WHERE lower(username)=? AND (is_admin=1 OR is_main_admin=1 OR role IN ('admin','superadmin'))").bind(MAIN_ADMIN_USERNAME),
    env.DB.prepare("UPDATE users SET role='superadmin',is_admin=1 WHERE is_main_admin=1"),
    env.DB.prepare("UPDATE users SET role='admin' WHERE is_admin=1 AND COALESCE(role,'user') IN ('user','moderator')"),
    // Snapshot 42: Rang allein zaehlt (app.js/moderation.js) - Flag
    // nachziehen statt Rang zu loeschen. Die alte Degradierung haette
    // einen Rang-Haupt-Admin auf 'user' gesetzt und den Floor entfernt.
    env.DB.prepare("UPDATE users SET is_admin=1 WHERE role IN ('admin','superadmin')"),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON admin_audit_log(created_at DESC,id DESC)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_shop_purchases_created ON shop_purchases(created_at DESC,id DESC)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_videos_moderation ON videos(moderation_status,created_at DESC)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_comments_moderation ON comments(moderation_status,created_at DESC)')
  ]);
  adminPanelSchemaReady=true;
}
async function adminAudit(env,admin,action,targetId,details){
  try{
    await ensureAdminPanelSchema(env);
    const text=details===undefined?null:JSON.stringify(details).slice(0,1000);
    await env.DB.prepare('INSERT INTO admin_audit_log (admin_user_id,action,target_user_id,details) VALUES (?,?,?,?)')
      .bind(admin.id,action,targetId??null,text).run();
  }catch(e){console.error('admin audit failed',e)}
}
function adminLimit(url,fallback=50,max=200){
  const raw=Number(url.searchParams.get('limit')||fallback);
  return Number.isFinite(raw)?Math.min(max,Math.max(1,Math.trunc(raw))):fallback;
}
function adminOffset(url){
  const raw=Number(url.searchParams.get('offset')||0);
  return Number.isFinite(raw)?Math.max(0,Math.trunc(raw)):0;
}
function adminSearch(url){
  const q=typeof url.searchParams.get('q')==='string'?url.searchParams.get('q').trim().slice(0,80):'';
  return q?('%'+q.replace(/[%_\\]/g,'\\$&').toLowerCase()+'%'):null;
}
async function adminOverview(env,actor){
  await ensureAdminPanelSchema(env);
  const row=await env.DB.prepare(`SELECT
    (SELECT COUNT(*) FROM users) AS users_total,
    (SELECT COUNT(*) FROM users WHERE email_verified_at IS NOT NULL) AS users_verified,
    (SELECT COUNT(*) FROM users WHERE COALESCE(is_banned,0)=1) AS users_banned,
    (SELECT COUNT(*) FROM users WHERE role='moderator') AS moderators_total,
    (SELECT COUNT(*) FROM users WHERE role='admin') AS admins_total,
    (SELECT COUNT(*) FROM users WHERE role='superadmin') AS superadmins_total,
    (SELECT COUNT(*) FROM reports WHERE status='open') AS reports_open,
    (SELECT COUNT(*) FROM reports WHERE status='reviewing') AS reports_reviewing,
    (SELECT COUNT(*) FROM reports WHERE status='open' AND context='dating') AS dating_reports_open,
    (SELECT COUNT(*) FROM videos) AS videos_total,
    (SELECT COUNT(*) FROM videos WHERE moderation_status='hidden') AS videos_hidden,
    (SELECT COUNT(*) FROM comments) AS comments_total,
    (SELECT COUNT(*) FROM comments WHERE moderation_status='hidden') AS comments_hidden,
    (SELECT COUNT(*) FROM shop_purchases) AS shop_purchases_total,
    (SELECT COALESCE(SUM(coins),0) FROM wallets) AS coins_total,
    (SELECT COALESCE(SUM(diamonds),0) FROM wallets) AS diamonds_total,
    (SELECT COALESCE(SUM(w.coins),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT (COALESCE(u.is_main_admin,0)=1 OR (lower(u.username)=? AND (u.is_admin=1 OR u.role IN ('admin','superadmin'))))) AS coins_total_excluding_main_admin,
    (SELECT COALESCE(SUM(w.diamonds),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT (COALESCE(u.is_main_admin,0)=1 OR (lower(u.username)=? AND (u.is_admin=1 OR u.role IN ('admin','superadmin'))))) AS diamonds_total_excluding_main_admin,
    (SELECT COUNT(*) FROM sessions WHERE replace(expires_at,'T',' ')>datetime('now')) AS sessions_active,
    (SELECT COUNT(*) FROM users WHERE COALESCE(is_main_admin,0)=1 OR (lower(username)=? AND (is_admin=1 OR role IN ('admin','superadmin')))) AS main_admin_present`).bind(MAIN_ADMIN_USERNAME,MAIN_ADMIN_USERNAME,MAIN_ADMIN_USERNAME).first();
  const stats={};
  for(const [k,v] of Object.entries(row||{}))stats[k]=Number(v||0);
  // Haupt-Admin-Guthaben/Summen nur fuer Superadmin (Runde 24): andere
  // Admins sehen nur Summen ohne Haupt-Admin-Wallet, kein Praesenz-Flag.
  const isSuper=actor&&effectiveRole(actor)==='superadmin';
  if(!isSuper){delete stats.coins_total;delete stats.diamonds_total;delete stats.main_admin_present}
  else{delete stats.coins_total_excluding_main_admin;delete stats.diamonds_total_excluding_main_admin}
  const emailProvider=envValue(env,'RESEND_API_KEY')?'Resend':(envValue(env,'BREVO_API_KEY')?'Brevo':null);
  return {
    ok:true,
    stats,
    system:{
      database:'connected',
      email:{configured:emailConfigured(env),provider:emailConfigured(env)?emailProvider:null,from_configured:!!envValue(env,'EMAIL_FROM')},
      social_login:socialConfig(env),
      shop:{enabled:true,topup_enabled:false,topup_providers:[
        {id:'paypal',label:'PayPal',enabled:false},
        {id:'stripe',label:'Karte / Apple Pay / Google Pay',enabled:false}]},
      upload_enabled:UPLOAD_ENABLED,
      ...(isSuper?{main_admin_present:stats.main_admin_present>0}:{}),
      effects_enabled:true,gift_sending_enabled:false,live_effects_enabled:true,video_boost_enabled:true
    },
    shop_enabled:true,topup_enabled:false,upload_enabled:UPLOAD_ENABLED
  };
}



// --- Echtes Multi-User-Live (WebRTC-Mesh + D1-Signaling/Präsenz) ---
// Video/Audio laufen peer-to-peer zwischen Browsern. D1 trägt nur Räume,
// Präsenz, Signaling, Chat, Likes und Geschenke. STUN ist eingebaut;
// TURN ist optional per Env (TURN_URLS,TURN_USERNAME,TURN_CREDENTIAL),
// ohne TURN können manche Mobilfunk-/NAT-Verbindungen ehrlich scheitern.
const LIVE_GIFT_PRICES={"Ich liebe dich": 1, "Rose": 1, "Rosa": 10, "Schmetterling": 88, "Kuss": 1, "2027": 1, "Luftiges Herz": 1, "Schatztruhe": 500, "Weiße Rose": 5, "Flammenherz": 99, "Morgenblüte": 20, "Herzregen": 5, "Konfetti": 5, "Feuerwerk": 20, "Applaus": 1, "Luftballons": 10, "Seifenblasen": 5, "Sternenregen": 30, "Regenbogen": 15, "Disco-Kugel": 50, "Laser-Show": 80, "Nebelmaschine": 40, "Raketenstart": 100, "Teddybär": 25, "Glücksklee": 3, "Liebesbrief": 10, "Umarmung": 1, "Daumen hoch": 1, "High Five": 3, "Geburtstagstorte": 50, "Einhorn": 88, "Drache": 100, "Phoenix": 100, "Galaxie": 100, "Tanzlicht": 20, "Umfrage starten": 20, "Abstimmung Herz oder Feuer": 10, "Glücksrad": 30, "Tanz mit dem Host": 50, "Musikwunsch": 25, "Frage an den Host": 10, "Duett-Einladung": 200, "Emoji-Regen": 5, "Herz-Challenge": 15, "Countdown-Party": 20, "Spotlight für Gast": 80, "Sieger-Podium": 300, "Song: Flivanto Herzbeat": 199, "Song: Neon Nacht": 199, "Song: Flammenherz": 199, "Song: Tanz im Licht": 199, "Song: Sommerregen": 199, "Song: Mondschein": 199, "Song: Party Alarm": 199, "Song: Liebe laut": 199, "Song: Bass im Blut": 199, "Song: Sternenflug": 199, "Song: Gute Nacht": 199, "Song: Live Fest Hymne": 199, "Song: Rosa Wolken": 199, "Song: Mitternacht": 199, "Song: Herz an Herz": 199, "Song: Flivanto Beat": 199, "Diamant-Rose": 1000, "Goldener Phönix": 10000, "Flivanto Live-Fest-Paket": 2027, "Sternenschloss": 5000, "Regenbogen-Drache": 3000, "Mitternachts-Galaxie": 1500, "Flammenherz Deluxe": 888, "Ewige Rose": 777};

// --- Interaktive Live-Geschenke (Snapshot 44) ---
// Diese Geschenke sind nicht nur Animation: Der Server loest beim
// Buchen in derselben D1-Batch-Transaktion die echte Wirkung aus
// (Umfrage/Abstimmung oeffnen, Frage anlegen, Gluecksrad-Ergebnis
// serverseitig ziehen und speichern, Song/Musikwunsch in die
// Warteschlange). Kein Effekt ohne Buchung, keine Buchung ohne
// Effekt, UNIQUE(gift_event_id) verhindert Doppel-Effekte bei Retry.
// Gluecksrad vergibt bewusst keine Coins/Diamanten (kein Minting,
// kein Gluecksspiel um Guthaben), nur einen Show-Effekt.
const LIVE_GIFT_WHEEL_SEGMENTS=['Herzregen','Applaus','Konfetti','Tanzlicht','Feuerwerk','Spotlight','Luftballons','Sternenregen'];
function liveGiftEffectSpec(giftName,body){
 const b=body&&typeof body==='object'?body:{};
 const has=k=>Object.prototype.hasOwnProperty.call(b,k);
 if(giftName==='Umfrage starten'){
  const qIn=has('poll_question')?b.poll_question:has('question')?b.question:undefined;
  const oIn=has('poll_options')?b.poll_options:has('options')?b.options:undefined;
  if(qIn===undefined&&oIn===undefined)
   return {type:'poll',status:'active',payload:{question:'Abstimmung im Live: Ja oder Nein?',options:['Ja','Nein']}};
  const question=cleanText(qIn,120);
  const options=(Array.isArray(oIn)?oIn:[]).map(x=>cleanText(x,40)).filter(Boolean);
  if(question.length<3||options.length<2||options.length>4||new Set(options).size!==options.length)
   return {error:'Bitte Umfrage-Frage und 2 bis 4 verschiedene Antworten angeben. Es wurde nichts abgebucht.'};
  return {type:'poll',status:'active',payload:{question,options}};
 }
 if(giftName==='Abstimmung Herz oder Feuer')
  return {type:'vote',status:'active',payload:{question:'Herz oder Feuer?',options:['❤️ Herz','🔥 Feuer']}};
 if(giftName==='Frage an den Host'){
  const qIn=has('question')?b.question:has('body')?b.body:has('text')?b.text:undefined;
  if(qIn!==undefined&&!cleanText(qIn,300))
   return {error:'Bitte eine Frage angeben. Es wurde nichts abgebucht.'};
  return {type:'question',status:'active',payload:{question:cleanText(qIn,300)||'Frage an den Host'}};
 }
 if(giftName==='Glücksrad'){
  const segment_index=liveRandom(LIVE_GIFT_WHEEL_SEGMENTS.length);
  return {type:'wheel',status:'active',payload:{segments:LIVE_GIFT_WHEEL_SEGMENTS,segment_index,result:LIVE_GIFT_WHEEL_SEGMENTS[segment_index]}};
 }
 if(giftName.startsWith('Song: ')){
  const title=giftName.slice('Song: '.length).trim();
  return {type:'song',status:'queued',payload:{song:title,title}};
 }
 if(giftName==='Musikwunsch'){
  const wIn=has('song')?b.song:has('music_wish')?b.music_wish:has('wish')?b.wish:has('text')?b.text:undefined;
  if(wIn!==undefined&&!cleanText(wIn,120))
   return {error:'Bitte einen Musikwunsch angeben. Es wurde nichts abgebucht.'};
  return {type:'music_request',status:'queued',payload:{wish:cleanText(wIn,120)||'Musikwunsch an den Host'}};
 }
 return null;
}
// Nur die vom Sender gewaehlten Felder sind Idempotenz-Vergleichsbasis;
// das Gluecksrad-Ergebnis zieht der Server und darf bei einem Retry
// mit gleichem Key nicht als Konflikt zaehlen (gespeichert gilt).
function liveGiftEffectInput(spec){
 if(!spec)return null;
 if(spec.type==='wheel')return {};
 return spec.payload;
}
function liveGiftEffectAlert(spec,me){
 const name=me.display_name||me.username;
 if(spec.type==='poll')return '📊 Umfrage läuft: '+spec.payload.question;
 if(spec.type==='vote')return '🗳️ Abstimmung: Herz oder Feuer?';
 if(spec.type==='question')return '❓ Frage an den Host von '+name+': '+spec.payload.question;
 if(spec.type==='wheel')return '🎡 Glücksrad von '+name+': '+spec.payload.result+'!';
 if(spec.type==='song')return '🎵 Song in der Warteschlange: '+spec.payload.title+' (von '+name+')';
 return '🎶 Musikwunsch von '+name+': '+spec.payload.wish;
}
async function moderateLiveText(env,me,text){
 // Freitext aus Geschenken/Umfragen/Fragen geht durch dieselbe
 // Moderation wie Dating-Bio (CSAM/Extremismus/Pornografie, Haupt-
 // Admin wird blockiert aber nie verwarnt/gesperrt). Vor jeder
 // Buchung aufrufen: Block = nichts abgebucht, kein Effekt.
 if(!text)return null;
 await ensureModeration(env);
 const r=await moderate(env,me,text,'live-gift');
 if(r.allowed)return null;
 const cat=r.cls&&r.cls.category==='extremismus'?'rechtsextreme Inhalte'
  :r.cls&&r.cls.category==='csam'?'schwer verbotene Inhalte':'pornografische Inhalte';
 return json({ok:false,code:'blocked',error:`🚫 Blockiert: ${cat} sind in Flivanto verboten. Es wurde nichts abgebucht und nichts gestartet.`,moderation:r},403);
}
function liveGiftEffectView(row){
 if(!row)return null;
 let payload={};try{payload=JSON.parse(row.payload||'{}')}catch(e){}
 return {id:row.id,gift_event_id:row.gift_event_id,room_id:row.room_id,
  sender_id:row.sender_id,host_id:row.host_id,gift_name:row.gift_name,
  effect_type:row.effect_type,type:row.effect_type,status:row.status,payload,
  poll_id:row.poll_id||null,question_id:row.question_id||null,
  ref_id:row.poll_id||row.question_id||null,
  sender:row.sender_username?{user_id:row.sender_id,username:row.sender_username,display_name:row.sender_display_name}:null,
  created_at:row.created_at};
}
const LIVE_GIFT_EFFECT_SELECT=`SELECT e.*,u.username AS sender_username,u.display_name AS sender_display_name,
 (SELECT p.id FROM live_polls p WHERE p.gift_event_id=e.gift_event_id) AS poll_id,
 (SELECT q.id FROM live_questions q WHERE q.gift_event_id=e.gift_event_id) AS question_id
 FROM live_gift_effects e LEFT JOIN users u ON u.id=e.sender_id`;
async function loadLiveGiftEffect(env,giftEventId){
 const row=await env.DB.prepare(LIVE_GIFT_EFFECT_SELECT+' WHERE e.gift_event_id=?').bind(giftEventId).first().catch(()=>null);
 return liveGiftEffectView(row);
}
async function loadLiveGiftEffects(env,roomId,limit=20){
 const rows=await env.DB.prepare(LIVE_GIFT_EFFECT_SELECT+' WHERE e.room_id=? ORDER BY e.id DESC LIMIT ?')
  .bind(roomId,Math.max(1,Math.min(50,limit))).all().catch(()=>({results:[]}));
 return (rows.results||[]).map(liveGiftEffectView);
}
let liveTablesReady=false;
async function ensureLiveTables(env){
 if(liveTablesReady)return;
 const creates=[
  `CREATE TABLE IF NOT EXISTS live_rooms (id TEXT PRIMARY KEY,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL DEFAULT 'Flivanto Live',status TEXT NOT NULL DEFAULT 'live' CHECK(status IN ('live','ended')),likes_count INTEGER NOT NULL DEFAULT 0,gift_coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,heartbeat_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,ended_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS live_participants (room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'viewer' CHECK(role IN ('host','guest','viewer')),publishing INTEGER NOT NULL DEFAULT 0,joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_signals (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,sender_id INTEGER NOT NULL,recipient_id INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('offer','answer','ice')),payload TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_messages (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','like','gift','join')),body TEXT,gift_name TEXT,coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,coins INTEGER NOT NULL,diamonds REAL NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key))`,
  'CREATE INDEX IF NOT EXISTS idx_live_rooms_status ON live_rooms(status,heartbeat_at)',
  'CREATE INDEX IF NOT EXISTS idx_live_participants_seen ON live_participants(room_id,last_seen_at)',
  'CREATE INDEX IF NOT EXISTS idx_live_signals_recipient ON live_signals(room_id,recipient_id,id)',
  'CREATE INDEX IF NOT EXISTS idx_live_messages_room ON live_messages(room_id,id)',
  `CREATE TABLE IF NOT EXISTS live_room_settings (room_id TEXT PRIMARY KEY,goal_label TEXT NOT NULL DEFAULT '',goal_coins INTEGER NOT NULL DEFAULT 0,keywords TEXT NOT NULL DEFAULT '',pinned_message_id INTEGER,guest_mode TEXT NOT NULL DEFAULT 'request' CHECK(guest_mode IN ('request','open','followers','off')))`,
  `CREATE TABLE IF NOT EXISTS live_moderators (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_mutes (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,until_at TEXT NOT NULL,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_guest_requests (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','declined')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_battles (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,opponent_room_id TEXT NOT NULL,mode TEXT NOT NULL DEFAULT 'solo',status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','ended','declined')),ends_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_polls (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,question TEXT NOT NULL,options TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',kind TEXT NOT NULL DEFAULT 'poll',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_poll_votes (poll_id INTEGER NOT NULL,user_id INTEGER NOT NULL,choice INTEGER NOT NULL,PRIMARY KEY(poll_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_questions (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,body TEXT NOT NULL,answer TEXT,status TEXT NOT NULL DEFAULT 'open',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_events (id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL,title TEXT NOT NULL,starts_at TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_event_reminders (event_id INTEGER NOT NULL,user_id INTEGER NOT NULL,PRIMARY KEY(event_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_memberships (host_id INTEGER NOT NULL,user_id INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('fanclub','subscription')),expires_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(host_id,user_id,kind))`,
  `CREATE TABLE IF NOT EXISTS live_games (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,host_id INTEGER NOT NULL,type TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'lobby' CHECK(status IN ('lobby','active','ended')),state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_game_scores (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,wins INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  'CREATE INDEX IF NOT EXISTS idx_live_games_room ON live_games(room_id,status,id)',
  `CREATE TABLE IF NOT EXISTS live_room_extras (room_id TEXT PRIMARY KEY,state TEXT NOT NULL DEFAULT '{}',updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_battle_scores (battle_id INTEGER NOT NULL,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(battle_id,room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_team_members (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,team TEXT NOT NULL CHECK(team IN ('A','B')),PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_alerts (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,kind TEXT NOT NULL,body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE INDEX IF NOT EXISTS idx_live_alerts_room ON live_alerts(room_id,id)`,
  `CREATE TABLE IF NOT EXISTS live_treasure_claims (room_id TEXT NOT NULL,treasure_id TEXT NOT NULL,user_id INTEGER NOT NULL,coins INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,treasure_id,user_id))`,
  // Snapshot 44: interaktive Live-Geschenke loesen serverseitig echte
  // Wirkungen aus. UNIQUE(gift_event_id) = genau ein Effekt pro
  // gebuchtem Geschenk (Retry/Race erzeugt nie einen zweiten).
  `CREATE TABLE IF NOT EXISTS live_gift_effects (id INTEGER PRIMARY KEY AUTOINCREMENT,gift_event_id INTEGER NOT NULL UNIQUE,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,effect_type TEXT NOT NULL CHECK(effect_type IN ('poll','vote','question','wheel','song','music_request')),payload TEXT NOT NULL DEFAULT '{}',status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','queued','done','closed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  'CREATE INDEX IF NOT EXISTS idx_live_gift_effects_room ON live_gift_effects(room_id,id DESC)',
  'CREATE INDEX IF NOT EXISTS idx_live_gift_effects_queue ON live_gift_effects(room_id,effect_type,status,id)',
  `CREATE TABLE IF NOT EXISTS live_reports (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,reporter_id INTEGER NOT NULL,reported_user_id INTEGER,reason TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`
 ];
 for(const sql of creates)await env.DB.prepare(sql).run();
 const pc=await env.DB.prepare('PRAGMA table_info(live_polls)').all().catch(()=>({results:[]}));if(!(pc.results||[]).some(c=>c.name==='kind'))await env.DB.prepare("ALTER TABLE live_polls ADD COLUMN kind TEXT NOT NULL DEFAULT 'poll'").run().catch(()=>{});
 if(!(pc.results||[]).some(c=>c.name==='gift_event_id'))await env.DB.prepare('ALTER TABLE live_polls ADD COLUMN gift_event_id INTEGER').run().catch(()=>{});
 await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_live_polls_gift_event ON live_polls(gift_event_id) WHERE gift_event_id IS NOT NULL').run().catch(()=>{});
 const qc=await env.DB.prepare('PRAGMA table_info(live_questions)').all().catch(()=>({results:[]}));if((qc.results||[]).length&&!(qc.results||[]).some(c=>c.name==='gift_event_id'))await env.DB.prepare('ALTER TABLE live_questions ADD COLUMN gift_event_id INTEGER').run().catch(()=>{});
 await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_live_questions_gift_event ON live_questions(gift_event_id) WHERE gift_event_id IS NOT NULL').run().catch(()=>{});
 const mc=await env.DB.prepare('PRAGMA table_info(live_memberships)').all().catch(()=>({results:[]}));if((mc.results||[]).length&&!(mc.results||[]).some(c=>c.name==='cancelled_at'))await env.DB.prepare('ALTER TABLE live_memberships ADD COLUMN cancelled_at TEXT').run().catch(()=>{});
 if((mc.results||[]).length&&!(mc.results||[]).some(c=>c.name==='payment_token'))await env.DB.prepare('ALTER TABLE live_memberships ADD COLUMN payment_token TEXT').run().catch(()=>{});
 const tc=await env.DB.prepare('PRAGMA table_info(live_treasure_claims)').all().catch(()=>({results:[]}));if((tc.results||[]).length&&!(tc.results||[]).some(c=>c.name==='applied'))await env.DB.prepare('ALTER TABLE live_treasure_claims ADD COLUMN applied INTEGER NOT NULL DEFAULT 0').run().catch(()=>{});
 const bc=await env.DB.prepare('PRAGMA table_info(live_messages)').all().catch(()=>({results:[]}));if((bc.results||[]).length&&!(bc.results||[]).some(c=>c.name==='bubble_design'))await env.DB.prepare('ALTER TABLE live_messages ADD COLUMN bubble_design TEXT').run().catch(()=>{});
 liveTablesReady=true;
}
function liveIceServers(env){
 const servers=[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}];
 const urls=String(env.TURN_URLS||'').split(',').map(x=>x.trim()).filter(x=>/^turns?:/.test(x));
 if(urls.length&&env.TURN_USERNAME&&env.TURN_CREDENTIAL)servers.push({urls,username:String(env.TURN_USERNAME),credential:String(env.TURN_CREDENTIAL)});
 return {ice_servers:servers,turn_configured:servers.length>1};
}
async function liveCleanup(env){
 await ensureLiveTables(env);
 await env.DB.prepare("DELETE FROM live_participants WHERE last_seen_at<=datetime('now','-45 seconds')").run();
 await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE status='live' AND heartbeat_at<=datetime('now','-60 seconds')").run();
 await env.DB.prepare("DELETE FROM live_signals WHERE created_at<=datetime('now','-10 minutes')").run();
}
async function liveRoomRow(env,roomId){
 await liveCleanup(env);
 return env.DB.prepare(`SELECT r.*,u.username AS host_username,u.display_name AS host_display_name,u.avatar_url AS host_avatar_url
  FROM live_rooms r JOIN users u ON u.id=r.host_id WHERE r.id=? AND ${eligibleTarget('u')}`).bind(roomId).first();
}

async function liveExtras(env,roomId){await ensureLiveTables(env);const r=await env.DB.prepare('SELECT state FROM live_room_extras WHERE room_id=?').bind(roomId).first().catch(()=>null);try{return JSON.parse(r?.state||'{}')}catch(e){return{}}}
async function liveExtrasRaw(env,roomId){await ensureLiveTables(env);const r=await env.DB.prepare('SELECT state FROM live_room_extras WHERE room_id=?').bind(roomId).first().catch(()=>null);return r?.state||'{}'}
async function saveLiveExtras(env,roomId,st){await env.DB.prepare("INSERT INTO live_room_extras (room_id,state,updated_at) VALUES (?,?,CURRENT_TIMESTAMP) ON CONFLICT(room_id) DO UPDATE SET state=excluded.state,updated_at=CURRENT_TIMESTAMP").bind(roomId,JSON.stringify(st)).run()}
async function liveAlert(env,roomId,kind,body){await env.DB.prepare('INSERT INTO live_alerts (room_id,kind,body) VALUES (?,?,?)').bind(roomId,kind,String(body).slice(0,200)).run().catch(()=>{})}
function liveMultiplier(st){const now=Date.now();let m=1;if(st.speed_until&&Date.parse(st.speed_until)>now)m*=st.speed_phase===3?3:2;if(st.boost_until&&Date.parse(st.boost_until)>now)m*=2;return Math.min(6,m)}
async function addBattlePoints(env,roomId,userId,base){
 const b=await env.DB.prepare("SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status='active' AND (ends_at IS NULL OR ends_at>datetime('now')) ORDER BY id DESC LIMIT 1").bind(roomId,roomId).first().catch(()=>null);
 if(!b)return 0;const st=await liveExtras(env,roomId);const pts=Math.round(base*liveMultiplier(st));
 await env.DB.prepare("INSERT INTO live_battle_scores (battle_id,room_id,user_id,points,updated_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(battle_id,room_id,user_id) DO UPDATE SET points=points+excluded.points,updated_at=CURRENT_TIMESTAMP").bind(b.id,roomId,userId,pts).run();
 if(b.mode==='team'){const tm=await env.DB.prepare('SELECT team FROM live_team_members WHERE room_id=? AND user_id=?').bind(roomId,userId).first().catch(()=>null);if(tm){st.team_scores=st.team_scores||{A:0,B:0};st.team_scores[tm.team]=(st.team_scores[tm.team]||0)+pts;await saveLiveExtras(env,roomId,st)}}
 return pts;
}
// Snapshot 46: toter debitLiveCoins entfernt (keine Caller; eine
// Abbuchung ohne Buchungszeile darf es nicht geben).
async function liveRoomView(env,room,meId){
 const parts=await env.DB.prepare(`SELECT p.user_id,p.role,p.publishing,u.username,u.display_name,u.avatar_url,
  COALESCE((SELECT SUM(g.coins) FROM live_gift_events g WHERE g.room_id=p.room_id AND g.sender_id=p.user_id AND g.applied=1),0) AS gift_coins
  FROM live_participants p JOIN users u ON u.id=p.user_id
  WHERE p.room_id=? AND p.last_seen_at>datetime('now','-45 seconds') AND ${eligibleTarget('u')}
  ORDER BY CASE p.role WHEN 'host' THEN 0 WHEN 'guest' THEN 1 ELSE 2 END,p.joined_at`).bind(room.id).all();
 const participants=(parts.results||[]).map(p=>({user_id:p.user_id,username:p.username,display_name:p.display_name,avatar_url:safeStoredAvatarUrl(p.avatar_url),role:p.role,publishing:!!p.publishing,gift_coins:Number(p.gift_coins||0),is_me:p.user_id===meId}));
 const hostFollowingRow=room.host_id===meId?null:await env.DB.prepare('SELECT 1 x FROM follows WHERE follower_id=? AND following_id=?').bind(meId,room.host_id).first().catch(()=>null);
 const ranking=[...participants].filter(p=>p.gift_coins>0).sort((a,b)=>b.gift_coins-a.gift_coins).slice(0,10);
 const hostEffects=await activeEffectsFor(env,[room.host_id]);
 const set=await env.DB.prepare('SELECT * FROM live_room_settings WHERE room_id=?').bind(room.id).first().catch(()=>null);
 const mods=await env.DB.prepare('SELECT user_id FROM live_moderators WHERE room_id=?').bind(room.id).all().catch(()=>({results:[]}));
 const reqs=await env.DB.prepare(`SELECT r.user_id,r.status,u.username,u.display_name FROM live_guest_requests r JOIN users u ON u.id=r.user_id WHERE r.room_id=? AND r.status='pending' ORDER BY r.created_at LIMIT 20`).bind(room.id).all().catch(()=>({results:[]}));
 const extras=await liveExtras(env,room.id);
 const battle=await env.DB.prepare(`SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status IN ('pending','active') ORDER BY id DESC LIMIT 1`).bind(room.id,room.id).first().catch(()=>null);
 let battleView=null;
 if(battle){const otherId=battle.room_id===room.id?battle.opponent_room_id:battle.room_id;const other=await env.DB.prepare('SELECT r.gift_coins,r.likes_count,u.username,u.display_name FROM live_rooms r JOIN users u ON u.id=r.host_id WHERE r.id=?').bind(otherId).first().catch(()=>null);const sc=await env.DB.prepare('SELECT room_id,COALESCE(SUM(points),0) points FROM live_battle_scores WHERE battle_id=? GROUP BY room_id').bind(battle.id).all().catch(()=>({results:[]}));const scoreFor=id=>Number((sc.results||[]).find(x=>x.room_id===id)?.points||0);const fog=extras.fog_until&&Date.parse(extras.fog_until)>Date.now();const endsMs=battle.ends_at?Date.parse(String(battle.ends_at).replace(' ','T')+'Z'):null;const phase=battle.status==='pending'?'pending':(endsMs&&endsMs<=Date.now()?(endsMs+180000>Date.now()?'victory':'ended'):'active');const myPts=scoreFor(room.id),oppPts=scoreFor(otherId);const winner=phase==='victory'||phase==='ended'?(myPts>oppPts?'me':oppPts>myPts?'opponent':'tie'):null;const otherExtras=await liveExtras(env,otherId);battleView={id:battle.id,mode:battle.mode,status:battle.status,phase,ends_at:battle.ends_at,victory_ends_at:endsMs?new Date(endsMs+180000).toISOString():null,winner,my_score:fog&&phase==='active'?null:myPts,opponent_score:fog&&phase==='active'?null:oppPts,fog:!!fog&&phase==='active',multiplier:liveMultiplier(extras),speed_until:extras.speed_until||null,speed_phase:extras.speed_phase||0,boost_until:extras.boost_until||null,team_scores:extras.team_scores||{A:0,B:0},opponent:other?{username:other.username,display_name:other.display_name}:null,is_challenger:battle.room_id===room.id,victory_task:extras.victory_task||otherExtras.victory_task||null,victory_task_response:extras.victory_task_response||otherExtras.victory_task_response||null,can_rematch:phase==='victory'||phase==='ended'}}
 const poll=await env.DB.prepare("SELECT * FROM live_polls WHERE room_id=? AND status='open' ORDER BY id DESC LIMIT 1").bind(room.id).first().catch(()=>null);
 let pollView=null;
 if(poll){let opts=[];try{opts=JSON.parse(poll.options)}catch(e){}const votes=await env.DB.prepare('SELECT choice,COUNT(*) c FROM live_poll_votes WHERE poll_id=? GROUP BY choice').bind(poll.id).all().catch(()=>({results:[]}));pollView={id:poll.id,question:poll.question,options:opts,kind:poll.kind||'poll',counts:opts.map((_,i)=>Number((votes.results||[]).find(v=>v.choice===i)?.c||0))};if(pollView.kind==='gift'){const gc=await env.DB.prepare('SELECT gift_name,COALESCE(SUM(coins),0) c FROM live_gift_events WHERE room_id=? AND applied=1 AND created_at>=? GROUP BY gift_name').bind(room.id,poll.created_at).all().catch(()=>({results:[]}));pollView.counts=opts.map(o=>Number((gc.results||[]).find(v=>v.gift_name===o)?.c||0))}}
 const qs=await env.DB.prepare(`SELECT q.id,q.body,q.answer,q.status,u.username,u.display_name FROM live_questions q JOIN users u ON u.id=q.user_id WHERE q.room_id=? ORDER BY q.id DESC LIMIT 20`).bind(room.id).all().catch(()=>({results:[]}));
 const pinned=set?.pinned_message_id?await env.DB.prepare(`SELECT m.body,m.bubble_design,u.username,u.display_name FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.id=? AND m.room_id=?`).bind(set.pinned_message_id,room.id).first().catch(()=>null):null;
 const topComments=await env.DB.prepare(`SELECT m.user_id,u.username,u.display_name,COUNT(*) comments FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND m.kind='chat' GROUP BY m.user_id ORDER BY comments DESC LIMIT 5`).bind(room.id).all().catch(()=>({results:[]}));
 const members=await env.DB.prepare("SELECT kind,COUNT(*) c FROM live_memberships WHERE host_id=? AND (expires_at IS NULL OR expires_at>datetime('now')) GROUP BY kind").bind(room.host_id).all().catch(()=>({results:[]}));
 const gameRow=await liveCurrentGame(env,room.id);
 const gameRanking=await env.DB.prepare(`SELECT s.user_id,s.points,s.wins,u.username,u.display_name FROM live_game_scores s JOIN users u ON u.id=s.user_id WHERE s.room_id=? ORDER BY s.points DESC,s.wins DESC LIMIT 10`).bind(room.id).all().catch(()=>({results:[]}));
 const leagueRow=await env.DB.prepare('SELECT COALESCE(SUM(points),0) points,COALESCE(SUM(wins),0) wins FROM live_game_scores WHERE user_id=?').bind(room.host_id).first().catch(()=>null);
 const leaguePoints=Number(leagueRow?.points||0);
 const mine=await env.DB.prepare("SELECT kind FROM live_memberships WHERE host_id=? AND user_id=? AND (expires_at IS NULL OR expires_at>datetime('now'))").bind(room.host_id,meId).all().catch(()=>({results:[]}));
 const gallery=await env.DB.prepare('SELECT gift_name,COUNT(*) count,COALESCE(SUM(coins),0) coins FROM live_gift_events WHERE room_id=? AND applied=1 GROUP BY gift_name ORDER BY coins DESC LIMIT 30').bind(room.id).all().catch(()=>({results:[]}));
 const alerts=await env.DB.prepare('SELECT id,kind,body,created_at FROM live_alerts WHERE room_id=? ORDER BY id DESC LIMIT 10').bind(room.id).all().catch(()=>({results:[]}));
 const myTeam=await env.DB.prepare('SELECT team FROM live_team_members WHERE room_id=? AND user_id=?').bind(room.id,meId).first().catch(()=>null);
 await ensureSearchBuildTables(env);
 const wishRows=await env.DB.prepare("SELECT id,label,gift_name,points,status,created_at,fulfilled_at FROM live_wishes WHERE room_id=? AND status IN ('open','fulfilled') ORDER BY CASE status WHEN 'open' THEN 0 ELSE 1 END,points DESC,id LIMIT 12").bind(room.id).all().catch(()=>({results:[]}));
 const wishes=(wishRows.results||[]).map(w=>({id:w.id,label:w.label,gift_name:w.gift_name,gift_coins:LIVE_GIFT_PRICES[w.gift_name]||null,points:Number(w.points||0),status:w.status,fulfilled_at:w.fulfilled_at||null}));
 const queueRows=await env.DB.prepare(`SELECT q.user_id,q.status,q.created_at,u.username,u.display_name,COALESCE((SELECT SUM(g.coins) FROM live_gift_events g WHERE g.room_id=q.room_id AND g.sender_id=q.user_id AND g.applied=1),0) AS contribution FROM live_play_queue q JOIN users u ON u.id=q.user_id WHERE q.room_id=? AND q.status IN ('waiting','invited') AND ${eligibleTarget('u')} ORDER BY q.created_at LIMIT 50`).bind(room.id).all().catch(()=>({results:[]}));
 const isHostOrMod=room.host_id===meId||(mods.results||[]).some(x=>x.user_id===meId);
 const playQueueAll=(queueRows.results||[]).map((q,i)=>({position:i+1,user_id:q.user_id,username:q.username,display_name:q.display_name,status:q.status,created_at:q.created_at,contribution:Number(q.contribution||0),is_me:q.user_id===meId}));
 const playQueue=isHostOrMod?playQueueAll:playQueueAll.filter(q=>q.is_me);
 // Kein gesetztes Ziel ist goal:null, kein Standard-Ziel. Nur eine
 // gespeicherte Zeile mit Name und Coins > 0 ist ein echtes Ziel -
 // auch wenn der Host es selbst "Creator-Ziel" genannt hat. Die
 // ''/0-Werte sind der "kein Ziel"-Zustand (s. live/settings, live/pin).
 const giftEffects=await loadLiveGiftEffects(env,room.id,20);
 const songQueue=giftEffects.filter(e=>(e.effect_type==='song'||e.effect_type==='music_request')&&e.status==='queued').reverse();
 const goalLabel=String(set?.goal_label||'').trim(),goalCoins=Number(set?.goal_coins||0);
 const goalView=goalLabel&&goalCoins>0?{label:goalLabel,coins:goalCoins,progress:Number(room.gift_coins||0)}:null;
 const extraView={multiplier:liveMultiplier(extras),speed_until:extras.speed_until||null,speed_phase:extras.speed_phase||0,boost_until:extras.boost_until||null,fog_until:extras.fog_until||null,hammer_until:extras.hammer_until||null,team_scores:extras.team_scores||{A:0,B:0},my_team:myTeam?.team||null,guess:extras.guess?{question:extras.guess.question,winner:extras.guess.winner||null,guesses:extras.guess.guesses||0,open:!extras.guess.winner}:null,treasure:extras.treasure?{id:extras.treasure.id,coins:extras.treasure.coins,remaining:extras.treasure.remaining,opens_at:extras.treasure.opens_at,claimed:extras.treasure.claimed||0}:null};
 return {id:room.id,host_id:room.host_id,wishes,gift_effects:giftEffects,song_queue:songQueue,play_queue:playQueue,play_queue_count:playQueueAll.filter(q=>q.status==='waiting').length,extras:extraView,gift_gallery:(gallery.results||[]).map(g=>({gift_name:g.gift_name,count:Number(g.count),coins:Number(g.coins)})),alerts:(alerts.results||[]).reverse(),host_live_effects:(hostEffects.get(room.host_id)||{}).live_effects||[],host_username:room.host_username,host_display_name:room.host_display_name,host_avatar_url:safeStoredAvatarUrl(room.host_avatar_url),host_following_by_me:room.host_id===meId?null:!!hostFollowingRow,title:room.title,status:room.status,likes_count:Number(room.likes_count||0),gift_coins:Number(room.gift_coins||0),viewer_count:participants.filter(p=>p.role==='viewer').length,participant_count:participants.length,my_guest_status:(await env.DB.prepare('SELECT status FROM live_guest_requests WHERE room_id=? AND user_id=?').bind(room.id,meId).first().catch(()=>null))?.status||null,participants,ranking,created_at:room.created_at,
  goal:goalView,guest_mode:set?.guest_mode||'request',keywords:room.host_id===meId?(set?.keywords||''):'',moderator_ids:(mods.results||[]).map(x=>x.user_id),is_moderator:(mods.results||[]).some(x=>x.user_id===meId),guest_requests:room.host_id===meId?(reqs.results||[]):[],battle:battleView,poll:pollView,questions:qs.results||[],pinned:pinned?{body:pinned.body,username:pinned.username,display_name:pinned.display_name,bubble_design:parseBubbleDesign(pinned.bubble_design)}:null,membership_counts:Object.fromEntries((members.results||[]).map(x=>[x.kind,Number(x.c)])),my_memberships:(mine.results||[]).map(x=>x.kind),top_commenters:(topComments.results||[]).map(x=>({user_id:x.user_id,username:x.username,display_name:x.display_name,comments:Number(x.comments||0)})),reward_tier:Number(room.gift_coins||0)>=1000?'gold':Number(room.gift_coins||0)>=500?'silver':Number(room.gift_coins||0)>=100?'bronze':'start',voice_seats:20,max_people:20,max_guests:19,
  game:liveGameView(gameRow,meId),game_ranking:(gameRanking.results||[]).map(x=>({user_id:x.user_id,username:x.username,display_name:x.display_name,points:Number(x.points||0),wins:Number(x.wins||0)})),
  league:{points:leaguePoints,wins:Number(leagueRow?.wins||0),label:leaguePoints>=500?'Liga Gold':leaguePoints>=200?'Liga Silber':leaguePoints>=50?'Liga Bronze':'Liga Start'},
  creator_rank:Number(room.gift_coins||0)>=1000?'Creator-Rang Gold':Number(room.gift_coins||0)>=500?'Creator-Rang Silber':Number(room.gift_coins||0)>=100?'Creator-Rang Bronze':'Creator-Rang Start'};
}
async function liveParticipant(env,roomId,userId){
 return env.DB.prepare("SELECT * FROM live_participants WHERE room_id=? AND user_id=? AND last_seen_at>datetime('now','-45 seconds')").bind(roomId,userId).first();
}
async function liveGuestApproved(env,room,userId){
 if(room.host_id===userId)return true;
 const set=await env.DB.prepare('SELECT guest_mode FROM live_room_settings WHERE room_id=?').bind(room.id).first().catch(()=>null);
 const mode=set?.guest_mode||'request';
 if(mode==='open')return true;
 if(mode==='off')return false;
 if(mode==='followers'){
  const f=await env.DB.prepare('SELECT 1 x FROM follows WHERE follower_id=? AND following_id=?').bind(userId,room.host_id).first().catch(()=>null);
  if(f)return true;
 }
 const r=await env.DB.prepare("SELECT 1 x FROM live_guest_requests WHERE room_id=? AND user_id=? AND status='approved'").bind(room.id,userId).first().catch(()=>null);
 return !!r;
}
async function liveRate(env,me,action,limit){
 if(await rateLimit(env,me.id,'live_'+action,limit,'minute'))return null;
 return json({ok:false,code:'rate_limited',error:'Zu viele Aktionen in kurzer Zeit. Bitte kurz warten.'},429);
}
async function liveBlocked(env,a,b){
 try{const r=await env.DB.prepare('SELECT 1 AS x FROM blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?) LIMIT 1').bind(a,b,b,a).first();return !!r}catch(e){return false}
}

// --- Live-Spiele: servergeführter, synchroner Spielstand (eigener Stil) ---
// Snapshot 44 (KI6): Definitionen exakt wie Frontend-Katalog
// (live/games.js): gleiche Namen/IDs/Icons/Spielerzahlen, max. 20
// wie im Live-Raum (Host + Gaeste). Spiele-Raum: games/index.html.
const LIVE_GAMES={
ludo:{title:'Ludo',icon:'🎲',min:2,max:4},wheel:{title:'Glücksrad',icon:'🎡',min:2,max:20},quiz:{title:'Quiz',icon:'🧠',min:2,max:20},vote:{title:'Abstimmung',icon:'🗳️',min:2,max:20},heart:{title:'Herz-Challenge',icon:'💖',min:2,max:20},countdown:{title:'Countdown-Party',icon:'⏱️',min:2,max:20},dice:{title:'Würfel-Duell',icon:'🎲',min:2,max:20},rps:{title:'Stein-Schere-Papier',icon:'✊',min:2,max:20},guess:{title:'Zahlen raten',icon:'🔢',min:2,max:20},
bingo:{title:'Bingo',icon:'🎱',min:2,max:20},memory:{title:'Memory',icon:'🃏',min:2,max:4},reaction:{title:'Reaktionsspiel',icon:'⚡',min:2,max:20},word:{title:'Wortspiel',icon:'🔤',min:2,max:20},truefalse:{title:'Wahr oder Falsch',icon:'✅',min:2,max:20},emoji:{title:'Emoji raten',icon:'😀',min:2,max:20},music:{title:'Musik-Quiz',icon:'🎵',min:2,max:20},
tictactoe:{title:'Tic-Tac-Toe',icon:'❌',min:2,max:2},connect4:{title:'Vier gewinnt',icon:'🔴',min:2,max:2},battleship:{title:'Schiffe versenken',icon:'🚢',min:2,max:2},hangman:{title:'Hangman',icon:'🪢',min:2,max:20},citycountry:{title:'Stadt-Land-Fluss',icon:'🏙️',min:2,max:20},card:{title:'Karten höher/tiefer',icon:'🂡',min:2,max:20},coin:{title:'Münzwurf',icon:'🪙',min:2,max:20},slot:{title:'Slot-Glück',icon:'🎰',min:2,max:20},typing:{title:'Tipp-Rennen',icon:'⌨️',min:2,max:20},color:{title:'Farb-Challenge',icon:'🎨',min:2,max:20},songtitle:{title:'Song-Titel raten',icon:'🎤',min:2,max:20},filmemoji:{title:'Film-Emoji',icon:'🎬',min:2,max:20},math:{title:'Mathe-Duell',icon:'➗',min:2,max:20},general:{title:'Allgemeinwissen',icon:'🌍',min:2,max:20},battlepoints:{title:'Battle-Punkte',icon:'⚔️',min:2,max:20},
chess:{title:'Schach',icon:'♟️',min:2,max:2},checkers:{title:'Dame',icon:'⚫',min:2,max:2},mill:{title:'Mühle',icon:'◎',min:2,max:2},kniffel:{title:'Kniffel',icon:'🎲',min:2,max:6},maumau:{title:'Mau-Mau',icon:'🃏',min:2,max:6},stack:{title:'Flivanto-Stapel',icon:'🌈',min:2,max:8},domino:{title:'Domino',icon:'🁣',min:2,max:4},sudoku:{title:'Sudoku-Duell',icon:'🔢',min:2,max:20},crossword:{title:'Kreuzwort',icon:'✏️',min:2,max:20},picture:{title:'Bilder raten',icon:'🖼️',min:2,max:20},sound:{title:'Geräusche raten',icon:'🔊',min:2,max:20},country:{title:'Länder-Quiz',icon:'🗺️',min:2,max:20},footballquiz:{title:'Fußball-Quiz',icon:'⚽',min:2,max:20},filmquiz:{title:'Film-Quiz',icon:'🍿',min:2,max:20},
billiard:{title:'Billard',icon:'🎱',min:2,max:4},bowling:{title:'Bowling',icon:'🎳',min:2,max:8},darts:{title:'Darts',icon:'🎯',min:2,max:8},minigolf:{title:'Minigolf',icon:'⛳',min:2,max:8},racing:{title:'Autorennen',icon:'🏎️',min:2,max:20},snake:{title:'Snake Arena',icon:'🐍',min:2,max:8},blocks:{title:'Flivanto-Blöcke',icon:'🧱',min:2,max:8},flappy:{title:'Flammen-Flug',icon:'🔥',min:2,max:20},labyrinth:{title:'Flivanto-Labyrinth',icon:'👾',min:2,max:8},penalty:{title:'Fußball-Elfmeter',icon:'⚽',min:2,max:20},basketball:{title:'Basketball-Wurf',icon:'🏀',min:2,max:20},fishing:{title:'Angelspiel',icon:'🎣',min:2,max:20}};
const LIVE_QUIZ=[{q:'Wie viele Minuten hat ein Tag?',o:['720','1.440','2.400','600'],a:1},{q:'Welche Farbe entsteht aus Blau und Gelb?',o:['Orange','Lila','Grün','Braun'],a:2},{q:'Wie viele Beine hat eine Spinne?',o:['6','8','10','4'],a:1},{q:'Was ist 15 + 27?',o:['32','42','52','41'],a:1},{q:'Welcher Planet ist der Sonne am nächsten?',o:['Venus','Mars','Merkur','Erde'],a:2},{q:'Wie viele Sekunden hat eine Stunde?',o:['600','3.600','360','6.000'],a:1}];
const LIVE_QUIZ_SETS={
truefalse:[{q:'Wahr oder falsch: Die Erde ist eine Scheibe.',o:['Wahr','Falsch'],a:1},{q:'Wahr oder falsch: Wasser gefriert bei 0 °C.',o:['Wahr','Falsch'],a:0},{q:'Wahr oder falsch: Ein Dreieck hat vier Seiten.',o:['Wahr','Falsch'],a:1},{q:'Wahr oder falsch: Berlin ist die Hauptstadt von Deutschland.',o:['Wahr','Falsch'],a:0}],
emoji:[{q:'😀 Was bedeutet dieses Emoji?',o:['Lachen','Schlafen','Weinen','Wütend'],a:0},{q:'🚀 Was ist das?',o:['Auto','Rakete','Schiff','Zug'],a:1},{q:'🍕 Was ist das?',o:['Kuchen','Pizza','Burger','Salat'],a:1},{q:'❄️ Was bedeutet das?',o:['Sonne','Regen','Schnee','Wind'],a:2}],
music:[{q:'Wie viele Saiten hat eine klassische Gitarre?',o:['4','5','6','7'],a:2},{q:'Welches Instrument hat Tasten und Saiten?',o:['Klavier','Trompete','Flöte','Trommel'],a:0},{q:'Was bedeutet „Tempo“ in der Musik?',o:['Lautstärke','Geschwindigkeit','Tonhöhe','Pause'],a:1},{q:'Wie heißt der tiefe Schlüssel oft?',o:['Violinschlüssel','Bassschlüssel','Altschlüssel','Notenschlüssel'],a:1}],
songtitle:[{q:'🎵 „Alle meine …“ – welches Wort fehlt?',o:['Entchen','Hunde','Autos','Freunde'],a:0},{q:'🎵 „Fuchs, du hast die … gestohlen“',o:['Gans','Kuh','Katze','Maus'],a:0},{q:'🎵 „Hänschen …“',o:['groß','klein','schnell','laut'],a:1},{q:'🎵 „Backe, backe …“',o:['Brot','Kuchen','Pizza','Keks'],a:1}],
filmemoji:[{q:'🦁👑 Welcher Film ist gemeint?',o:['König der Löwen','Findet Nemo','Oben','Cars'],a:0},{q:'🚢🧊 Welcher Film ist gemeint?',o:['Titanic','Avatar','Jaws','Rocky'],a:0},{q:'🕷️🧑 Welcher Held ist gemeint?',o:['Batman','Spider-Man','Superman','Hulk'],a:1},{q:'🧙‍♂️💍 Welcher Film ist gemeint?',o:['Herr der Ringe','Star Wars','Matrix','Shrek'],a:0}],
math:[{q:'Was ist 7 × 8?',o:['54','56','63','48'],a:1},{q:'Was ist 100 − 37?',o:['63','67','73','57'],a:0},{q:'Was ist 12 × 5?',o:['50','55','60','65'],a:2},{q:'Was ist 81 ÷ 9?',o:['7','8','9','11'],a:2}],
general:[{q:'Welche Farbe hat ein Smaragd?',o:['Rot','Grün','Blau','Gelb'],a:1},{q:'Wie viele Kontinente gibt es meist gezählt?',o:['5','6','7','8'],a:2},{q:'Welches Tier ist das größte Landsäugetier?',o:['Nilpferd','Giraffe','Afrikanischer Elefant',' Nashorn'],a:2},{q:'Wie heißt die Währung in Japan?',o:['Won','Yuan','Yen','Ringgit'],a:2}],
picture:[{q:'🖼️ 🌴🏖️☀️ Welcher Ort ist gemeint?',o:['Strand','Berg','Wüste','Stadt'],a:0},{q:'🖼️ 🎂🎈🎁 Was wird gefeiert?',o:['Hochzeit','Geburtstag','Silvester','Karneval'],a:1},{q:'🖼️ 🚑🏥 Was ist gemeint?',o:['Schule','Krankenhaus','Bahnhof','Hotel'],a:1},{q:'🖼️ ⚽🏟️👏 Was ist gemeint?',o:['Konzert','Fußballspiel','Kino','Markt'],a:1}],
sound:[{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Glocke','Alarm','Trommel','Hupe'],a:0,sound:[880,880,660]},{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Vogel','Alarm','Klavier','Regen'],a:1,sound:[440,880,440,880]},{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Hupe','Glocke','Trommel','Flöte'],a:2,sound:[120,90,120,90]},{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Alarm','Vogel','Hupe','Glocke'],a:1,sound:[1200,1600,1300,1800]}],
country:[{q:'Was ist die Hauptstadt von Frankreich?',o:['Rom','Paris','Madrid','Berlin'],a:1},{q:'Welches Land hat die Stadt Sydney?',o:['Kanada','Australien','Neuseeland','Südafrika'],a:1},{q:'Durch welches Land fließt der Nil hauptsächlich?',o:['Ägypten','Marokko','Algerien','Tunesien'],a:0},{q:'Was ist die Hauptstadt von Italien?',o:['Mailand','Venedig','Rom','Neapel'],a:2}],
footballquiz:[{q:'Wie viele Spieler einer Mannschaft stehen beim Fußball auf dem Feld?',o:['9','10','11','12'],a:2},{q:'Wie lange dauert ein normales Fußballspiel ohne Verlängerung?',o:['80 Minuten','90 Minuten','100 Minuten','120 Minuten'],a:1},{q:'Was bekommt ein Spieler für grobes Foul oft?',o:['Gelbe oder rote Karte','Ecke','Einwurf','Elfmeter für sich'],a:0},{q:'Von wo wird ein Elfmeter geschossen?',o:['5 Meter','9 Meter','11 Meter','16 Meter'],a:2}],
filmquiz:[{q:'Wer spielt oft den Zauberlehrling mit Blitznarbe?',o:['Harry Potter','Frodo','Luke','Shrek'],a:0},{q:'Welcher Film spielt auf einem sinkenden Schiff?',o:['Avatar','Titanic','Rocky','Cars'],a:1},{q:'Welche Farbe hat Shrek?',o:['Blau','Grün','Rot','Gelb'],a:1},{q:'Wer ist der Cowboy in Toy Story?',o:['Buzz','Woody','Rex','Slinky'],a:1}]};
const LIVE_QUIZ_TYPES=['quiz',...Object.keys(LIVE_QUIZ_SETS)];
function liveRandom(max){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%max}
function liveShuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=liveRandom(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function liveNorm(t){return String(t||'').trim().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]/g,'')}
function liveGamePlayer(u,i){return {user_id:u.id,username:u.username,display_name:u.display_name,color:['rot','blau','grün','gelb'][i%4]}}
function liveGameState(row){try{return JSON.parse(row.state)}catch(e){return {players:[],scores:{}}}}
function liveGameView(row,meId){
 if(!row)return null;const st=liveGameState(row);const view=JSON.parse(JSON.stringify(st));
 if(view.type==='guess'&&row.status!=='ended')delete view.secret;
 if(LIVE_QUIZ_TYPES.includes(view.type)&&view.question&&!view.revealed){view.question={q:view.question.q,o:view.question.o,sound:view.question.sound};view.answers=Object.fromEntries(Object.keys(view.answers||{}).map(k=>[k,null]))}
 if(view.type==='rps'&&!view.revealed){view.chosen=Object.keys(view.choices||{}).map(Number);view.choices={}}
 if(view.type==='word'&&row.status!=='ended')delete view.secret;
 if(view.type==='hangman'){view.masked=(view.secret||'').split('').map(c=>(view.guessed||[]).includes(c)?c:'_').join(' ');if(row.status!=='ended')delete view.secret}
 if(view.type==='memory')view.board=(view.board||[]).map((v,i)=>(view.flipped||[]).includes(i)||(view.matched||[]).includes(i)?v:'');
 if(view.type==='battleship'){view.my_ships=(view.ships||{})[meId]||[];delete view.ships}
 if(view.type==='citycountry'&&!view.revealed){view.submitted=Object.keys(view.answers||{}).map(Number);view.answers={}}
 if(view.type==='coin'&&!view.revealed){view.chosen=Object.keys(view.choices||{}).map(Number);view.choices={}}
 if(view.type==='penalty'&&!view.revealed){view.chosen=Object.keys(view.choices||{}).map(Number);view.choices={}}
 if(view.type==='reaction'&&!view.revealed){view.tapped=Object.keys(view.times||{}).map(Number);view.times={}}
 if(['maumau','stack','domino'].includes(view.type)){view.my_hand=(view.hands||{})[meId]||[];view.hand_counts=Object.fromEntries(Object.entries(view.hands||{}).map(([k,v])=>[k,v.length]));delete view.hands;delete view.deck;view.deck_count=st.deck?st.deck.length:0}
 if(view.type==='sudoku')delete view.solution;
 if(view.type==='fishing')view.casts=Object.fromEntries(Object.entries(view.casts||{}).map(([k,v])=>[k,{spot:v.spot}]));
 delete view.q_index;
 if(view.type==='bingo'){view.my_card=(view.cards||{})[meId]||[];delete view.cards}
 if(view.type==='reaction'){view.go=!!view.go_at&&Date.now()>=Date.parse(view.go_at);delete view.go_at}
 if(view.type==='color'&&!view.revealed){delete view.ink_name;view.answered=Object.keys(view.answers||{}).map(Number);view.answers={}}
 if(view.type==='dice'&&!view.revealed){view.rolled=Object.keys(view.rolls||{}).map(Number);view.my_roll=(view.rolls||{})[meId]??null;view.rolls={}}
 if(view.type==='crossword')view.clues=(view.clues||[]).map((c,i)=>({clue:c.clue,len:c.answer.length,solved_by:(view.solved||{})[i]||null,answer:(view.solved||{})[i]?c.answer:undefined}));
 view.id=row.id;view.room_id=row.room_id;view.host_id=row.host_id;view.status=row.status;view.version=row.version;
 view.is_player=(view.players||[]).some(p=>p.user_id===meId);view.is_invited=(view.invited||[]).includes(meId);
 return view;
}
async function liveCurrentGame(env,roomId){return env.DB.prepare("SELECT * FROM live_games WHERE room_id=? AND status IN ('lobby','active') ORDER BY id DESC LIMIT 1").bind(roomId).first().catch(()=>null)}
async function liveSaveGame(env,row,st,status){
 const r=await env.DB.prepare('UPDATE live_games SET state=?,status=?,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND version=?').bind(JSON.stringify(st),status||row.status,row.id,row.version).run();
 return !!r.meta?.changes;
}
async function liveAwardGame(env,roomId,userId,points,win){
 if(!userId||(!points&&!win))return;
 await env.DB.prepare(`INSERT INTO live_game_scores (room_id,user_id,points,wins) VALUES (?,?,?,?)
  ON CONFLICT(room_id,user_id) DO UPDATE SET points=points+excluded.points,wins=wins+excluded.wins,updated_at=CURRENT_TIMESTAMP`).bind(roomId,userId,points||0,win?1:0).run();
}
function ludoMovable(st,idx,dice){
 const p=st.players[idx];if(!p)return[];const out=[];
 (st.tokens[p.user_id]||[]).forEach((pos,t)=>{if(pos===-1){if(dice===6)out.push(t)}else if(pos<43&&pos+dice<=43)out.push(t)});
 return out;
}
function liveGameInit(st){
 st.scores=st.scores||{};st.winner_id=null;st.message='Spiel läuft';st.round=1;st.turn=0;
 const ids=st.players.map(p=>p.user_id);
 if(st.type==='ludo'){st.tokens={};st.players.forEach(p=>st.tokens[p.user_id]=[-1,-1,-1,-1]);st.phase='roll';st.dice=null;st.movable=[];st.message=st.players[0].display_name||st.players[0].username}
 if(st.type==='wheel'){st.result=null;st.spins=0}
 if(LIVE_QUIZ_TYPES.includes(st.type)){const set=st.type==='quiz'?LIVE_QUIZ:LIVE_QUIZ_SETS[st.type];st.q_index=liveRandom(set.length);st.question=set[st.q_index];st.answers={};st.revealed=false}
 if(st.type==='vote'){st.options=['❤️ Herz','🔥 Feuer','✨ Sterne','🎉 Party'];st.votes={}}
 if(st.type==='heart'||st.type==='countdown'||st.type==='battlepoints'){st.taps={};st.ends_at=new Date(Date.now()+(st.type==='heart'?30000:st.type==='battlepoints'?30000:15000)).toISOString();if(st.type==='battlepoints')st.teams=Object.fromEntries(ids.map((id,i)=>[id,i%2]))}
 if(st.type==='dice'){st.rolls={};st.revealed=false}
 if(st.type==='rps'){st.choices={};st.revealed=false}
 if(st.type==='guess'){st.secret=1+liveRandom(100);st.guesses=[]}
 if(st.type==='bingo'){st.cards={};ids.forEach(id=>{st.cards[id]=liveShuffle(Array.from({length:75},(_,i)=>i+1)).slice(0,25)});st.drawn=[];st.message='Host zieht Zahlen – Reihe voll? Bingo rufen!'}
 if(st.type==='memory'){const icons=['🔥','❤️','⭐','🎲','🍀','🎵','🚀','🐶'];st.board=liveShuffle([...icons,...icons]);st.flipped=[];st.matched=[];st.message='Zwei Karten aufdecken'}
 if(st.type==='reaction'){st.go_at=new Date(Date.now()+2000+liveRandom(4000)).toISOString();st.times={};st.revealed=false;st.message='Warte auf GO …'}
 if(st.type==='word'){const words=['FLIVANTO','CAMERA','FREUNDSCHAFT','LIVESTREAM','SCHMETTERLING','ABENTEUER'];st.secret=words[liveRandom(words.length)];st.scrambled=liveShuffle(st.secret.split('')).join('');st.guesses=[];st.message='Bringe die Buchstaben in die richtige Reihenfolge'}
 if(st.type==='hangman'){const words=['FLIVANTO','FREUNDSCHAFT','ABENTEUER','SCHMETTERLING','LIVESTREAM','GLUECK'];st.secret=words[liveRandom(words.length)];st.guessed=[];st.wrong=0;st.message='Rate Buchstaben, 8 Fehler sind erlaubt'}
 if(st.type==='citycountry'){st.letter='ABCDEFGHIJKLMNOPRSTW'[liveRandom(19)];st.categories=['Stadt','Land','Fluss','Tier','Beruf'];st.answers={};st.revealed=false;st.message='Alles mit '+st.letter}
 if(st.type==='tictactoe'){st.board=Array(9).fill('');st.message='X beginnt'}
 if(st.type==='connect4'){st.board=Array(42).fill('');st.message='Rot beginnt'}
 if(st.type==='battleship'){st.ships={};st.shots={};ids.forEach(id=>{const cells=new Set();while(cells.size<8)cells.add(liveRandom(64));st.ships[id]=[...cells];st.shots[id]=[]});st.message='Triff alle 8 Schiffsfelder des Gegners'}
 if(st.type==='card'){st.current=2+liveRandom(13);st.streaks={};st.last=null;st.message='Ist die nächste Karte höher oder tiefer?'}
 if(st.type==='coin'){st.choices={};st.revealed=false;st.result=null;st.message='Kopf oder Zahl?'}
 if(st.type==='slot'){st.symbols=['🍒','🔥','⭐','💎','🍀','🎲'];st.result=['❔','❔','❔'];st.spins={};st.message='Nur Punkte, kein Echtgeld'}
 if(st.type==='typing'){const phrases=['Flivanto macht Spaß','Wir spielen zusammen live','Schnell tippen gewinnt','Gute Laune im Live'];st.phrase=phrases[liveRandom(phrases.length)];st.started_at=Date.now();st.submissions={};st.message='Tippe den Satz genau ab'}
 if(st.type==='color'){const cols=[['Rot','#ef4444'],['Blau','#3b82f6'],['Grün','#22c55e'],['Gelb','#eab308'],['Lila','#a855f7']];const a=cols[liveRandom(cols.length)];let b=cols[liveRandom(cols.length)];if(b[0]===a[0])b=cols[(cols.indexOf(b)+1)%cols.length];st.word=a[0];st.ink=b[1];st.ink_name=b[0];st.options=liveShuffle(cols.map(c=>c[0]));st.answers={};st.revealed=false;st.message='Welche Farbe hat die Schrift?'}
 if(st.type==='chess'){st.board=Array(64).fill('');const back=['R','N','B','Q','K','B','N','R'];back.forEach((p,i)=>{st.board[i]='b'+p;st.board[8+i]='bP';st.board[48+i]='wP';st.board[56+i]='w'+p});st.message='Weiß beginnt · vereinfacht ohne Schach-Regeln wie Rochade'}
 if(st.type==='checkers'){st.board=Array(64).fill('');for(let r=0;r<8;r++)for(let c=0;c<8;c++){if((r+c)%2===1&&r<3)st.board[r*8+c]='b';if((r+c)%2===1&&r>4)st.board[r*8+c]='w'}st.message='Weiß beginnt'}
 if(st.type==='mill'){st.board=Array(24).fill('');st.placed={};ids.forEach(id=>st.placed[id]=0);st.phase='place';st.message='Abwechselnd 9 Steine setzen'}
 if(st.type==='kniffel'){st.dice=[1,1,1,1,1];st.kept=[false,false,false,false,false];st.rolls_left=3;st.scorecards={};ids.forEach(id=>st.scorecards[id]={});st.message='Bis zu 3-mal würfeln, dann Kategorie wählen'}
 if(st.type==='maumau'){const suits=['♠','♥','♦','♣'],ranks=['7','8','9','10','B','D','K','A'];let deck=liveShuffle(suits.flatMap(s=>ranks.map(r=>({s,r}))));st.hands={};ids.forEach(id=>st.hands[id]=deck.splice(0,5));st.discard=deck.pop();st.deck=deck;st.wish=null;st.message='Passende Farbe oder Zahl legen'}
 if(st.type==='stack'){const cols=['Rot','Blau','Grün','Gelb'];let deck=[];cols.forEach(c=>{for(let n=0;n<=9;n++)deck.push({c,n:String(n)});deck.push({c,n:'Aussetzen'},{c,n:'Richtung'},{c,n:'+2'})});deck.push({c:'Wild',n:'Farbwahl'},{c:'Wild',n:'+4'});deck=liveShuffle(deck);st.hands={};ids.forEach(id=>st.hands[id]=deck.splice(0,7));st.discard=deck.find(x=>x.c!=='Wild')||deck[0];deck=deck.filter(x=>x!==st.discard);st.deck=deck;st.direction=1;st.wish=null;st.message='Flivanto-Stapel: Farbe oder Zahl passen'}
 if(st.type==='domino'){let tiles=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)tiles.push([a,b]);tiles=liveShuffle(tiles);st.hands={};ids.forEach(id=>st.hands[id]=tiles.splice(0,7));st.chain=[tiles.pop()];st.deck=tiles;st.passes=0;st.message='Passenden Stein links oder rechts anlegen'}
 if(st.type==='sudoku'){const base=[1,2,3,4,5,6,7,8,9];const shift=liveRandom(9);st.solution=Array.from({length:81},(_,i)=>{const r=Math.floor(i/9),c=i%9;return base[(c+3*(r%3)+Math.floor(r/3)+shift)%9]});const blanks=new Set();while(blanks.size<36)blanks.add(liveRandom(81));st.puzzle=st.solution.map((v,i)=>blanks.has(i)?0:v);st.filled={};st.mistakes={};st.message='Gemeinsames Sudoku – richtige Zahl gibt Punkte'}
 if(st.type==='crossword'){const all=[{clue:'Hauptstadt von Deutschland',answer:'BERLIN'},{clue:'Tier mit Rüssel',answer:'ELEFANT'},{clue:'Farbe des Himmels',answer:'BLAU'},{clue:'Gerät zum Telefonieren',answer:'HANDY'},{clue:'Jahreszeit mit Schnee',answer:'WINTER'}];st.clues=liveShuffle(all).slice(0,4);st.solved={};st.message='Löse die Hinweise'}
 if(st.type==='billiard'){st.balls=[{x:70,y:50,n:1,pocket:false},{x:76,y:44,n:2,pocket:false},{x:76,y:56,n:3,pocket:false},{x:82,y:50,n:8,pocket:false}];st.cue={x:20,y:50};st.shots={};st.message='Winkel und Kraft wählen, Kugel versenken'}
 if(st.type==='bowling'){st.pins=Array(10).fill(true);st.throws={};st.message='Zielen und werfen – 5 Würfe pro Spieler'}
 if(st.type==='darts'){st.throws={};st.last=null;st.message='Zielpunkt wählen – Mitte gibt 50 Punkte, 5 Würfe'}
 if(st.type==='minigolf'){st.ball={x:10,y:50};st.hole={x:88,y:20+liveRandom(60)};st.strokes={};st.message='Winkel und Kraft – Ball ins Loch'}
 if(st.type==='racing'){st.distance={};st.lanes={};ids.forEach(id=>{st.distance[id]=0;st.lanes[id]=1});st.obstacle_lane=liveRandom(3);st.finish=50;st.message='Tippen zum Fahren, Spur wechseln, Hindernis ausweichen'}
 if(st.type==='snake'){st.snakes={};st.dirs={};ids.forEach((id,i)=>{st.snakes[id]=[i*2,10+i*2];st.dirs[id]='right'});st.apple=55;st.message='Richtung wählen – Apfel fressen gibt Punkte'}
 if(st.type==='blocks'){st.boards={};st.pieces={};ids.forEach(id=>{st.boards[id]=Array(160).fill('');st.pieces[id]={x:4,shape:liveRandom(4)}});st.message='Flivanto-Blöcke: bewegen, drehen, fallen lassen'}
 if(st.type==='flappy'){st.birds={};ids.forEach(id=>st.birds[id]={y:50,score:0,alive:true});st.obstacle={x:90,gap:30+liveRandom(40)};st.message='Flammen-Flug: flattern und durch die Lücke'}
 if(st.type==='labyrinth'){st.pos={};ids.forEach((id,i)=>st.pos[id]=i);st.pellets=Array.from({length:100},(_,i)=>i).filter(i=>i%3===0);st.ghosts=[55,66];st.message='Punkte fressen, Geistern ausweichen'}
 if(st.type==='penalty'){st.choices={};st.revealed=false;st.shooter=0;st.message='Schütze und Torwart wählen heimlich eine Ecke'}
 if(st.type==='basketball'){st.throws={};st.last=null;st.message='Winkel und Kraft – 5 Würfe pro Spieler'}
 if(st.type==='fishing'){st.casts={};st.catches={};st.message='Auswerfen, auf Biss warten, rechtzeitig einholen'}
 return st;
}

function liveGamePlay(st,me,idx,isHost,action,body,awards){
 const fail=(m,c=400)=>({error:json({ok:false,error:m},c)});
 const ids=st.players.filter(p=>!p.left).map(p=>p.user_id);
 const add=(uid,pts,win)=>{if(pts)st.scores[uid]=(st.scores[uid]||0)+pts;awards.push([uid,pts||0,!!win])};
 const nextTurn=(step=1)=>{st.turn=(st.turn+step)%st.players.length;let guard=0;while(st.players[st.turn]?.left&&guard++<10)st.turn=(st.turn+1)%st.players.length};
 const winGame=(uid,msg,pts=15)=>{st.winner_id=uid;st.message=msg;add(uid,pts,true);return {ok:true,status:'ended'}};
 const myTurn=()=>st.turn===idx;
 // Quiz-like
 if(LIVE_QUIZ_TYPES.includes(st.type)){
  if(action==='answer'){if(st.revealed)return fail('Schon aufgelöst.',409);if(st.answers[me.id]!==undefined)return fail('Schon geantwortet.',409);st.answers[me.id]=Math.max(0,Math.min(st.question.o.length-1,Number(body.choice)||0));
   if(Object.keys(st.answers).length>=ids.length){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.user_id]===st.question.a)add(p.user_id,10)});st.message='Aufgelöst'}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);if(!st.revealed){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.user_id]===st.question.a)add(p.user_id,10)});return {ok:true}}
   const set=st.type==='quiz'?LIVE_QUIZ:LIVE_QUIZ_SETS[st.type];st.round++;st.q_index=(st.q_index+1+liveRandom(set.length-1))%set.length;st.question=set[st.q_index];st.answers={};st.revealed=false;st.message='Neue Frage';return {ok:true}}
 }
 if(st.type==='bingo'){
  if(action==='draw'){if(!isHost)return fail('Nur Host zieht.',403);let n;do{n=1+liveRandom(75)}while(st.drawn.includes(n));st.drawn.push(n);st.message='🎱 Zahl '+n;return {ok:true,number:n}}
  if(action==='claim'){const card=st.cards[me.id]||[],marked=card.map(n=>st.drawn.includes(n));let bingo=false;
   for(let r=0;r<5;r++)if([0,1,2,3,4].every(c=>marked[r*5+c]))bingo=true;
   for(let c=0;c<5;c++)if([0,1,2,3,4].every(r=>marked[r*5+c]))bingo=true;
   if([0,6,12,18,24].every(i=>marked[i])||[4,8,12,16,20].every(i=>marked[i]))bingo=true;
   if(!bingo)return fail('Noch keine volle Reihe.',409);return winGame(me.id,'🏆 BINGO! '+(me.display_name||me.username),20)}
 }
 if(st.type==='memory'&&action==='flip'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const i=Number(body.cell);
  if(!(i>=0&&i<16)||st.matched.includes(i)||st.flipped.includes(i))return fail('Karte geht nicht.',409);
  st.flipped.push(i);
  if(st.flipped.length===2){const [a,b]=st.flipped;
   if(st.board[a]===st.board[b]){st.matched.push(a,b);add(me.id,5);st.message='✅ Paar gefunden!';if(st.matched.length===16){const best=Object.entries(st.scores).sort((x,y)=>y[1]-x[1])[0];return winGame(Number(best[0]),'🏆 Memory beendet',10)}}
   else{st.message='❌ Kein Paar';nextTurn()}
   st.flipped=[]}
  return {ok:true};
 }
 if(st.type==='reaction'){
  if(action==='tap'){if(st.times[me.id]!==undefined)return fail('Schon getippt.',409);const ms=Date.now()-Date.parse(st.go_at);st.times[me.id]=ms;
   if(Object.keys(st.times).length>=ids.length){st.revealed=true;const valid=Object.entries(st.times).filter(([,v])=>v>=0).sort((a,b)=>a[1]-b[1]);if(valid[0]){add(Number(valid[0][0]),10,true);st.winner_id=Number(valid[0][0]);st.message='⚡ Schnellste Reaktion: '+valid[0][1]+' ms'}else st.message='Alle zu früh!'}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);st.round++;st.go_at=new Date(Date.now()+2000+liveRandom(4000)).toISOString();st.times={};st.revealed=false;st.message='Warte auf GO …';return {ok:true}}
 }
 if(st.type==='word'&&action==='guess'){
  const g=liveNorm(body.text);st.guesses.push({name:me.display_name||me.username,text:String(body.text||'').slice(0,40)});
  if(g===liveNorm(st.secret))return winGame(me.id,'🏆 Wort erraten: '+st.secret,15);
  st.message='Nicht richtig – weiter raten';return {ok:true};
 }
 if(st.type==='hangman'&&action==='guess'){
  const letter=String(body.text||'').trim().toUpperCase().slice(0,1);if(!/[A-ZÄÖÜ]/.test(letter))return fail('Ein Buchstabe.');
  if(st.guessed.includes(letter))return fail('Buchstabe war schon.',409);st.guessed.push(letter);
  if(!st.secret.includes(letter)){st.wrong++;if(st.wrong>=8){st.message='💀 Verloren – Wort war '+st.secret;return {ok:true,status:'ended'}}}
  else add(me.id,2);
  if(st.secret.split('').every(c=>st.guessed.includes(c)))return winGame(me.id,'🏆 Wort gelöst: '+st.secret,10);
  st.message='Buchstabe '+letter+' · Fehler '+st.wrong+'/8';return {ok:true};
 }
 if(st.type==='citycountry'){
  if(action==='submit'){const ans=Array.isArray(body.answers)?body.answers:[];st.answers[me.id]=st.categories.map((_,i)=>String(ans[i]||'').trim().slice(0,40));st.message='Antworten abgegeben: '+Object.keys(st.answers).length+'/'+ids.length;return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);
   if(!st.revealed){st.revealed=true;st.categories.forEach((_,ci)=>{const vals={};Object.entries(st.answers).forEach(([uid,ans])=>{const v=liveNorm(ans[ci]);if(v&&liveNorm(ans[ci]).startsWith(liveNorm(st.letter)))vals[v]=(vals[v]||0)+1});
    Object.entries(st.answers).forEach(([uid,ans])=>{const v=liveNorm(ans[ci]);if(v&&v.startsWith(liveNorm(st.letter)))add(Number(uid),vals[v]===1?10:5)})});st.message='Aufgelöst – Punkte vergeben';return {ok:true}}
   st.round++;st.letter='ABCDEFGHIJKLMNOPRSTW'[liveRandom(19)];st.answers={};st.revealed=false;st.message='Alles mit '+st.letter;return {ok:true}}
 }
 if(st.type==='tictactoe'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const i=Number(body.cell);if(!(i>=0&&i<9)||st.board[i])return fail('Feld belegt.',409);
  const mark=idx===0?'X':'O';st.board[i]=mark;const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  if(lines.some(l=>l.every(x=>st.board[x]===mark)))return winGame(me.id,'🏆 '+mark+' gewinnt!',15);
  if(st.board.every(Boolean)){st.message='Unentschieden';return {ok:true,status:'ended'}}nextTurn();return {ok:true};
 }
 if(st.type==='connect4'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const c=Number(body.column);if(!(c>=0&&c<7))return fail('Spalte 1–7.');
  let row=-1;for(let r=5;r>=0;r--)if(!st.board[r*7+c]){row=r;break}if(row<0)return fail('Spalte voll.',409);
  const mark=idx===0?'🔴':'🟡';st.board[row*7+c]=mark;
  const dirs=[[1,0],[0,1],[1,1],[1,-1]];let won=false;
  for(const [dc,dr] of dirs)for(let k=-3;k<=0;k++){let ok=true;for(let j=0;j<4;j++){const cc=c+dc*(k+j),rr=row+dr*(k+j);if(cc<0||cc>6||rr<0||rr>5||st.board[rr*7+cc]!==mark)ok=false}if(ok)won=true}
  if(won)return winGame(me.id,'🏆 Vier gewinnt!',20);
  if(st.board.every(Boolean)){st.message='Unentschieden';return {ok:true,status:'ended'}}nextTurn();return {ok:true};
 }
 if(st.type==='battleship'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const cell=Number(body.cell);if(!(cell>=0&&cell<64))return fail('Feld wählen.');
  const opp=st.players[1-idx];if(!opp)return fail('Gegner fehlt.',409);
  if(st.shots[me.id].some(s=>s.cell===cell))return fail('Schon geschossen.',409);
  const hit=st.ships[opp.user_id].includes(cell);st.shots[me.id].push({cell,hit});
  if(hit){add(me.id,3);st.message='💥 Treffer! Nochmal schießen';
   if(st.ships[opp.user_id].every(c=>st.shots[me.id].some(s=>s.cell===c&&s.hit)))return winGame(me.id,'🏆 Alle Schiffe versenkt!',25)}
  else{st.message='🌊 Wasser';nextTurn()}return {ok:true,hit};
 }
 if(st.type==='card'&&action==='choose'){
  const guess=String(body.choice||'');if(!['higher','lower'].includes(guess))return fail('Höher oder tiefer wählen.');
  let next=2+liveRandom(13);if(next===st.current)next=next===14?13:next+1;
  const correct=(guess==='higher'&&next>st.current)||(guess==='lower'&&next<st.current);
  st.last={from:st.current,to:next,correct,name:me.display_name||me.username};st.current=next;
  if(correct){st.streaks[me.id]=(st.streaks[me.id]||0)+1;add(me.id,3);st.message='✅ Richtig! Serie '+st.streaks[me.id]}else{st.streaks[me.id]=0;st.message='❌ Falsch – neue Karte '+next}
  return {ok:true,correct};
 }
 if(st.type==='coin'){
  if(action==='choose'){if(st.revealed)return fail('Schon aufgelöst.',409);const c=String(body.choice||'');if(!['kopf','zahl'].includes(c))return fail('Kopf oder Zahl.');st.choices[me.id]=c;
   if(Object.keys(st.choices).length>=ids.length){st.revealed=true;st.result=liveRandom(2)?'kopf':'zahl';st.players.forEach(p=>{if(st.choices[p.user_id]===st.result)add(p.user_id,5)});st.message='🪙 Ergebnis: '+st.result}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);st.round++;st.choices={};st.revealed=false;st.result=null;st.message='Kopf oder Zahl?';return {ok:true}}
 }
 if(st.type==='slot'&&action==='spin'){
  st.result=[0,1,2].map(()=>st.symbols[liveRandom(st.symbols.length)]);st.spins[me.id]=(st.spins[me.id]||0)+1;
  let pts=0;if(st.result[0]===st.result[1]&&st.result[1]===st.result[2])pts=25;else if(st.result[0]===st.result[1]||st.result[1]===st.result[2]||st.result[0]===st.result[2])pts=5;
  if(pts)add(me.id,pts);st.message='🎰 '+st.result.join(' ')+(pts?' +'+pts+' Punkte':' – kein Treffer');return {ok:true,points:pts};
 }
 if(st.type==='typing'&&action==='submit'){
  if(st.submissions[me.id])return fail('Schon abgegeben.',409);
  if(liveNorm(body.text)!==liveNorm(st.phrase))return fail('Satz stimmt noch nicht genau.',409);
  const ms=Date.now()-st.started_at;st.submissions[me.id]=ms;
  if(Object.keys(st.submissions).length===1){add(me.id,15,true);st.winner_id=me.id;st.message='⌨️ Schnellster: '+(me.display_name||me.username)+' in '+(ms/1000).toFixed(1)+' s'}
  else add(me.id,5);
  return {ok:true,ms};
 }
 if(st.type==='color'){
  if(action==='answer'){if(st.revealed)return fail('Schon aufgelöst.',409);if(st.answers[me.id]!==undefined)return fail('Schon geantwortet.',409);st.answers[me.id]=st.options[Number(body.choice)]||'';
   if(Object.keys(st.answers).length>=ids.length){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.user_id]===st.ink_name)add(p.user_id,10)});st.message='Schriftfarbe war '+st.ink_name}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);const cols=[['Rot','#ef4444'],['Blau','#3b82f6'],['Grün','#22c55e'],['Gelb','#eab308'],['Lila','#a855f7']];const a=cols[liveRandom(5)];let b=cols[liveRandom(5)];if(b[0]===a[0])b=cols[(cols.indexOf(b)+1)%5];st.word=a[0];st.ink=b[1];st.ink_name=b[0];st.options=liveShuffle(cols.map(c=>c[0]));st.answers={};st.revealed=false;st.round++;st.message='Welche Farbe hat die Schrift?';return {ok:true}}
 }
 if(st.type==='battlepoints'&&action==='tap'){
  if(Date.now()>Date.parse(st.ends_at)){const team=[0,0];Object.entries(st.taps).forEach(([uid,n])=>team[st.teams[uid]]+=n);const winTeam=team[0]===team[1]?-1:team[0]>team[1]?0:1;
   st.message='⚔️ Team Rot '+team[0]+' : '+team[1]+' Team Blau';if(winTeam>=0)st.players.forEach(p=>{if(st.teams[p.user_id]===winTeam)add(p.user_id,10,true)});return {ok:true,status:'ended'}}
  st.taps[me.id]=(st.taps[me.id]||0)+1;return {ok:true,taps:st.taps[me.id]};
 }
 // Schach / Dame / Mühle
 if(st.type==='chess'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const from=Number(body.from),to=Number(body.to);
  if(!(from>=0&&from<64&&to>=0&&to<64))return fail('Felder wählen.');
  const piece=st.board[from],color=idx===0?'w':'b';if(!piece||piece[0]!==color)return fail('Eigene Figur wählen.',409);
  const target=st.board[to];if(target&&target[0]===color)return fail('Eigenes Feld.',409);
  const fr=Math.floor(from/8),fc=from%8,tr=Math.floor(to/8),tc=to%8,dr=tr-fr,dc=tc-fc,type=piece[1];
  const clear=()=>{const sr=Math.sign(dr),sc=Math.sign(dc);let r=fr+sr,c=fc+sc;while(r!==tr||c!==tc){if(st.board[r*8+c])return false;r+=sr;c+=sc}return true};
  let ok=false;
  if(type==='P'){const dir=color==='w'?-1:1,start=color==='w'?6:1;ok=(dc===0&&dr===dir&&!target)||(dc===0&&dr===2*dir&&fr===start&&!target&&!st.board[(fr+dir)*8+fc])||(Math.abs(dc)===1&&dr===dir&&!!target)}
  if(type==='N')ok=(Math.abs(dr)===2&&Math.abs(dc)===1)||(Math.abs(dr)===1&&Math.abs(dc)===2);
  if(type==='B')ok=Math.abs(dr)===Math.abs(dc)&&dr!==0&&clear();
  if(type==='R')ok=(dr===0||dc===0)&&(dr||dc)&&clear();
  if(type==='Q')ok=((Math.abs(dr)===Math.abs(dc))||dr===0||dc===0)&&(dr||dc)&&clear();
  if(type==='K')ok=Math.max(Math.abs(dr),Math.abs(dc))===1;
  if(!ok)return fail('Zug geht so nicht (vereinfachte Regeln).',409);
  st.board[to]=type==='P'&&(tr===0||tr===7)?color+'Q':piece;st.board[from]='';
  if(target&&target[1]==='K')return winGame(me.id,'🏆 König geschlagen – Schach gewonnen!',25);
  if(target)add(me.id,2);nextTurn();st.message=(idx===0?'Schwarz':'Weiß')+' ist am Zug';return {ok:true};
 }
 if(st.type==='checkers'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const from=Number(body.from),to=Number(body.to);
  const piece=st.board[from],color=idx===0?'w':'b';if(!piece||piece.toLowerCase()!==color)return fail('Eigenen Stein wählen.',409);
  if(st.board[to])return fail('Feld belegt.',409);
  const fr=Math.floor(from/8),fc=from%8,tr=Math.floor(to/8),tc=to%8,dr=tr-fr,dc=tc-fc,king=piece===piece.toUpperCase();
  let captured=false;
  if(Math.abs(dr)===1&&Math.abs(dc)===1&&(king||dr===(color==='w'?-1:1))){}
  else if(Math.abs(dr)===2&&Math.abs(dc)===2){const mid=((fr+tr)/2)*8+(fc+tc)/2;const mp=st.board[mid];if(!mp||mp.toLowerCase()===color)return fail('Kein Stein zum Schlagen.',409);st.board[mid]='';captured=true;add(me.id,3)}
  else return fail('Diagonal ziehen oder schlagen.',409);
  st.board[to]=(tr===0||tr===7)?color.toUpperCase():piece;st.board[from]='';
  const opp=st.players[1-idx];if(!st.board.some(p=>p&&p.toLowerCase()===(idx===0?'b':'w')))return winGame(me.id,'🏆 Dame gewonnen!',25);
  if(!captured)nextTurn();else st.message='💥 Geschlagen – nochmal ziehen';
  return {ok:true};
 }
 if(st.type==='mill'){
  const adj=[[1,9],[0,2,4],[1,14],[4,10],[1,3,5,7],[4,13],[7,11],[4,6,8],[7,12],[0,10,21],[3,9,11,18],[6,10,15],[8,13,17],[5,12,14,20],[2,13,23],[11,16],[15,17,19],[12,16],[10,19,21],[16,18,20,22],[13,19],[9,18,22],[19,21,23],[14,22]];
  const mills=[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[12,13,14],[15,16,17],[18,19,20],[21,22,23],[0,9,21],[3,10,18],[6,11,15],[1,4,7],[16,19,22],[8,12,17],[5,13,20],[2,14,23]];
  const color=idx===0?'w':'b';
  if(action==='remove'){if(st.phase!=='remove'||!myTurn())return fail('Gerade nichts zu entfernen.',409);const cell=Number(body.cell);
   if(st.board[cell]!==(color==='w'?'b':'w'))return fail('Gegnerstein wählen.',409);st.board[cell]='';add(me.id,5);st.phase=st.players.every(p=>(st.placed[p.user_id]||0)>=9)?'move':'place';nextTurn();
   const oppCount=st.board.filter(x=>x===(color==='w'?'b':'w')).length;
   if(st.players.every(p=>(st.placed[p.user_id]||0)>=9)&&oppCount<3)return winGame(me.id,'🏆 Mühle gewonnen!',25);
   st.message='Stein entfernt';return {ok:true}}
  if(action==='move'){if(!myTurn())return fail('Nicht dein Zug.',409);const to=Number(body.to),from=body.from===undefined?null:Number(body.from);
   if(st.phase==='place'){if(!(to>=0&&to<24)||st.board[to])return fail('Freien Punkt wählen.',409);st.board[to]=color;st.placed[me.id]++}
   else if(st.phase==='move'){if(from===null||st.board[from]!==color||st.board[to]||!adj[from]?.includes(to))return fail('Eigenen Stein auf Nachbarpunkt ziehen.',409);st.board[from]='';st.board[to]=color}
   else return fail('Erst gegnerischen Stein entfernen.',409);
   if(mills.some(m=>m.includes(to)&&m.every(i=>st.board[i]===color))){st.phase='remove';st.message='◎ Mühle! Entferne einen Gegnerstein';return {ok:true}}
   if(st.players.every(p=>(st.placed[p.user_id]||0)>=9))st.phase='move';
   nextTurn();st.message=st.phase==='place'?'Stein setzen':'Stein ziehen';return {ok:true}}
 }
 if(st.type==='kniffel'){
  if(!myTurn())return fail('Nicht dein Zug.',409);
  if(action==='roll'){if(st.rolls_left<=0)return fail('Keine Würfe mehr – Kategorie wählen.',409);
   const keep=Array.isArray(body.kept)?body.kept:st.kept;st.kept=keep.map(Boolean);
   st.dice=st.dice.map((d,i)=>st.kept[i]&&st.rolls_left<3?d:1+liveRandom(6));st.rolls_left--;st.message='🎲 '+st.dice.join(' ')+' · Würfe übrig '+st.rolls_left;return {ok:true,dice:st.dice}}
  if(action==='score'){if(st.rolls_left===3)return fail('Erst würfeln.',409);const cat=String(body.category||'');
   const cats=['Einer','Zweier','Dreier','Vierer','Fünfer','Sechser','Dreierpasch','Viererpasch','Full House','Kleine Straße','Große Straße','Kniffel','Chance'];
   if(!cats.includes(cat))return fail('Kategorie wählen.');
   if(st.scorecards[me.id][cat]!==undefined)return fail('Kategorie schon benutzt.',409);
   const counts=[0,0,0,0,0,0,0];st.dice.forEach(d=>counts[d]++);const sum=st.dice.reduce((a,b)=>a+b,0);let pts=0;
   const num=cats.indexOf(cat)+1;
   if(num>=1&&num<=6)pts=counts[num]*num;
   else if(cat==='Dreierpasch')pts=counts.some(c=>c>=3)?sum:0;
   else if(cat==='Viererpasch')pts=counts.some(c=>c>=4)?sum:0;
   else if(cat==='Full House')pts=counts.includes(3)&&counts.includes(2)?25:0;
   else if(cat==='Kleine Straße'){const u=[...new Set(st.dice)].sort().join('');pts=['1234','2345','3456'].some(x=>u.includes(x))?30:0}
   else if(cat==='Große Straße'){const u=[...new Set(st.dice)].sort().join('');pts=(u==='12345'||u==='23456')?40:0}
   else if(cat==='Kniffel')pts=counts.includes(5)?50:0;
   else if(cat==='Chance')pts=sum;
   st.scorecards[me.id][cat]=pts;st.scores[me.id]=Object.values(st.scorecards[me.id]).reduce((a,b)=>a+b,0);
   st.dice=[1,1,1,1,1];st.kept=[false,false,false,false,false];st.rolls_left=3;nextTurn();
   if(st.players.every(p=>Object.keys(st.scorecards[p.user_id]).length>=13)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Kniffel beendet',15)}
   st.message=cat+': '+pts+' Punkte';return {ok:true,points:pts}}
 }
 if(st.type==='maumau'||st.type==='stack'){
  if(!myTurn())return fail('Nicht dein Zug.',409);
  const hand=st.hands[me.id];
  if(action==='draw'){const n=st.draw_penalty||1;for(let i=0;i<n;i++){if(!st.deck.length)break;hand.push(st.deck.pop())}st.draw_penalty=0;nextTurn();st.message='Karte gezogen';return {ok:true}}
  if(action==='play'){const i=Number(body.index),card=hand[i];if(!card)return fail('Karte wählen.');
   let ok=false;
   if(st.type==='maumau')ok=card.r==='B'||card.s===(st.wish||st.discard.s)||card.r===st.discard.r;
   else ok=card.c==='Wild'||card.c===(st.wish||st.discard.c)||card.n===st.discard.n;
   if(!ok)return fail('Karte passt nicht.',409);
   hand.splice(i,1);st.discard=card;st.wish=null;
   if(!hand.length)return winGame(me.id,'🏆 Keine Karten mehr – gewonnen!',25);
   let step=1;
   if(st.type==='maumau'){
    if(card.r==='B'){const wish=String(body.wish||'♥');st.wish=['♠','♥','♦','♣'].includes(wish)?wish:'♥'}
    if(card.r==='7')st.draw_penalty=2;
    if(card.r==='8'||card.r==='A')step=2;
   }else{
    if(card.c==='Wild')st.wish=['Rot','Blau','Grün','Gelb'].includes(body.wish)?body.wish:'Rot';
    if(card.n==='+2')st.draw_penalty=2;
    if(card.n==='+4')st.draw_penalty=4;
    if(card.n==='Aussetzen')step=2;
    if(card.n==='Richtung')st.direction*=-1;
    step*=st.direction;
   }
   nextTurn(step);st.message='Karte gelegt: '+(card.s?card.s+card.r:card.c+' '+card.n);return {ok:true}}
 }
 if(st.type==='domino'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const hand=st.hands[me.id];
  if(action==='draw'){if(st.deck.length)hand.push(st.deck.pop());else{st.passes++;if(st.passes>=st.players.length){const best=st.players.map(p=>[p.user_id,hand.length]).sort((a,b)=>a[1]-b[1])[0];return winGame(best[0],'🏆 Domino beendet',15)}}
   nextTurn();st.message='Stein gezogen / gepasst';return {ok:true}}
  if(action==='play'){const i=Number(body.index),tile=hand[i],side=body.side==='left'?'left':'right';if(!tile)return fail('Stein wählen.');
   const end=side==='left'?st.chain[0][0]:st.chain[st.chain.length-1][1];
   if(tile[0]!==end&&tile[1]!==end)return fail('Stein passt nicht an diese Seite.',409);
   const oriented=side==='left'?(tile[1]===end?tile:[tile[1],tile[0]]):(tile[0]===end?tile:[tile[1],tile[0]]);
   hand.splice(i,1);if(side==='left')st.chain.unshift(oriented);else st.chain.push(oriented);st.passes=0;
   if(!hand.length)return winGame(me.id,'🏆 Domino gewonnen!',25);
   nextTurn();st.message='Stein angelegt';return {ok:true}}
 }
 if(st.type==='sudoku'&&action==='move'){
  const cell=Number(body.cell),val=Number(body.value);
  if(!(cell>=0&&cell<81&&val>=1&&val<=9))return fail('Feld und Zahl 1–9 wählen.');
  if(st.puzzle[cell]||st.filled[cell])return fail('Feld ist schon gefüllt.',409);
  if(st.solution[cell]===val){st.filled[cell]=val;add(me.id,2);st.message='✅ Richtige Zahl';
   if(Object.keys(st.filled).length>=36){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Sudoku gelöst',15)}}
  else{st.mistakes[me.id]=(st.mistakes[me.id]||0)+1;st.message='❌ Zahl passt nicht'}
  return {ok:true};
 }
 if(st.type==='crossword'&&action==='submit'){
  const i=Number(body.index);if(!st.clues[i])return fail('Hinweis wählen.');
  if(st.solved[i])return fail('Schon gelöst.',409);
  if(liveNorm(body.text)!==liveNorm(st.clues[i].answer))return fail('Wort stimmt nicht.',409);
  st.solved[i]=me.id;add(me.id,10);st.message='✅ '+st.clues[i].answer+' gelöst';
  if(Object.keys(st.solved).length>=st.clues.length){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Kreuzwort beendet',10)}
  return {ok:true};
 }
 // Arcade Multiplayer
 if(st.type==='billiard'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Stoß.',409);
  const angle=Number(body.angle)||0,power=Math.max(10,Math.min(100,Number(body.power)||50));
  const rad=angle*Math.PI/180,dx=Math.cos(rad),dy=Math.sin(rad);
  let hit=null,best=999;
  st.balls.filter(b=>!b.pocket).forEach(b=>{const vx=b.x-st.cue.x,vy=b.y-st.cue.y;const along=vx*dx+vy*dy;const perp=Math.abs(vx*dy-vy*dx);if(along>0&&perp<5&&along<best){best=along;hit=b}});
  let pocket=false;
  if(hit&&power>=best){hit.x+=dx*power*0.7;hit.y+=dy*power*0.7;
   const pockets=[[0,0],[50,0],[100,0],[0,100],[50,100],[100,100]];
   if(pockets.some(([x,y])=>Math.hypot(hit.x-x,hit.y-y)<14)||hit.x<0||hit.x>100||hit.y<0||hit.y>100){hit.pocket=true;pocket=true;add(me.id,hit.n===8?15:10)}
   hit.x=Math.max(3,Math.min(97,hit.x));hit.y=Math.max(3,Math.min(97,hit.y));st.cue.x=Math.max(3,Math.min(97,hit.x-dx*5));st.cue.y=Math.max(3,Math.min(97,hit.y-dy*5))}
  else{st.cue.x=Math.max(3,Math.min(97,st.cue.x+dx*power*0.6));st.cue.y=Math.max(3,Math.min(97,st.cue.y+dy*power*0.6))}
  st.shots[me.id]=(st.shots[me.id]||0)+1;
  if(st.balls.every(b=>b.pocket)){const bestScore=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(bestScore[0]),'🏆 Billard beendet',10)}
  if(!pocket)nextTurn();st.message=pocket?'🎱 Versenkt! Nochmal stoßen':hit?'Kugel getroffen':'Daneben';return {ok:true,pocket};
 }
 if(st.type==='bowling'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Wurf.',409);
  if((st.throws[me.id]||0)>=5)return fail('5 Würfe sind vorbei.',409);
  const aim=Math.max(-10,Math.min(10,Number(body.angle)||0)),power=Math.max(10,Math.min(100,Number(body.power)||50));
  const accuracy=Math.max(0,10-Math.abs(aim)-Math.abs(power-75)/8);
  const knocked=Math.max(0,Math.min(10,Math.round(accuracy+liveRandom(3)-1)));
  st.pins=Array.from({length:10},(_,i)=>i>=knocked);st.throws[me.id]=(st.throws[me.id]||0)+1;add(me.id,knocked);
  st.message='🎳 '+knocked+' Pins umgeworfen';
  if(st.players.every(p=>(st.throws[p.user_id]||0)>=5)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Bowling beendet',10)}
  nextTurn();return {ok:true,knocked};
 }
 if(st.type==='darts'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Wurf.',409);
  if((st.throws[me.id]||0)>=5)return fail('5 Würfe vorbei.',409);
  const x=Math.max(-100,Math.min(100,(Number(body.x)||0)+liveRandom(61)-30)),y=Math.max(-100,Math.min(100,(Number(body.y)||0)+liveRandom(61)-30));// Snapshot 44 (KI6): Streuung, sonst waere Mitte immer 50 Punkte
  const dist=Math.hypot(x,y);const pts=dist<8?50:dist<20?25:dist<40?15:dist<65?10:dist<90?5:0;
  st.last={x,y,pts,name:me.display_name||me.username};st.throws[me.id]=(st.throws[me.id]||0)+1;add(me.id,pts);
  st.message='🎯 '+pts+' Punkte';
  if(st.players.every(p=>(st.throws[p.user_id]||0)>=5)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Darts beendet',10)}
  nextTurn();return {ok:true,points:pts};
 }
 if(st.type==='minigolf'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Schlag.',409);
  const angle=Number(body.angle)||0,power=Math.max(5,Math.min(100,Number(body.power)||50));
  st.ball.x+=Math.cos(angle*Math.PI/180)*power*0.7;st.ball.y+=Math.sin(angle*Math.PI/180)*power*0.7;
  st.ball.x=Math.max(2,Math.min(98,st.ball.x));st.ball.y=Math.max(2,Math.min(98,st.ball.y));
  st.strokes[me.id]=(st.strokes[me.id]||0)+1;
  if(Math.hypot(st.ball.x-st.hole.x,st.ball.y-st.hole.y)<6){add(me.id,20,true);st.winner_id=me.id;st.message='⛳ Eingelocht in '+st.strokes[me.id]+' Schlägen!';return {ok:true,status:'ended'}}
  st.message='⛳ Schlag '+st.strokes[me.id];nextTurn();return {ok:true};
 }
 if(st.type==='racing'){
  if(action==='steer'){st.lanes[me.id]=Math.max(0,Math.min(2,Number(body.lane)||0));return {ok:true}}
  if(action==='tap'){if(st.lanes[me.id]===st.obstacle_lane){st.message='💥 Hindernis getroffen – Spur wechseln!';st.obstacle_lane=liveRandom(3);return {ok:true,crash:true}}
   st.distance[me.id]=(st.distance[me.id]||0)+1+liveRandom(3);
   if(st.distance[me.id]>=st.finish)return winGame(me.id,'🏎️ Ziel erreicht!',20);
   if(liveRandom(4)===0)st.obstacle_lane=liveRandom(3);
   st.message='🏎️ Rennen läuft';return {ok:true,distance:st.distance[me.id]}}
 }
 if(st.type==='snake'&&action==='move'){
  const dir=String(body.direction||'');if(!['up','down','left','right'].includes(dir))return fail('Richtung wählen.');
  st.dirs[me.id]=dir;const snake=st.snakes[me.id];let head=snake[snake.length-1];let r=Math.floor(head/10),c=head%10;
  if(dir==='up')r=(r+9)%10;if(dir==='down')r=(r+1)%10;if(dir==='left')c=(c+9)%10;if(dir==='right')c=(c+1)%10;
  head=r*10+c;
  if(snake.includes(head)){st.snakes[me.id]=[head];st.message='🐍 In dich selbst gebissen – Neustart';return {ok:true}}
  snake.push(head);
  if(head===st.apple){add(me.id,5);st.apple=liveRandom(100);st.message='🍎 Apfel gefressen +5'}else snake.shift();
  return {ok:true};
 }
 if(st.type==='blocks'){
  const shapes=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[1,1],[2,1]]];
  const piece=st.pieces[me.id];
  if(action==='move'){piece.x=Math.max(0,Math.min(7,piece.x+(Number(body.dx)||0)));return {ok:true}}
  if(action==='rotate'){piece.shape=(piece.shape+1)%4;return {ok:true}}
  if(action==='drop'){const board=st.boards[me.id],cells=shapes[piece.shape];
   let baseY=15;cells.forEach(([dx,dy])=>{let y=15;while(y>=0&&board[y*10+piece.x+dx])y--;baseY=Math.min(baseY,y-dy)});
   if(baseY<0){st.message='🧱 Stapel voll – Brett geleert';st.boards[me.id]=Array(160).fill('');return {ok:true}}
   cells.forEach(([dx,dy])=>board[(baseY+dy)*10+piece.x+dx]='■');
   let lines=0;for(let r=15;r>=0;r--){if(board.slice(r*10,r*10+10).every(Boolean)){board.splice(r*10,10);board.unshift(...Array(10).fill(''));lines++;r++}}
   if(lines)add(me.id,lines*10);st.pieces[me.id]={x:4,shape:liveRandom(4)};
   st.message=lines?'🧱 '+lines+' Reihe(n) gelöscht!':'Block gesetzt';return {ok:true,lines}}
 }
 if(st.type==='flappy'){
  if(action==='tap'){const bird=st.birds[me.id];if(!bird.alive)return fail('Abgestürzt – Host startet neu.',409);bird.y=Math.max(0,bird.y-14);return {ok:true}}
  if(action==='tick'){st.obstacle.x-=8;let scored=false;
   if(st.obstacle.x<10){st.obstacle={x:90,gap:25+liveRandom(50)};scored=true}
   Object.entries(st.birds).forEach(([uid,bird])=>{if(!bird.alive)return;bird.y+=7;
    if(bird.y>100||bird.y<0)bird.alive=false;
    if(st.obstacle.x<25&&st.obstacle.x>5&&Math.abs(bird.y-st.obstacle.gap)>18)bird.alive=false;
    if(scored&&bird.alive){bird.score++;add(Number(uid),2)}});
   if(Object.values(st.birds).every(b=>!b.alive)){const best=Object.entries(st.birds).sort((a,b)=>b[1].score-a[1].score)[0];return winGame(Number(best[0]),'🔥 Flammen-Flug beendet',10)}
   st.message='🔥 Fliegen!';return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);Object.values(st.birds).forEach(b=>{b.y=50;b.alive=true});st.obstacle={x:90,gap:30+liveRandom(40)};return {ok:true}}
 }
 if(st.type==='labyrinth'&&action==='move'){
  const dir=String(body.direction||'');let pos=st.pos[me.id],r=Math.floor(pos/10),c=pos%10;
  if(dir==='up')r=Math.max(0,r-1);else if(dir==='down')r=Math.min(9,r+1);else if(dir==='left')c=Math.max(0,c-1);else if(dir==='right')c=Math.min(9,c+1);else return fail('Richtung wählen.');
  pos=r*10+c;st.pos[me.id]=pos;
  const pi=st.pellets.indexOf(pos);if(pi>=0){st.pellets.splice(pi,1);add(me.id,1)}
  st.ghosts=st.ghosts.map(g=>{let gr=Math.floor(g/10),gc=g%10;if(gr<r)gr++;else if(gr>r)gr--;else if(gc<c)gc++;else if(gc>c)gc--;return gr*10+gc});
  if(st.ghosts.includes(pos)){st.pos[me.id]=0;st.message='👾 Geist erwischt dich – zurück zum Start';return {ok:true}}
  if(!st.pellets.length){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Labyrinth leer gefressen',15)}
  st.message='👾 Punkte fressen, Geistern ausweichen';return {ok:true};
 }
 if(st.type==='penalty'){
  if(action==='choose'){if(st.revealed)return fail('Schon aufgelöst.',409);const corner=Number(body.choice);if(!(corner>=0&&corner<6))return fail('Ecke wählen.');
   st.choices[me.id]=corner;
   const shooter=st.players[st.shooter%st.players.length],keeper=st.players[(st.shooter+1)%st.players.length];
   if(st.choices[shooter.user_id]!==undefined&&st.choices[keeper.user_id]!==undefined){st.revealed=true;
    if(st.choices[shooter.user_id]!==st.choices[keeper.user_id]){add(shooter.user_id,10);st.message='⚽ TOR!'}else{add(keeper.user_id,10);st.message='🧤 Gehalten!'}}
   return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);st.round++;st.shooter++;st.choices={};st.revealed=false;st.message='Nächster Elfmeter';return {ok:true}}
 }
 if(st.type==='basketball'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Wurf.',409);
  if((st.throws[me.id]||0)>=5)return fail('5 Würfe vorbei.',409);
  const angle=Math.max(0,Math.min(90,Number(body.angle)||45)),power=Math.max(10,Math.min(100,Number(body.power)||60));
  const error=Math.abs(angle-52)+Math.abs(power-68)/2+liveRandom(12);
  const pts=error<8?3:error<18?2:error<30?1:0;
  st.last={pts,name:me.display_name||me.username};st.throws[me.id]=(st.throws[me.id]||0)+1;add(me.id,pts);
  st.message=pts?'🏀 Treffer +'+pts:'🏀 Daneben';
  if(st.players.every(p=>(st.throws[p.user_id]||0)>=5)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(Number(best[0]),'🏆 Basketball beendet',10)}
  nextTurn();return {ok:true,points:pts};
 }
 if(st.type==='fishing'){
  if(action==='cast'){if(st.casts[me.id])return fail('Schnur ist schon im Wasser.',409);
   st.casts[me.id]={bite_at:Date.now()+1500+liveRandom(4000),spot:Number(body.spot)||0};st.message='🎣 Ausgeworfen – warte auf den Biss';return {ok:true}}
  if(action==='reel'){const cast=st.casts[me.id];if(!cast)return fail('Erst auswerfen.',409);
   const diff=Date.now()-cast.bite_at;delete st.casts[me.id];
   if(diff<0){st.message='🎣 Zu früh eingeholt';return {ok:true,caught:false}}
   if(diff>2500){st.message='🎣 Fisch ist weg';return {ok:true,caught:false}}
   const weight=1+liveRandom(20);st.catches[me.id]=(st.catches[me.id]||0)+1;add(me.id,weight);
   st.message='🐟 Fisch gefangen: '+weight+' kg (+'+weight+' Punkte)';return {ok:true,caught:true,weight}}
 }
 return fail('Spiel-Aktion nicht gefunden.',404);
}

async function ensureStudioTables(env){
 await env.DB.batch([
  env.DB.prepare('CREATE TABLE IF NOT EXISTS video_view_events (id INTEGER PRIMARY KEY AUTOINCREMENT,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,viewer_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)'),
  env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_video_view_events_video_created ON video_view_events(video_id,created_at)'),
  env.DB.prepare('CREATE TABLE IF NOT EXISTS follow_events (id INTEGER PRIMARY KEY AUTOINCREMENT,follower_id INTEGER NOT NULL,following_id INTEGER NOT NULL,delta INTEGER NOT NULL CHECK(delta IN (-1,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)'),
  env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_follow_events_following_created ON follow_events(following_id,created_at)'),
  env.DB.prepare('CREATE TRIGGER IF NOT EXISTS trg_follow_event_insert AFTER INSERT ON follows BEGIN INSERT INTO follow_events (follower_id,following_id,delta) VALUES (NEW.follower_id,NEW.following_id,1); END'),
  env.DB.prepare('CREATE TRIGGER IF NOT EXISTS trg_follow_event_delete AFTER DELETE ON follows BEGIN INSERT INTO follow_events (follower_id,following_id,delta) VALUES (OLD.follower_id,OLD.following_id,-1); END'),
  env.DB.prepare('CREATE TABLE IF NOT EXISTS studio_interests (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN (\'creator_shop\',\'marketplace\',\'start_week\',\'friendly_community\')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,kind))')
 ]);
}
async function studioPeriod(env,me,fromDays,toDays){
 const from=`datetime('now','-${fromDays} days')`,to=toDays?`datetime('now','-${toDays} days')`:`datetime('now','+1 day')`;
 const row=await env.DB.prepare(`SELECT
  (SELECT COUNT(*) FROM video_view_events e JOIN videos v ON v.id=e.video_id WHERE v.user_id=? AND e.created_at>=${from} AND e.created_at<${to}) AS views,
  (SELECT COALESCE(SUM(delta),0) FROM follow_events WHERE following_id=? AND created_at>=${from} AND created_at<${to}) AS net_followers,
  (SELECT COALESCE(SUM(diamonds),0) FROM live_gift_events WHERE host_id=? AND applied=1 AND created_at>=${from} AND created_at<${to}) AS reward_diamonds,
  (SELECT COUNT(*) FROM live_rooms WHERE host_id=? AND created_at>=${from} AND created_at<${to}) AS live_rooms,
  (SELECT COALESCE(SUM(likes_count),0) FROM live_rooms WHERE host_id=? AND created_at>=${from} AND created_at<${to}) AS live_likes,
  (SELECT COALESCE(SUM(coins),0) FROM live_gift_events WHERE host_id=? AND applied=1 AND created_at>=${from} AND created_at<${to}) AS live_gift_coins`).bind(me,me,me,me,me,me).first().catch(()=>null);
 const r=row||{};return {views:Number(r.views||0),net_followers:Number(r.net_followers||0),rewards_eur:Math.round(Number(r.reward_diamonds||0)*0.01*100)/100,live_rooms:Number(r.live_rooms||0),live_likes:Number(r.live_likes||0),live_gift_coins:Number(r.live_gift_coins||0)};
}


// --- Suche-Bau: Feed/Profile/Sicherheit/Abos/Live-Wuensche (lokal) ---
// Alle Tabellen idempotent; Migration: migration-search-build.sql.
// Keine Fake-Daten: Zaehler/Listen kommen nur aus echten Zeilen.
let searchBuildTablesReady=false;
async function ensureSearchBuildTables(env){
 if(searchBuildTablesReady)return;
 const creates=[
  `CREATE TABLE IF NOT EXISTS video_saves (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id))`,
  `CREATE TABLE IF NOT EXISTS video_reposts (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id))`,
  `CREATE TABLE IF NOT EXISTS video_shares (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  'CREATE INDEX IF NOT EXISTS idx_video_shares_video ON video_shares(video_id)',
  `CREATE TABLE IF NOT EXISTS feed_feedback (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,creator_id INTEGER NOT NULL,video_id INTEGER NOT NULL DEFAULT 0,kind TEXT NOT NULL CHECK(kind IN ('not_interested','hide_creator')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,kind,creator_id,video_id))`,
  `CREATE TABLE IF NOT EXISTS live_wishes (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,host_id INTEGER NOT NULL,label TEXT NOT NULL,gift_name TEXT NOT NULL,points INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','fulfilled','closed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,fulfilled_at TEXT)`,
  'CREATE INDEX IF NOT EXISTS idx_live_wishes_room ON live_wishes(room_id,status,id)',
  `CREATE TABLE IF NOT EXISTS live_play_queue (room_id TEXT NOT NULL,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','invited','declined','left')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  'CREATE INDEX IF NOT EXISTS idx_live_play_queue_room ON live_play_queue(room_id,status,created_at)'
 ];
 for(const sql of creates)await env.DB.prepare(sql).run();
 const cols=[
  ['videos','pinned_at','TEXT'],
  ['users','deactivated_at','TEXT'],
  ['profiles','activity_read_at','TEXT'],
  ['sessions','user_agent','TEXT'],
  ['sessions','last_seen_at','TEXT'],
  ['live_memberships','cancelled_at','TEXT']
 ];
 for(const [table,col,type] of cols){
  try{
   const info=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
   if((info.results||[]).length&&!(info.results||[]).some(r=>r.name===col))
    await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${col} ${type}`).run();
  }catch(e){/* Tabelle entsteht spaeter ueber ihr ensure*; dann erneut */}
 }
 searchBuildTablesReady=true;
}
function deviceLabelFromUa(ua){
 const s=String(ua||'');
 const os=/Android/i.test(s)?'Android':/iPhone|iPad|iOS/i.test(s)?'iPhone/iPad':/Windows/i.test(s)?'Windows':/Macintosh|Mac OS/i.test(s)?'Mac':/Linux/i.test(s)?'Linux':'Gerät';
 const browser=/Edg\//i.test(s)?'Edge':/Firefox\//i.test(s)?'Firefox':/Chrome\//i.test(s)?'Chrome':/Safari\//i.test(s)?'Safari':'Browser';
 return os+' · '+browser;
}
async function videoCardRows(env,meId,whereSql,binds,orderSql){
 await ensureVisibilityColumns(env);await ensureSearchBuildTables(env);
 const rows=await env.DB.prepare(`SELECT v.id,v.title,v.description,v.video_url,v.thumbnail_url,v.views,v.created_at,v.visibility,v.pinned_at,u.id AS user_id,u.username,u.display_name,CASE WHEN u.id=? OR COALESCE(p.show_city,0)=1 THEN u.city ELSE NULL END AS city,(SELECT COUNT(*) FROM video_likes vl JOIN users lu ON lu.id=vl.user_id WHERE vl.video_id=v.id AND ${eligibleTarget('lu')}) AS likes_count,(SELECT COUNT(*) FROM comments c JOIN users cu ON cu.id=c.user_id WHERE c.video_id=v.id AND ${eligibleTarget('cu')}) AS comments_count,(SELECT COUNT(*) FROM video_shares vs WHERE vs.video_id=v.id) AS shares_count,(SELECT COUNT(*) FROM video_saves vv WHERE vv.video_id=v.id) AS saves_count,EXISTS(SELECT 1 FROM video_likes mine WHERE mine.video_id=v.id AND mine.user_id=?) AS liked_by_me,EXISTS(SELECT 1 FROM follows f WHERE f.follower_id=? AND f.following_id=v.user_id) AS following_by_me,EXISTS(SELECT 1 FROM video_saves ms WHERE ms.video_id=v.id AND ms.user_id=?) AS saved_by_me,EXISTS(SELECT 1 FROM video_reposts mr WHERE mr.video_id=v.id AND mr.user_id=?) AS reposted_by_me FROM videos v JOIN users u ON u.id=v.user_id LEFT JOIN profiles p ON p.user_id=u.id WHERE ${whereSql} ORDER BY ${orderSql} LIMIT 100`)
  .bind(meId,meId,meId,meId,meId,...binds).all();
 const effects=await activeEffectsFor(env,(rows.results||[]).map(v=>v.user_id));
 return (rows.results||[]).map(v=>({id:v.id,title:v.title,description:v.description,video_url:v.video_url,thumbnail_url:v.thumbnail_url,views:v.views,created_at:v.created_at,visibility:v.visibility,pinned:!!v.pinned_at,pinned_at:v.pinned_at||null,user_id:v.user_id,username:v.username,display_name:v.display_name,city:v.city||null,likes_count:v.likes_count,comments_count:v.comments_count,shares_count:v.shares_count,saves_count:v.saves_count,liked_by_me:!!v.liked_by_me,following_by_me:!!v.following_by_me,saved_by_me:!!v.saved_by_me,reposted_by_me:!!v.reposted_by_me,...effectView(effects.get(v.user_id))}));
}
async function profileVideosFor(env,meId,ownerId,tab,isSelf){
 const visible=`${visibleVideoWhere()} AND COALESCE(v.moderation_status,'visible')='visible'`;
 const visBinds=[meId,meId,meId,meId,meId,meId,meId];
 if(tab==='videos'){
  if(isSelf)return videoCardRows(env,meId,`v.user_id=? AND COALESCE(v.moderation_status,'visible')='visible' AND COALESCE(v.visibility,'public')<>'private'`,[ownerId],`CASE WHEN v.pinned_at IS NULL THEN 1 ELSE 0 END,v.pinned_at DESC,v.created_at DESC`);
  return videoCardRows(env,meId,`${visible} AND v.user_id=?`,[...visBinds,ownerId],`CASE WHEN v.pinned_at IS NULL THEN 1 ELSE 0 END,v.pinned_at DESC,v.created_at DESC`);
 }
 if(tab==='private'){
  if(!isSelf)return [];
  return videoCardRows(env,meId,`v.user_id=? AND v.visibility='private'`,[ownerId],`v.created_at DESC`);
 }
 if(tab==='liked'){
  if(!isSelf)return null;
  return videoCardRows(env,meId,`${visible} AND EXISTS(SELECT 1 FROM video_likes lk WHERE lk.video_id=v.id AND lk.user_id=?)`,[...visBinds,ownerId],`v.created_at DESC`);
 }
 if(tab==='saved'){
  if(!isSelf)return null;
  return videoCardRows(env,meId,`${visible} AND EXISTS(SELECT 1 FROM video_saves sv WHERE sv.video_id=v.id AND sv.user_id=?)`,[...visBinds,ownerId],`v.created_at DESC`);
 }
 if(tab==='reposts'){
  return videoCardRows(env,meId,`${visible} AND EXISTS(SELECT 1 FROM video_reposts rp WHERE rp.video_id=v.id AND rp.user_id=?)`,[...visBinds,ownerId],`v.created_at DESC`);
 }
 return null;
}
async function handleSearchBuild(request,env,url,path){
 const isNew=path==='me/password'||path==='me/sessions'||path==='me/sessions/revoke'||path==='me/blocks'||path==='me/blocks/unblock'||path==='me/export'||path==='me/deactivate'||path==='me/delete'||path==='me/subscriptions'||path==='me/subscriptions/cancel'||path==='me/activity/read'||path==='me/profile-videos'||path==='me/videos/pin'||path==='videos/save'||path==='videos/repost'||path==='videos/share'||path==='feed/feedback'||path==='wallet/transactions'||path.startsWith('users/');
 if(!isNew)return null;
 const auth=await requireAdult(request,env);if(auth.error)return auth.error;
 const me=auth.user;
 await ensureSearchBuildTables(env);await ensureVisibilityColumns(env);
 const body=request.method==='POST'||request.method==='DELETE'||request.method==='PATCH'?await safeBody(request):{};
 if(request.method==='POST'&&path==='me/password'){
  if(!await rateLimit(env,me.id,'password_change',5,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten und erneut versuchen.'},429);
  const current=typeof body.current_password==='string'?body.current_password:'';
  const next=typeof body.new_password==='string'?body.new_password:'';
  if(next.length<8)return json({ok:false,error:'Das neue Passwort muss mindestens 8 Zeichen haben.'},400);
  if(next===current)return json({ok:false,error:'Das neue Passwort muss anders sein als das aktuelle.'},400);
  const row=await env.DB.prepare('SELECT password_hash,email,display_name FROM users WHERE id=?').bind(me.id).first();
  if(!row||!row.password_hash)return json({ok:false,error:'Für dieses Konto ist kein Passwort gesetzt. Melde dich über dein verknüpftes Netzwerk an.'},400);
  if(!await checkPassword(current,row.password_hash))
   return json({ok:false,code:'current_password_wrong',error:'Das aktuelle Passwort stimmt nicht.'},403);
  await env.DB.prepare('UPDATE users SET password_hash=? WHERE id=?').bind(await hashPassword(next),me.id).run();
  const token=sessionToken(request);
  let revoked=0;
  if(token){
   const r=await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(me.id,await sha256(token)).run();
   revoked=r.meta?.changes||0;
  }
  if(row.email)await sendEmail(env,row.email,row.display_name,'Flivanto: Passwort geändert',`<h1>Passwort geändert, ${escapeHtml(row.display_name)}!</h1><p>Dein Flivanto-Passwort wurde gerade geändert. Alle anderen Geräte wurden abgemeldet.</p><p>Warst du das nicht? Ändere dein Passwort sofort erneut und melde dich beim Support.</p>`);
  return json({ok:true,message:'Passwort geändert. Alle anderen Geräte wurden abgemeldet.',other_sessions_revoked:revoked});
 }
 if(request.method==='GET'&&path==='me/sessions'){
  await ensureSessionsTable(env);
  const token=sessionToken(request);const currentHash=token?await sha256(token):'';
  const rows=await env.DB.prepare(`SELECT id,created_at,expires_at,last_seen_at,user_agent,(token_hash=?) AS is_current FROM sessions WHERE user_id=? AND replace(expires_at,'T',' ')>datetime('now') ORDER BY is_current DESC,created_at DESC`).bind(currentHash,me.id).all();
  return json({ok:true,sessions:(rows.results||[]).map(s=>({id:s.id,device:deviceLabelFromUa(s.user_agent),created_at:s.created_at,last_seen_at:s.last_seen_at||s.created_at,expires_at:s.expires_at,is_current:!!s.is_current}))});
 }
 if(request.method==='POST'&&path==='me/sessions/revoke'){
  await ensureSessionsTable(env);
  const token=sessionToken(request);const currentHash=token?await sha256(token):'';
  if(body.all_other===true){
   const r=await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(me.id,currentHash).run();
   return json({ok:true,revoked:r.meta?.changes||0,message:'Alle anderen Geräte wurden abgemeldet.'});
  }
  const id=Number(body.session_id);
  if(!Number.isSafeInteger(id)||id<1)return json({ok:false,error:'Sitzung fehlt.'},400);
  const row=await env.DB.prepare('SELECT token_hash FROM sessions WHERE id=? AND user_id=?').bind(id,me.id).first();
  if(!row)return json({ok:false,error:'Sitzung nicht gefunden.'},404);
  await env.DB.prepare('DELETE FROM sessions WHERE id=? AND user_id=?').bind(id,me.id).run();
  const wasCurrent=row.token_hash===currentHash;
  return json({ok:true,revoked:1,was_current:wasCurrent,message:wasCurrent?'Dieses Gerät wurde abgemeldet.':'Gerät wurde abgemeldet.'},200,wasCurrent?{'set-cookie':sessionClearCookie(url)}:{});
 }
 if(request.method==='GET'&&path==='me/blocks'){
  await ensureDatingTables(env);
  const rows=await env.DB.prepare(`SELECT b.blocked_id AS user_id,u.username,u.display_name,b.created_at FROM blocks b JOIN users u ON u.id=b.blocked_id WHERE b.blocker_id=? ORDER BY b.created_at DESC LIMIT 201`).bind(me.id).all();
  const blocks=rows.results||[];
  return json({ok:true,blocks:blocks.slice(0,200),truncated:blocks.length>200});
 }
 if(request.method==='POST'&&path==='me/blocks/unblock'){
  const targetId=Number(body.target_user_id);
  if(!Number.isSafeInteger(targetId)||targetId<1)return json({ok:false,error:'Ungültiger Nutzer'},400);
  const r=await env.DB.prepare('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?').bind(me.id,targetId).run();
  // Snapshot 47: kein Fake-Erfolg, wenn gar keine Blockierung bestand.
  if(!r.meta?.changes)return json({ok:false,code:'not_blocked',error:'Diese Person war nicht (mehr) blockiert.'},404);
  return json({ok:true,unblocked:true,message:'Entblockt. Folgen und Matches werden nicht automatisch wiederhergestellt.'});
 }
 if(request.method==='GET'&&path==='me/export'){
  await ensureDatingTables(env);await ensureShopTables(env);await ensureBubbleDesignColumns(env);
  const safe=async p=>{try{const r=await p;return r.results||[]}catch(e){return[]}};
  const one=async p=>{try{return await p}catch(e){return null}};
  // Snapshot 47: Export-Kappungen ehrlich ausweisen (LIMIT+1-Probe).
  const kommentareAlle=await safe(env.DB.prepare('SELECT id,video_id,body,created_at FROM comments WHERE user_id=? ORDER BY created_at DESC LIMIT 1001').bind(me.id).all());
  const nachrichtenAlle=await safe(env.DB.prepare('SELECT id,match_id,sender_id,receiver_id,body,read_at,created_at,bubble_design FROM messages WHERE sender_id=? OR receiver_id=? ORDER BY created_at LIMIT 2001').bind(me.id,me.id).all());
  const walletTx=await loadWalletTransactions(env,me.id);
  const gekuerzt=[];
  if(kommentareAlle.length>1000)gekuerzt.push('kommentare (nur neueste 1000)');
  if(nachrichtenAlle.length>2000)gekuerzt.push('nachrichten (nur aelteste 2000)');
  if(walletTx.truncated)gekuerzt.push('transaktionen (nur neueste 200)');
  const data={
   vollstaendigkeit:gekuerzt.length?('Gekuerzt: '+gekuerzt.join(', ')):'Vollstaendig, nichts gekuerzt.',
   gekuerzt,
   exportiert_am:new Date().toISOString(),app:'Flivanto',
   konto:await one(env.DB.prepare('SELECT id,username,display_name,email,city,bio,birthdate,email_verified_at,created_at,deactivated_at,bubble_design,bubble_design_valid_from FROM users WHERE id=?').bind(me.id).first()),
   profil:await one(env.DB.prepare('SELECT interests,gender,account_visibility,show_city,show_distance,dating_visible,dating_profile_created_at,dating_bio,last_active_at FROM profiles WHERE user_id=?').bind(me.id).first()),
   dating_einstellungen:await one(env.DB.prepare('SELECT * FROM dating_preferences WHERE user_id=?').bind(me.id).first()),
   eigene_videos:await safe(env.DB.prepare('SELECT id,title,description,video_url,thumbnail_url,views,visibility,created_at,pinned_at FROM videos WHERE user_id=? ORDER BY created_at DESC').bind(me.id).all()),
   kommentare:kommentareAlle.slice(0,1000),
   gelikte_videos:await safe(env.DB.prepare('SELECT video_id,created_at FROM video_likes WHERE user_id=?').bind(me.id).all()),
   gemerkte_videos:await safe(env.DB.prepare('SELECT video_id,created_at FROM video_saves WHERE user_id=?').bind(me.id).all()),
   empfohlene_videos:await safe(env.DB.prepare('SELECT video_id,created_at FROM video_reposts WHERE user_id=?').bind(me.id).all()),
   folge_ich:await safe(env.DB.prepare('SELECT following_id AS user_id,created_at FROM follows WHERE follower_id=?').bind(me.id).all()),
   follower:await safe(env.DB.prepare('SELECT follower_id AS user_id,created_at FROM follows WHERE following_id=?').bind(me.id).all()),
   blockiert:await safe(env.DB.prepare('SELECT blocked_id AS user_id,created_at FROM blocks WHERE blocker_id=?').bind(me.id).all()),
   meine_meldungen:await safe(env.DB.prepare('SELECT id,reported_id,context,reason,details,status,created_at FROM reports WHERE reporter_id=?').bind(me.id).all()),
   matches:await safe(env.DB.prepare('SELECT id,user_a_id,user_b_id,created_at,unmatched_at FROM matches WHERE user_a_id=? OR user_b_id=?').bind(me.id,me.id).all()),
   nachrichten:nachrichtenAlle.slice(0,2000),
   wallet:await loadWallet(env,me.id,me),
   transaktionen:walletTx.transactions,
   inventar:await loadInventory(env,me.id),
   sitzungen:await safe(env.DB.prepare('SELECT id,created_at,expires_at,last_seen_at FROM sessions WHERE user_id=?').bind(me.id).all())
  };
  return new Response(JSON.stringify(data,null,2),{status:200,headers:{'content-type':'application/json; charset=utf-8','content-disposition':'attachment; filename="flivanto-meine-daten.json"','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'}});
 }
 if(request.method==='POST'&&(path==='me/deactivate'||path==='me/delete')){
  const isDelete=path==='me/delete';
  if(isMainAdmin(me))return json({ok:false,error:'Das Haupt-Admin-Konto kann hier nicht deaktiviert oder gelöscht werden, damit das geschützte Guthaben erhalten bleibt.'},403);
  if(!await rateLimit(env,me.id,isDelete?'account_delete':'account_deactivate',5,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten und erneut versuchen.'},429);
  const row=await env.DB.prepare('SELECT password_hash FROM users WHERE id=?').bind(me.id).first();
  if(!row||!row.password_hash||!await checkPassword(String(body.password||''),row.password_hash))
   return json({ok:false,code:'password_wrong',error:'Das Passwort stimmt nicht.'},403);
  if(isDelete&&String(body.confirm||'').trim().toUpperCase()!=='LÖSCHEN')
   return json({ok:false,error:'Bitte zur Bestätigung LÖSCHEN eingeben.'},400);
  if(!isDelete&&body.confirm!==true)
   return json({ok:false,error:'Bitte die Deaktivierung bestätigen.'},400);
  if(!isDelete){
   await ensureDatingTables(env);
   await env.DB.batch([
    env.DB.prepare('UPDATE users SET deactivated_at=CURRENT_TIMESTAMP WHERE id=?').bind(me.id),
    env.DB.prepare('UPDATE profiles SET dating_visible=0 WHERE user_id=?').bind(me.id),
    dissolveMatchesStmt(env,me.id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(me.id)
   ]);
   return json({ok:true,deactivated:true,message:'Konto deaktiviert. Dein Profil ist versteckt. Durch erneute Anmeldung wird es wieder aktiviert.'},200,{'set-cookie':sessionClearCookie(url)});
  }
  const cleanup=[
   'DELETE FROM live_play_queue WHERE user_id=?',
   'DELETE FROM live_wishes WHERE host_id=?',
   'DELETE FROM live_messages WHERE user_id=?',
   'DELETE FROM live_gift_events WHERE sender_id=? OR host_id=?',
   'DELETE FROM live_gift_effects WHERE sender_id=? OR host_id=?',
   'DELETE FROM live_memberships WHERE user_id=? OR host_id=?',
   'DELETE FROM live_moderators WHERE user_id=?',
   'DELETE FROM live_mutes WHERE user_id=?',
   'DELETE FROM live_guest_requests WHERE user_id=?',
   'DELETE FROM live_questions WHERE user_id=?',
   'DELETE FROM live_poll_votes WHERE user_id=?',
   'DELETE FROM live_team_members WHERE user_id=?',
   'DELETE FROM live_game_scores WHERE user_id=?',
   'DELETE FROM live_battle_scores WHERE user_id=?',
   'DELETE FROM live_treasure_claims WHERE user_id=?',
   'DELETE FROM live_reports WHERE reporter_id=? OR reported_user_id=?',
   'DELETE FROM live_events WHERE host_id=?',
   'DELETE FROM live_event_reminders WHERE user_id=?',
   'DELETE FROM video_saves WHERE user_id=?',
   'DELETE FROM video_reposts WHERE user_id=?',
   'DELETE FROM video_shares WHERE user_id=?',
   'DELETE FROM feed_feedback WHERE user_id=? OR creator_id=?'
  ];
  for(const sql of cleanup){
   try{
    const n=(sql.match(/\?/g)||[]).length;
    await env.DB.prepare(sql).bind(...Array(n).fill(me.id)).run();
   }catch(e){}
  }
  await env.DB.prepare('DELETE FROM users WHERE id=?').bind(me.id).run();
  return json({ok:true,deleted:true,message:'Dein Konto und deine Daten wurden gelöscht.'},200,{'set-cookie':sessionClearCookie(url)});
 }
 if(request.method==='GET'&&path==='me/subscriptions'){
  await ensureShopTables(env);try{await ensureLiveTables(env)}catch(e){}
  await ensureSearchBuildTables(env);
  const premium=await env.DB.prepare(`SELECT item_id,expires_at,updated_at,(expires_at IS NULL OR expires_at>datetime('now')) AS active FROM user_entitlements WHERE user_id=? AND category='premium' AND quantity>0 ORDER BY expires_at DESC`).bind(me.id).all().catch(()=>({results:[]}));
  const memberships=await env.DB.prepare(`SELECT m.host_id,m.kind,m.expires_at,m.cancelled_at,m.created_at,u.username,u.display_name FROM live_memberships m JOIN users u ON u.id=m.host_id WHERE m.user_id=? ORDER BY m.created_at DESC`).bind(me.id).all().catch(()=>({results:[]}));
  return json({ok:true,
   premium:(premium.results||[]).map(x=>({item_id:x.item_id,expires_at:x.expires_at,active:!!x.active,auto_renew:false})),
   memberships:(memberships.results||[]).map(x=>({host_id:x.host_id,host_username:x.username,host_display_name:x.display_name,kind:x.kind,expires_at:x.expires_at,cancelled_at:x.cancelled_at||null,active:!x.expires_at||Date.parse(String(x.expires_at).replace(' ','T')+'Z')>Date.now(),auto_renew:false}))});
 }
 if(request.method==='POST'&&path==='me/subscriptions/cancel'){
  const kind=String(body.kind||'');
  if(kind==='premium'){
   const r=await env.DB.prepare(`UPDATE user_entitlements SET updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND category='premium' AND quantity>0 AND (expires_at IS NULL OR expires_at>datetime('now'))`).bind(me.id).run();
   if(!r.meta?.changes)return json({ok:false,error:'Kein aktives Premium gefunden.'},404);
   return json({ok:true,message:'Premium verlängert sich nicht automatisch. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'});
  }
  if(kind==='fanclub'||kind==='subscription'){
   const hostId=Number(body.host_id);
   if(!Number.isSafeInteger(hostId)||hostId<1)return json({ok:false,error:'Host fehlt.'},400);
   if(kind==='fanclub'){
    const r=await env.DB.prepare('DELETE FROM live_memberships WHERE host_id=? AND user_id=? AND kind=?').bind(hostId,me.id,kind).run();
    if(!r.meta?.changes)return json({ok:false,error:'Keine Fanclub-Mitgliedschaft gefunden.'},404);
    return json({ok:true,message:'Fanclub-Mitgliedschaft beendet.'});
   }
   const r=await env.DB.prepare(`UPDATE live_memberships SET cancelled_at=COALESCE(cancelled_at,CURRENT_TIMESTAMP) WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')`).bind(hostId,me.id).run();
   if(!r.meta?.changes)return json({ok:false,error:'Kein aktives Abo bei diesem Host gefunden.'},404);
   return json({ok:true,message:'Abo gekündigt. Es verlängert sich nicht; deine bezahlte Zeit läuft bis zum Ablaufdatum weiter. Kein Geld wird zurückgebucht.'});
  }
  return json({ok:false,error:'Unbekanntes Abo.'},400);
 }
 if(request.method==='POST'&&path==='me/activity/read'){
  await env.DB.prepare(`INSERT INTO profiles (user_id,activity_read_at) VALUES (?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET activity_read_at=CURRENT_TIMESTAMP`).bind(me.id).run();
  return json({ok:true,unread:0});
 }
 if(request.method==='GET'&&path==='me/profile-videos'){
  const tab=String(url.searchParams.get('tab')||'videos');
  if(!['videos','reposts','liked','saved','private'].includes(tab))return json({ok:false,error:'Unbekannter Profil-Bereich.'},400);
  const videos=await profileVideosFor(env,me.id,me.id,tab,true);
  return json({ok:true,tab,videos:videos||[]});
 }
 if(request.method==='POST'&&path==='me/videos/pin'){
  const videoId=Number(body.video_id),pin=body.pinned!==false;
  if(!Number.isSafeInteger(videoId)||videoId<1)return json({ok:false,error:'Video fehlt.'},400);
  const own=await env.DB.prepare('SELECT id,pinned_at FROM videos WHERE id=? AND user_id=?').bind(videoId,me.id).first();
  if(!own)return json({ok:false,error:'Video nicht gefunden.'},404);
  if(pin&&!own.pinned_at){
   const c=await env.DB.prepare('SELECT COUNT(*) AS c FROM videos WHERE user_id=? AND pinned_at IS NOT NULL').bind(me.id).first();
   if(Number(c?.c||0)>=3)return json({ok:false,code:'pin_limit',error:'Du kannst höchstens 3 Videos anpinnen. Löse zuerst eine Anpinnung.'},409);
  }
  await env.DB.prepare(`UPDATE videos SET pinned_at=${pin?'CURRENT_TIMESTAMP':'NULL'} WHERE id=? AND user_id=?`).bind(videoId,me.id).run();
  return json({ok:true,video_id:videoId,pinned:pin,message:pin?'Video angepinnt. Es steht oben in deinem Profil.':'Anpinnung gelöst.'});
 }
 if(request.method==='POST'&&(path==='videos/save'||path==='videos/repost'||path==='videos/share'||path==='feed/feedback')){
  const videoId=Number(body.video_id);
  if(!Number.isSafeInteger(videoId)||videoId<1)return json({ok:false,error:'Video fehlt.'},400);
  if(!await rateLimit(env,me.id,'video_action',120,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
  const visible=await visibleRealVideo(env,me.id,videoId);
  if(path==='feed/feedback'&&body.action==='undo'){
   await env.DB.prepare('DELETE FROM feed_feedback WHERE user_id=? AND video_id=?').bind(me.id,videoId).run();
   if(Number.isSafeInteger(Number(body.creator_id)))
    await env.DB.prepare('DELETE FROM feed_feedback WHERE user_id=? AND creator_id=? AND kind=?').bind(me.id,Number(body.creator_id),'hide_creator').run();
   return json({ok:true,undone:true,message:'Rückgängig gemacht.'});
  }
  if(!visible)return json({ok:false,error:'Video nicht gefunden'},404);
  if(path==='videos/save'){
   const on=body.action!=='unsave';
   if(on)await env.DB.prepare('INSERT OR IGNORE INTO video_saves (user_id,video_id) VALUES (?,?)').bind(me.id,videoId).run();
   else await env.DB.prepare('DELETE FROM video_saves WHERE user_id=? AND video_id=?').bind(me.id,videoId).run();
   const c=await env.DB.prepare('SELECT COUNT(*) AS c FROM video_saves WHERE video_id=?').bind(videoId).first();
   return json({ok:true,saved:on,saves_count:Number(c?.c||0)});
  }
  if(path==='videos/repost'){
   const on=body.action!=='unrepost';
   if(on)await env.DB.prepare('INSERT OR IGNORE INTO video_reposts (user_id,video_id) VALUES (?,?)').bind(me.id,videoId).run();
   else await env.DB.prepare('DELETE FROM video_reposts WHERE user_id=? AND video_id=?').bind(me.id,videoId).run();
   return json({ok:true,reposted:on,message:on?'Video empfohlen. Es steht in deinem Profil unter Empfohlen.':'Empfehlung entfernt.'});
  }
  if(path==='videos/share'){
   await env.DB.prepare('INSERT INTO video_shares (user_id,video_id) VALUES (?,?)').bind(me.id,videoId).run();
   const c=await env.DB.prepare('SELECT COUNT(*) AS c FROM video_shares WHERE video_id=?').bind(videoId).first();
   return json({ok:true,shares_count:Number(c?.c||0),link:'/#video/'+videoId});
  }
  const kind=body.kind==='hide_creator'?'hide_creator':'not_interested';
  await env.DB.prepare('INSERT OR REPLACE INTO feed_feedback (user_id,creator_id,video_id,kind,created_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP)')
   .bind(me.id,visible.user_id,kind==='hide_creator'?0:videoId,kind).run();
  return json({ok:true,kind,creator_id:visible.user_id,message:kind==='hide_creator'?'Videos dieser Person werden in „Für dich“ ausgeblendet.':'Verstanden. Du siehst in „Für dich“ weniger davon.'});
 }
 if(request.method==='GET'&&path==='wallet/transactions'){
  const filter=String(url.searchParams.get('filter')||'all');
  const data=await loadWalletTransactions(env,me.id);
  let txs=data.transactions;
  if(filter!=='all')txs=txs.filter(t=>t.kind_group===filter||t.kind===filter);
  if(url.searchParams.get('format')==='csv'){
   const esc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
   const lines=[['Beleg','Datum','Art','Titel','Details','Coins','Diamanten'].join(';')];
   for(const t of txs)lines.push([t.id||'',t.created_at||'',t.kind_group||t.kind||'',t.title||'',t.detail||'',t.coins_delta||0,t.diamonds_delta||0].map(esc).join(';'));
   return new Response('\ufeff'+lines.join('\n'),{status:200,headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="flivanto-transaktionen.csv"','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'}});
  }
  return json({ok:true,filter,transactions:txs,rewards:data.rewards});
 }
 if(request.method==='GET'&&path.startsWith('users/')){
  const rest=path.slice('users/'.length);
  const parts=rest.split('/');
  const username=normalizeUsername(decodeURIComponent(parts[0]||''));
  if(!username)return json({ok:false,error:'Profil nicht gefunden.'},404);
  const target=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.avatar_url,u.city,COALESCE(p.account_visibility,'public') AS account_visibility,COALESCE(p.show_city,0) AS show_city,p.interests FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE lower(u.username)=? AND ${eligibleTarget('u')} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}`)
   .bind(username,me.id,me.id).first();
  if(!target)return json({ok:false,error:'Profil nicht gefunden.'},404);
  const isSelf=target.id===me.id;
  const following=!!await env.DB.prepare('SELECT 1 AS x FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,target.id).first();
  const requested=!!await env.DB.prepare("SELECT 1 AS x FROM follow_requests WHERE requester_id=? AND target_id=? AND status='pending'").bind(me.id,target.id).first();
  const canSee=isSelf||target.account_visibility==='public'||following;
  if(parts[1]==='videos'){
   const tab=String(url.searchParams.get('tab')||'videos');
   if(!['videos','reposts'].includes(tab))return json({ok:false,error:'Unbekannter Profil-Bereich.'},400);
   if(!canSee)return json({ok:true,tab,videos:[],restricted:true});
   const videos=await profileVideosFor(env,me.id,target.id,tab,isSelf);
   return json({ok:true,tab,videos:videos||[]});
  }
  if(parts.length!==1)return json({ok:false,error:'Profil nicht gefunden.'},404);
  const counts=canSee?await env.DB.prepare(`SELECT (SELECT COUNT(*) FROM follows f JOIN users fu ON fu.id=f.following_id WHERE f.follower_id=? AND ${eligibleTarget('fu')}) AS following,(SELECT COUNT(*) FROM follows f JOIN users fu ON fu.id=f.follower_id WHERE f.following_id=? AND ${eligibleTarget('fu')}) AS followers,(SELECT COUNT(*) FROM video_likes vl JOIN videos v ON v.id=vl.video_id JOIN users lu ON lu.id=vl.user_id WHERE v.user_id=? AND ${eligibleTarget('lu')}) AS likes_received`).bind(target.id,target.id,target.id).first():null;
  const effects=await activeEffectsFor(env,[target.id]);
  return json({ok:true,profile:{user_id:target.id,username:target.username,display_name:target.display_name,bio:canSee?(target.bio||''):null,interests:canSee?(target.interests||''):null,avatar_url:safeStoredAvatarUrl(target.avatar_url),city:(isSelf||isOptIn(target.show_city))?target.city:null,account_visibility:target.account_visibility,is_self:isSelf,following_by_me:following,requested_by_me:requested,restricted:!canSee,stats:counts?{following:counts.following||0,followers:counts.followers||0,likes_received:counts.likes_received||0}:null,...effectView(effects.get(target.id))}});
 }
 return json({ok:false,error:'Route nicht gefunden'},404);
}

async function handleLive(request,env,url,path){
 const auth=await requireAdult(request,env);if(auth.error)return auth.error;
 const me=auth.user;await liveCleanup(env);await ensureBubbleDesignColumns(env);
 if(request.method==='GET'&&path==='live'){
  const rows=await env.DB.prepare(`SELECT r.*,u.username AS host_username,u.display_name AS host_display_name,u.avatar_url AS host_avatar_url FROM live_rooms r JOIN users u ON u.id=r.host_id WHERE r.status='live' AND ${eligibleTarget('u')} ORDER BY r.created_at DESC LIMIT 30`).all();
  const live=[];for(const room of rows.results||[]){if(!(await liveBlocked(env,me.id,room.host_id)))live.push(await liveRoomView(env,room,me.id))}
  const mine=live.find(r=>r.participants.some(p=>p.is_me))||null;
  return json({ok:true,live,current_live:mine,live_enabled:true,preview_only:false,likes_enabled:true,gift_sending_enabled:true,live_gift_sending_enabled:true,gifts_live_only:true,transport:'webrtc-mesh',...liveIceServers(env),empty_reason:live.length?null:'no_live'});
 }
 const body=request.method==='POST'?await safeBody(request):{};
 const roomId=String(body.room_id||body.live_session_id||url.searchParams.get('room_id')||'').slice(0,80);
 if(path==='youtube/saved'&&['GET','POST','DELETE'].includes(request.method)){
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS youtube_saved (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id TEXT NOT NULL CHECK(length(video_id)=11),title TEXT,author TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id))').run();
  if(request.method==='GET'){const rows=await env.DB.prepare('SELECT video_id,title,author,created_at FROM youtube_saved WHERE user_id=? ORDER BY created_at DESC LIMIT 100').bind(me.id).all();return json({ok:true,saved:rows.results||[]})}
  const vid=String(body.video_id||url.searchParams.get('video_id')||'');if(!/^[A-Za-z0-9_-]{11}$/.test(vid))return json({ok:false,error:'Ungültige YouTube-Video-ID.'},400);
  if(request.method==='DELETE'){await env.DB.prepare('DELETE FROM youtube_saved WHERE user_id=? AND video_id=?').bind(me.id,vid).run();return json({ok:true})}
  await env.DB.prepare('INSERT INTO youtube_saved (user_id,video_id,title,author) VALUES (?,?,?,?) ON CONFLICT(user_id,video_id) DO UPDATE SET title=excluded.title,author=excluded.author').bind(me.id,vid,String(body.title||'').slice(0,200)||null,String(body.author||'').slice(0,120)||null).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/start'){
  {const rl=await liveRate(env,me,'start',10);if(rl)return rl}
  const title=String(body.title||'Flivanto Live').trim().slice(0,80)||'Flivanto Live';
  const existing=await env.DB.prepare("SELECT id FROM live_rooms WHERE host_id=? AND status='live' ORDER BY created_at DESC LIMIT 1").bind(me.id).first().catch(()=>null);
  if(existing&&body.force_new!==true){const er=await liveRoomRow(env,existing.id);return json({ok:false,code:'already_live',error:'Du hast schon ein Live laufen.',room:er?await liveRoomView(env,er,me.id):null},409)}
  await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE host_id=? AND status='live'").bind(me.id).run();
  const id=randomToken().slice(0,24);
  await env.DB.batch([
   env.DB.prepare('INSERT INTO live_rooms (id,host_id,title) VALUES (?,?,?)').bind(id,me.id,title),
   env.DB.prepare("INSERT INTO live_participants (room_id,user_id,role,publishing) VALUES (?,?,'host',1)").bind(id,me.id),
   env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'join','ist live gegangen')").bind(id,me.id)
  ]);
  const room=await liveRoomRow(env,id);
  return json({ok:true,live_enabled:true,room:await liveRoomView(env,room,me.id),...liveIceServers(env)});
 }

 if(request.method==='GET'&&path==='live/events'){
  const rows=await env.DB.prepare(`SELECT e.*,u.username,u.display_name,(SELECT COUNT(*) FROM live_event_reminders r WHERE r.event_id=e.id) reminders,
   EXISTS(SELECT 1 FROM live_event_reminders r WHERE r.event_id=e.id AND r.user_id=?) reminded
   FROM live_events e JOIN users u ON u.id=e.host_id WHERE e.starts_at>datetime('now','-1 hour') ORDER BY e.starts_at LIMIT 30`).bind(me.id).all().catch(()=>({results:[]}));
  return json({ok:true,events:rows.results||[]});
 }
 if(request.method==='POST'&&path==='live/events/create'){
  const title=String(body.title||'Flivanto Live Event').trim().slice(0,80),starts=String(body.starts_at||'').slice(0,30);
  if(!title||!starts||Number.isNaN(Date.parse(starts)))return json({ok:false,error:'Titel und Startzeit nötig.'},400);
  const r=await env.DB.prepare('INSERT INTO live_events (host_id,title,starts_at) VALUES (?,?,?)').bind(me.id,title,new Date(starts).toISOString()).run();
  return json({ok:true,event_id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/events/remind'){
  await env.DB.prepare('INSERT OR IGNORE INTO live_event_reminders (event_id,user_id) VALUES (?,?)').bind(Number(body.event_id),me.id).run();
  return json({ok:true});
 }
 if(request.method==='GET'&&path==='live/room'){
  const room=await liveRoomRow(env,roomId);
  if(!room||room.status!=='live')return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet.'},404);
  const part=await liveParticipant(env,roomId,me.id);
  if(!part)return json({ok:false,code:'not_in_live',error:'Du bist nicht in diesem Live.'},403);
  await env.DB.prepare('UPDATE live_participants SET last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?').bind(roomId,me.id).run();
  if(room.host_id===me.id)await env.DB.prepare('UPDATE live_rooms SET heartbeat_at=CURRENT_TIMESTAMP WHERE id=?').bind(roomId).run();
  const afterSignal=Math.max(0,Number(url.searchParams.get('after_signal')||0));
  const afterMessage=Math.max(0,Number(url.searchParams.get('after_message')||0));
  const signals=await env.DB.prepare('SELECT id,sender_id,kind,payload,created_at FROM live_signals WHERE room_id=? AND recipient_id=? AND id>? ORDER BY id LIMIT 100').bind(roomId,me.id,afterSignal).all();
  const messages=await env.DB.prepare(`SELECT m.id,m.user_id,m.kind,m.body,m.gift_name,m.coins,m.created_at,m.bubble_design,u.username,u.display_name,u.avatar_url FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND m.id>? AND m.kind<>'like' ORDER BY m.id LIMIT 100`).bind(roomId,afterMessage).all();
  return json({ok:true,room:await liveRoomView(env,room,me.id),signals:signals.results||[],messages:(messages.results||[]).map(m=>({...m,avatar_url:safeStoredAvatarUrl(m.avatar_url),bubble_design:m.kind==='chat'?parseBubbleDesign(m.bubble_design):null})),...liveIceServers(env)});
 }
 // Alle folgenden Aktionen brauchen einen aktiven Raum.
 const room=roomId?await liveRoomRow(env,roomId):null;
 if(request.method==='POST'&&path==='live/join'){
  {const rl=await liveRate(env,me,'join',30);if(rl)return rl}
  if(!room||room.status!=='live')return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet.'},404);
  if(await liveBlocked(env,me.id,room.host_id))return json({ok:false,code:'live_unavailable',error:'Dieses Live ist nicht verfügbar.'},404);
  // Gastrolle entscheidet nur der Server (Host-Freigabe/Gast-Modus), nie der Client.
  let role='viewer';
  if(room.host_id===me.id)role='host';
  else if(body.role==='guest'&&await liveGuestApproved(env,room,me.id)){
   const guests=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND last_seen_at>datetime('now','-45 seconds') AND user_id<>?").bind(roomId,me.id).first();
   if(Number(guests?.c||0)<19)role='guest';
  }
  const existingPart=await env.DB.prepare('SELECT 1 x FROM live_participants WHERE room_id=? AND user_id=?').bind(roomId,me.id).first();
  await env.DB.prepare(`INSERT INTO live_participants (room_id,user_id,role,publishing) VALUES (?,?,?,?)
   ON CONFLICT(room_id,user_id) DO UPDATE SET role=excluded.role,publishing=excluded.publishing,last_seen_at=CURRENT_TIMESTAMP`)
   .bind(roomId,me.id,role,role==='viewer'?0:1).run();
  // Rejoin/Recover ist kein neuer Beitritt: keine Chat-Flut.
  if(!existingPart)await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'join','ist beigetreten')").bind(roomId,me.id).run();
  return json({ok:true,role,room:await liveRoomView(env,room,me.id),...liveIceServers(env)});
 }
 // Leave ist idempotent: auch wenn das Live schon beendet ist oder der
 // Teilnehmer-Eintrag abgelaufen ist, ist Aufraeumen immer ok (kein 404,
 // den der Client als Verbindungsfehler missversteht).
 if(request.method==='POST'&&path==='live/leave'){
  await env.DB.prepare('DELETE FROM live_participants WHERE room_id=? AND user_id=?').bind(roomId,me.id).run();
  if(room&&room.host_id===me.id)await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId).run();
  return json({ok:true});
 }
 if(!room||room.status!=='live')return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet.'},404);
 const part=await liveParticipant(env,roomId,me.id);
 if(!part)return json({ok:false,code:'not_in_live',error:'Du bist nicht in diesem Live.'},403);
 if(request.method==='POST'&&path==='live/end'){
  if(room.host_id!==me.id)return json({ok:false,error:'Nur der Host kann das Live beenden.'},403);
  await env.DB.batch([
   env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId),
   env.DB.prepare('DELETE FROM live_participants WHERE room_id=?').bind(roomId),
   env.DB.prepare('DELETE FROM live_signals WHERE room_id=?').bind(roomId)
  ]);
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/heartbeat'){
  let publishing=body.publishing===undefined?part.publishing:(body.publishing?1:0);
  let role=part.role;
  if(room.host_id===me.id){role='host';publishing=1}
  else if(publishing){
   // Freigabe wird bei JEDEM Heartbeat serverseitig geprueft: entzogene
   // Freigabe / guest_mode-Wechsel beendet Publizieren sofort.
   if(!(await liveGuestApproved(env,room,me.id))){
    await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0,last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?").bind(roomId,me.id).run();
    return json({ok:false,code:'guest_not_approved',error:'Der Host muss dich erst als Gast freigeben.'},403);
   }
   if(role==='viewer'){
   const guests=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND last_seen_at>datetime('now','-45 seconds') AND user_id<>?").bind(roomId,me.id).first();
   if(Number(guests?.c||0)>=19)return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt (maximal 20 Personen mit Host).'},409);
   role='guest';
   }
  }else if(!publishing&&role==='guest')role='viewer';
  await env.DB.prepare('UPDATE live_participants SET role=?,publishing=?,last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?').bind(role,publishing,roomId,me.id).run();
  if(room.host_id===me.id)await env.DB.prepare('UPDATE live_rooms SET heartbeat_at=CURRENT_TIMESTAMP WHERE id=?').bind(roomId).run();
  const fresh=await liveRoomRow(env,roomId);
  return json({ok:true,role,publishing:!!publishing,room:await liveRoomView(env,fresh,me.id)});
 }
 if(request.method==='POST'&&path==='live/signal'){
  {const rl=await liveRate(env,me,'signal',600);if(rl)return rl}
  const recipientId=Number(body.recipient_id),kind=String(body.kind||''),payload=typeof body.payload==='string'?body.payload:JSON.stringify(body.payload||{});
  let parsed=null;try{parsed=JSON.parse(payload)}catch(e){}
  const validPayload=parsed&&((kind==='ice'&&typeof parsed.candidate==='string'&&parsed.candidate.length<=4096)||((kind==='offer'||kind==='answer')&&parsed.type===kind&&typeof parsed.sdp==='string'&&parsed.sdp.length<=60000));
  if(!Number.isInteger(recipientId)||recipientId===me.id||!['offer','answer','ice'].includes(kind)||payload.length>65536||!validPayload)
   return json({ok:false,error:'Ungültiges Live-Signal.'},400);
  if(!(await liveParticipant(env,roomId,recipientId)))return json({ok:false,error:'Empfänger ist nicht mehr im Live.'},404);
  // Offer = Publizieren: nur Host/freigegebener Gast mit Kamera an.
  // Zuschauer duerfen nur answer/ice zurueckschicken.
  if(kind==='offer'&&!(part.publishing&&(part.role==='host'||part.role==='guest')))
   return json({ok:false,code:'guest_not_approved',error:'Nur Host und freigegebene Gäste können Video senden.'},403);
  const r=await env.DB.prepare('INSERT INTO live_signals (room_id,sender_id,recipient_id,kind,payload) VALUES (?,?,?,?,?)').bind(roomId,me.id,recipientId,kind,payload).run();
  return json({ok:true,id:r.meta?.last_row_id||null});
 }
 if(request.method==='POST'&&path==='live/chat'){
  {const rl=await liveRate(env,me,'chat',30);if(rl)return rl}
  const text=String(body.body||'').trim().slice(0,300);
  if(!text)return json({ok:false,error:'Nachricht ist leer.'},400);
  const mute=await env.DB.prepare("SELECT 1 x FROM live_mutes WHERE room_id=? AND user_id=? AND until_at>datetime('now')").bind(roomId,me.id).first().catch(()=>null);
  if(mute&&room.host_id!==me.id)return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet.'},403);
  const set=await env.DB.prepare('SELECT keywords FROM live_room_settings WHERE room_id=?').bind(roomId).first().catch(()=>null);
  const words=String(set?.keywords||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  if(room.host_id!==me.id&&words.some(w=>text.toLowerCase().includes(w)))return json({ok:false,code:'live_keyword',error:'Diese Nachricht wurde durch einen Stichwort-Filter gestoppt.'},403);
  const cmid=/^[A-Za-z0-9_-]{8,80}$/.test(String(body.client_msg_id||''))?String(body.client_msg_id):null;
  if(cmid){const dup=await env.DB.prepare('SELECT id,bubble_design FROM live_messages WHERE room_id=? AND user_id=? AND client_msg_id=?').bind(roomId,me.id,cmid).first().catch(()=>null);
   if(dup)return json({ok:true,duplicate:true,id:dup.id,bubble_design:parseBubbleDesign(dup.bubble_design)})}
  let r;try{r=await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body,bubble_design,client_msg_id) VALUES (?,?,'chat',?,(SELECT bubble_design FROM users WHERE id=?),?)").bind(roomId,me.id,text,me.id,cmid).run()}
  catch(e){r=await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body,bubble_design) VALUES (?,?,'chat',?,(SELECT bubble_design FROM users WHERE id=?))").bind(roomId,me.id,text,me.id).run()}
  const saved=r.meta?.last_row_id?await env.DB.prepare('SELECT bubble_design FROM live_messages WHERE id=?').bind(r.meta.last_row_id).first().catch(()=>null):null;
  return json({ok:true,id:r.meta?.last_row_id||null,bubble_design:parseBubbleDesign(saved?.bubble_design)});
 }
 if(request.method==='POST'&&path==='live/like'){
  {const rl=await liveRate(env,me,'like',120);if(rl)return rl}
  const count=Math.max(1,Math.min(20,Number(body.count||1)||1));
  // Host kann das eigene Live nicht liken (sonst Battle-Punkte-Farming).
  if(room.host_id!==me.id){await env.DB.prepare('UPDATE live_rooms SET likes_count=likes_count+? WHERE id=?').bind(count,roomId).run();await addBattlePoints(env,roomId,me.id,count*3)}
  const fresh=await liveRoomRow(env,roomId);
  return json({ok:true,likes_count:Number(fresh.likes_count||0)});
 }
 if(request.method==='POST'&&(path==='live/gifts/send'||path==='live/send-gift')){
  // Geschenke nur im Live: handleLive verlangt vorher aktiven Raum +
  // Teilnehmer (not_in_live/live_ended), Host kann sich selbst nichts
  // senden, Block = 404. Ausserhalb (gifts/send) bleibt es 403/404.
  const giftName=String(body.gift_name||body.gift||'');
  const price=LIVE_GIFT_PRICES[giftName];
  const idem=String(body.idempotency_key||'').slice(0,100);
  if(!price||!/^[A-Za-z0-9_-]{8,100}$/.test(idem))return json({ok:false,error:'Geschenk oder Idempotency-Key fehlt.'},400);
  if(room.host_id===me.id)return json({ok:false,error:'Du kannst dir im eigenen Live kein Geschenk senden.'},400);
  if(await liveBlocked(env,me.id,room.host_id))return json({ok:false,error:'Dieses Live ist nicht verfügbar.'},404);
  // Interaktive Wirkung zuerst validieren: ungültige Angaben kosten
  // nichts und starten nichts.
  const spec=liveGiftEffectSpec(giftName,body);
  if(spec&&spec.error)return json({ok:false,code:'gift_effect_invalid',error:spec.error},400);
  await ensureShopTables(env);await loadWallet(env,me.id,me);
  const diamonds=Math.round(price*0.745*100)/100;
  await env.DB.prepare('INSERT OR IGNORE INTO live_gift_events (room_id,sender_id,host_id,gift_name,coins,diamonds,idempotency_key) VALUES (?,?,?,?,?,?,?)')
   .bind(roomId,me.id,room.host_id,giftName,price,diamonds,idem).run();
  const event=await env.DB.prepare('SELECT * FROM live_gift_events WHERE sender_id=? AND idempotency_key=?').bind(me.id,idem).first();
  if(!event||event.room_id!==roomId||event.host_id!==room.host_id||event.gift_name!==giftName)
   return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für ein anderes Geschenk benutzt.'},409);
  if(event.applied===1){
   // Retry: nie doppelt buchen, nie zweiten Effekt starten; der
   // gespeicherte Effekt (inkl. Glücksrad-Ergebnis) wird zurückgegeben.
   const effect=spec?await loadLiveGiftEffect(env,event.id):null;
   if(spec&&effect&&JSON.stringify(liveGiftEffectInput(spec))!==JSON.stringify(Object.fromEntries(Object.keys(liveGiftEffectInput(spec)).map(k=>[k,effect.payload[k]]))))
    return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon mit anderen Angaben benutzt. Es wurde nichts erneut abgebucht.'},409);
   return json({ok:true,duplicate:true,gift_event_id:event.id,gift_name:giftName,coins:price,effect,wallet:await loadWallet(env,me.id,me)});
  }
  if(event.applied===2)
   return json({ok:false,code:'gift_in_progress',error:'Dieses Geschenk wird gerade gebucht. Bitte mit demselben Idempotency-Key erneut abfragen, nicht neu senden.'},409);
  {const rl=await liveRate(env,me,'gift',60);if(rl)return rl}
  if(spec){
   const modText=spec.type==='poll'?spec.payload.question+' '+spec.payload.options.join(' ')
    :spec.type==='question'?spec.payload.question
    :spec.type==='music_request'?spec.payload.wish:'';
   const modErr=await moderateLiveText(env,me,modText);if(modErr)return modErr;
  }
  const floor=walletFloorFor(me).coins;
  // Atomar in einer D1-Batch-Transaktion: Claim (0->2) nur bei Guthaben
  // oberhalb des Floors (Haupt-Admin-Wallet wird nie unter den Floor
  // gesenkt, loadWallet hebt per MAX nur an), Abbuchung/Gutschrift/
  // Nachricht/Effekt nur mit Claim, dann applied=1. Gleichzeitige
  // Duplikate verlieren den Claim und buchen/starten nichts.
  const claim=`EXISTS(SELECT 1 FROM live_gift_events WHERE id=? AND applied=2)`;
  const effectStmts=[];
  if(spec){
   effectStmts.push(env.DB.prepare(`INSERT OR IGNORE INTO live_gift_effects
     (gift_event_id,room_id,sender_id,host_id,gift_name,effect_type,payload,status)
     SELECT ?,?,?,?,?,?,?,? WHERE ${claim}`)
     .bind(event.id,roomId,me.id,room.host_id,giftName,spec.type,JSON.stringify(spec.payload),spec.status,event.id));
   if(spec.type==='poll'||spec.type==='vote'){
    // Neue Umfrage/Abstimmung ersetzt die offene (wie Host-Umfrage).
    effectStmts.push(env.DB.prepare(`UPDATE live_polls SET status='closed'
      WHERE room_id=? AND status='open' AND ${claim}`).bind(roomId,event.id));
    effectStmts.push(env.DB.prepare(`INSERT OR IGNORE INTO live_polls
      (room_id,question,options,kind,gift_event_id) SELECT ?,?,?,?,? WHERE ${claim}`)
      .bind(roomId,spec.payload.question,JSON.stringify(spec.payload.options),spec.type,event.id,event.id));
   }
   if(spec.type==='question')
    effectStmts.push(env.DB.prepare(`INSERT OR IGNORE INTO live_questions
      (room_id,user_id,body,gift_event_id) SELECT ?,?,?,? WHERE ${claim}`)
      .bind(roomId,me.id,spec.payload.question,event.id,event.id));
   effectStmts.push(env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body)
     SELECT ?,?,? WHERE ${claim}`)
     .bind(roomId,spec.type,liveGiftEffectAlert(spec,me).slice(0,200),event.id));
  }
  const batch=await env.DB.batch([
   env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(room.host_id),
   env.DB.prepare(`UPDATE live_gift_events SET applied=2 WHERE id=? AND applied=0
     AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins-?>=?)`).bind(event.id,me.id,price,floor),
   env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
     AND ${claim}`).bind(price,me.id,event.id),
   env.DB.prepare(`UPDATE wallets SET diamonds=diamonds+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
     AND ${claim}`).bind(diamonds,room.host_id,event.id),
   env.DB.prepare(`UPDATE live_rooms SET gift_coins=gift_coins+? WHERE id=?
     AND ${claim}`).bind(price,roomId,event.id),
   env.DB.prepare(`INSERT INTO live_messages (room_id,user_id,kind,body,gift_name,coins)
     SELECT ?,?,'gift',?,?,? WHERE ${claim}`)
     .bind(roomId,me.id,'hat '+giftName+' gesendet',giftName,price,event.id),
   ...effectStmts,
   env.DB.prepare('UPDATE live_gift_events SET applied=1 WHERE id=? AND applied=2').bind(event.id)
  ]);
  if(!batch[1].meta?.changes){
   const again=await env.DB.prepare('SELECT applied FROM live_gift_events WHERE id=?').bind(event.id).first();
   if(again?.applied===1)return json({ok:true,duplicate:true,gift_event_id:event.id,gift_name:giftName,coins:price,effect:spec?await loadLiveGiftEffect(env,event.id):null,wallet:await loadWallet(env,me.id,me)});
   if(again?.applied===2)return json({ok:false,code:'gift_in_progress',error:'Dieses Geschenk wird gerade gebucht. Bitte mit demselben Idempotency-Key erneut abfragen, nicht neu senden.'},409);
   await env.DB.prepare('DELETE FROM live_gift_events WHERE id=? AND applied=0').bind(event.id).run();
   return json({ok:false,code:'insufficient_coins',error:'Nicht genug Coins oder geschütztes Mindestguthaben. Es wurde nichts abgebucht und nichts gestartet.',wallet:await loadWallet(env,me.id,me)},402);
  }
  await ensureSearchBuildTables(env);await env.DB.prepare("UPDATE live_wishes SET points=points+? WHERE room_id=? AND gift_name=? AND status='open'").bind(price,roomId,giftName).run().catch(()=>{});
  const battle_points=await addBattlePoints(env,roomId,me.id,price);
  if(!spec)await liveAlert(env,roomId,'gift','🎁 '+(me.display_name||me.username)+' sendet '+giftName+' ('+price+' Coins)');
  const effect=spec?await loadLiveGiftEffect(env,event.id):null;
  return json({ok:true,gift_event_id:event.id,gift_name:giftName,coins:price,battle_points,host_diamonds:diamonds,effect,
   poll_id:effect?.poll_id||null,question_id:effect?.question_id||null,wallet:await loadWallet(env,me.id,me)});
 }
 // Interaktive Geschenk-Effekte lesen/abschliessen (nur Teilnehmer des
 // aktiven Live; Abschliessen nur Host/Raum-Moderator, idempotent).
 if((request.method==='GET'||request.method==='POST')&&path==='live/gifts/effects'){
  const effects=await loadLiveGiftEffects(env,roomId,20);
  return json({ok:true,effects,song_queue:effects.filter(e=>(e.effect_type==='song'||e.effect_type==='music_request')&&e.status==='queued').reverse()});
 }
 if(request.method==='POST'&&path==='live/gifts/effects/complete'){
  const modRow=await env.DB.prepare('SELECT 1 x FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,me.id).first().catch(()=>null);
  if(room.host_id!==me.id&&!modRow)return json({ok:false,error:'Nur Host oder Moderator schliesst Geschenk-Effekte ab.'},403);
  const effectId=Number(body.effect_id);
  if(!Number.isSafeInteger(effectId)||effectId<1)return json({ok:false,error:'Effekt fehlt.'},400);
  const row=await env.DB.prepare('SELECT * FROM live_gift_effects WHERE id=? AND room_id=?').bind(effectId,roomId).first().catch(()=>null);
  if(!row)return json({ok:false,error:'Effekt nicht gefunden.'},404);
  if(row.status==='done'||row.status==='closed')
   return json({ok:true,already_done:true,effect:await loadLiveGiftEffect(env,row.gift_event_id)});
  if(row.effect_type==='question')
   return json({ok:false,error:'Fragen werden über live/question/answer beantwortet.'},400);
  const stmts=[env.DB.prepare("UPDATE live_gift_effects SET status='done' WHERE id=? AND room_id=? AND status IN ('active','queued')").bind(effectId,roomId)];
  if(row.effect_type==='poll'||row.effect_type==='vote')
   stmts.push(env.DB.prepare("UPDATE live_polls SET status='closed' WHERE gift_event_id=? AND room_id=? AND status='open'").bind(row.gift_event_id,roomId));
  await env.DB.batch(stmts);
  return json({ok:true,effect:await loadLiveGiftEffect(env,row.gift_event_id)});
 }

 // Flivanto Live-Tools: Battle, Gäste, Moderation, Umfrage, Q&A, Events, Fanclub/Abo.
 const isHost=room.host_id===me.id;
 const modRow=await env.DB.prepare('SELECT 1 x FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,me.id).first().catch(()=>null);
 const canMod=isHost||!!modRow;
 if(request.method==='POST'&&path==='live/guest/request'){
  {const rl=await liveRate(env,me,'guest_request',10);if(rl)return rl}
  if(isHost)return json({ok:false,error:'Du bist der Host.'},400);
  if(part.role==='guest')return json({ok:true,status:'approved',already:true});
  await env.DB.prepare("INSERT INTO live_guest_requests (room_id,user_id,status) VALUES (?,?,'pending') ON CONFLICT(room_id,user_id) DO UPDATE SET status='pending',created_at=CURRENT_TIMESTAMP").bind(roomId,me.id).run();
  return json({ok:true,status:'pending'});
 }
 if(request.method==='POST'&&path==='live/guest/cancel'){
  await env.DB.prepare("DELETE FROM live_guest_requests WHERE room_id=? AND user_id=? AND status='pending'").bind(roomId,me.id).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/guest/decide'){
  if(!isHost)return json({ok:false,error:'Nur der Host entscheidet über Gäste.'},403);
  {const rl=await liveRate(env,me,'guest_decide',60);if(rl)return rl}
  const uid=Number(body.user_id),ok=!!body.approve;
  if(ok){
   const pending=await env.DB.prepare("SELECT 1 x FROM live_guest_requests WHERE room_id=? AND user_id=? AND status='pending'").bind(roomId,uid).first();
   if(!pending)return json({ok:false,error:'Keine offene Gast-Anfrage von dieser Person.'},404);
   const guests=await env.DB.prepare("SELECT COUNT(*) c FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND last_seen_at>datetime('now','-45 seconds')").bind(roomId).first().catch(()=>null);
   if(Number(guests?.c||0)>=19)return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt.'},409);
  }
  await env.DB.prepare('UPDATE live_guest_requests SET status=? WHERE room_id=? AND user_id=?').bind(ok?'approved':'declined',roomId,uid).run();
  if(!ok)await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0 WHERE room_id=? AND user_id=?").bind(roomId,uid).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/moderator'){
  if(!isHost)return json({ok:false,error:'Nur der Host ernennt Moderatoren.'},403);
  const uid=Number(body.user_id);if(!uid||uid===me.id)return json({ok:false,error:'Ungültiger Nutzer.'},400);
  if(body.remove)await env.DB.prepare('DELETE FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,uid).run();
  else await env.DB.prepare('INSERT OR IGNORE INTO live_moderators (room_id,user_id) VALUES (?,?)').bind(roomId,uid).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/settings'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  const keywords=isHost?String(body.keywords||'').slice(0,1000):null;
  // Gast-Modus entscheidet nur der Host; Moderatoren aendern ihn nicht.
  const currentSet=await env.DB.prepare('SELECT guest_mode,goal_label,goal_coins FROM live_room_settings WHERE room_id=?').bind(roomId).first().catch(()=>null);
  // Ein Ziel entsteht nur durch ausdrueckliche Ziel-Angabe. Fehlen
  // goal_label/goal_coins (z. B. nur Gast-Modus/Keywords aendern),
  // bleibt ein gesetztes Ziel stehen und es wird keins erfunden.
  // Ausdruecklich leerer Name oder Coins <= 0 loescht das Ziel (''/0).
  const hasGoalInput=!!body&&typeof body==='object'&&('goal_label' in body||'goal_coins' in body);
  const clearGoal=hasGoalInput&&(('goal_label' in body&&!String(body.goal_label??'').trim())||('goal_coins' in body&&!(Number(body.goal_coins)>0)));
  const goalLabel=clearGoal?'':hasGoalInput?(String(body.goal_label||'Creator-Ziel').slice(0,60).trim()||'Creator-Ziel'):String(currentSet?.goal_label||'');
  const goalCoins=clearGoal?0:hasGoalInput?Math.max(1,Math.min(1000000,Number(body.goal_coins||500)||500)):Number(currentSet?.goal_coins||0);
  const guestMode=isHost&&['request','open','followers','off'].includes(body.guest_mode)?body.guest_mode:(currentSet?.guest_mode||'request');
  await env.DB.prepare(`INSERT INTO live_room_settings (room_id,goal_label,goal_coins,keywords,guest_mode) VALUES (?,?,?,?,?)
   ON CONFLICT(room_id) DO UPDATE SET goal_label=excluded.goal_label,goal_coins=excluded.goal_coins,keywords=COALESCE(?,live_room_settings.keywords),guest_mode=excluded.guest_mode`)
   .bind(roomId,goalLabel,goalCoins,keywords||'',guestMode,keywords).run();
  if(isHost&&guestMode==='off')
   await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0 WHERE room_id=? AND role='guest'").bind(roomId).run();
  return json({ok:true,guest_mode:guestMode});
 }
 if(request.method==='POST'&&path==='live/pin'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  const pinId=Number(body.message_id)||null;
  if(pinId){
   const msg=await env.DB.prepare('SELECT 1 x FROM live_messages WHERE id=? AND room_id=?').bind(pinId,roomId).first();
   if(!msg)return json({ok:false,error:'Nachricht gehört nicht zu diesem Live.'},404);
  }
  // Anpinnen allein setzt kein Ziel: ''/0 statt Tabellen-Default
  // schreiben; ein schon gesetztes Ziel bleibt per ON CONFLICT stehen.
  await env.DB.prepare('INSERT INTO live_room_settings (room_id,pinned_message_id,goal_label,goal_coins) VALUES (?,?,?,?) ON CONFLICT(room_id) DO UPDATE SET pinned_message_id=excluded.pinned_message_id').bind(roomId,pinId,'',0).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/mute'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  const uid=Number(body.user_id);if(!uid||uid===room.host_id)return json({ok:false,error:'Host kann nicht stummgeschaltet werden.'},400);
  const mins=Math.max(1,Math.min(1440,Number(body.minutes||10)||10));
  await env.DB.prepare("INSERT INTO live_mutes (room_id,user_id,until_at) VALUES (?,?,datetime('now',?)) ON CONFLICT(room_id,user_id) DO UPDATE SET until_at=excluded.until_at").bind(roomId,uid,'+'+mins+' minutes').run();
  return json({ok:true,minutes:mins});
 }
 if(request.method==='POST'&&path==='live/message/delete'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  await env.DB.prepare('DELETE FROM live_messages WHERE room_id=? AND id=?').bind(roomId,Number(body.message_id)).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/report'){
  {const rl=await liveRate(env,me,'report',10);if(rl)return rl}
  await env.DB.prepare('INSERT INTO live_reports (room_id,reporter_id,reported_user_id,reason) VALUES (?,?,?,?)').bind(roomId,me.id,Number(body.user_id)||room.host_id,String(body.reason||'Live gemeldet').slice(0,300)).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/block'){
  {const rl=await liveRate(env,me,'block',20);if(rl)return rl}
  const uid=Number(body.user_id)||room.host_id;if(uid===me.id)return json({ok:false,error:'Du kannst dich nicht selbst blockieren.'},400);
  try{await env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)').bind(me.id,uid).run()}catch(e){}
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/battle/challenge'){
  if(!isHost)return json({ok:false,error:'Nur der Host startet ein Battle.'},403);
  const opp=String(body.opponent_room_id||'').slice(0,80);
  const other=await liveRoomRow(env,opp);
  if(!other||other.status!=='live'||opp===roomId)return json({ok:false,error:'Gegner-Live nicht gefunden.'},404);
  const runningBattle=await env.DB.prepare("SELECT id FROM live_battles WHERE (room_id IN (?,?) OR opponent_room_id IN (?,?)) AND (status='pending' OR (status='active' AND ends_at>datetime('now'))) LIMIT 1").bind(roomId,opp,roomId,opp).first();
  if(runningBattle)return json({ok:false,error:'Es läuft schon ein Battle oder eine Anfrage.'},409);
  const r=await env.DB.prepare('INSERT INTO live_battles (room_id,opponent_room_id,mode) VALUES (?,?,?)').bind(roomId,opp,body.mode==='team'?'team':'solo').run();
  return json({ok:true,battle_id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/battle/decide'){
  if(!isHost)return json({ok:false,error:'Nur der Host entscheidet.'},403);
  const b=await env.DB.prepare("SELECT * FROM live_battles WHERE id=? AND opponent_room_id=? AND status='pending'").bind(Number(body.battle_id),roomId).first();
  if(!b)return json({ok:false,error:'Battle-Anfrage nicht gefunden.'},404);
  if(body.accept){const challenger=await liveRoomRow(env,b.room_id);if(!challenger||challenger.status!=='live')return json({ok:false,error:'Das andere Live ist nicht mehr aktiv.'},404)}
  if(body.accept)await env.DB.prepare("UPDATE live_battles SET status='active',ends_at=datetime('now','+5 minutes') WHERE id=?").bind(b.id).run();
  else await env.DB.prepare("UPDATE live_battles SET status='declined' WHERE id=?").bind(b.id).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/battle/rematch'){
  if(!isHost)return json({ok:false,error:'Nur der Host startet die Revanche.'},403);
  const prev=await env.DB.prepare('SELECT * FROM live_battles WHERE id=? AND (room_id=? OR opponent_room_id=?)').bind(Number(body.battle_id),roomId,roomId).first();
  if(!prev)return json({ok:false,error:'Battle nicht gefunden.'},404);
  if(prev.status==='pending')return json({ok:false,error:'Diese Battle-Anfrage läuft noch.'},409);
  const prevEnds=prev.ends_at?Date.parse(String(prev.ends_at).replace(' ','T')+'Z'):0;
  if(prev.status==='active'&&prevEnds>Date.now())return json({ok:false,error:'Das Battle läuft noch.'},409);
  const otherId=prev.room_id===roomId?prev.opponent_room_id:prev.room_id;
  const other=await liveRoomRow(env,otherId);
  if(!other||other.status!=='live')return json({ok:false,error:'Das andere Live ist nicht mehr aktiv.'},404);
  const running=await env.DB.prepare("SELECT id FROM live_battles WHERE ((room_id=? AND opponent_room_id=?) OR (room_id=? AND opponent_room_id=?)) AND (status='pending' OR (status='active' AND ends_at>datetime('now'))) LIMIT 1").bind(roomId,otherId,otherId,roomId).first();
  if(running)return json({ok:false,error:'Es läuft schon ein Battle oder eine Anfrage.'},409);
  const r=await env.DB.prepare('INSERT INTO live_battles (room_id,opponent_room_id,mode) VALUES (?,?,?)').bind(roomId,otherId,prev.mode==='team'?'team':'solo').run();
  await liveAlert(env,otherId,'battle','⚔️ Revanche-Anfrage von '+(me.display_name||me.username)+'!');
  return json({ok:true,battle_id:r.meta?.last_row_id,message:'Revanche angefragt. Der andere Host entscheidet.'});
 }
 if(request.method==='POST'&&path==='live/poll/create'){
  if(!isHost)return json({ok:false,error:'Nur der Host startet eine Umfrage.'},403);
  const q=String(body.question||'').trim().slice(0,120),opts=(Array.isArray(body.options)?body.options:[]).map(x=>String(x).slice(0,40)).filter(Boolean).slice(0,4);
  if(!q||opts.length<2)return json({ok:false,error:'Frage und mindestens 2 Antworten nötig.'},400);
  const modErr=await moderateLiveText(env,me,q+' '+opts.join(' '));if(modErr)return modErr;
  await env.DB.prepare("UPDATE live_polls SET status='closed' WHERE room_id=? AND status='open'").bind(roomId).run();
  const r=await env.DB.prepare('INSERT INTO live_polls (room_id,question,options) VALUES (?,?,?)').bind(roomId,q,JSON.stringify(opts)).run();
  return json({ok:true,poll_id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/poll/vote'){
  {const rl=await liveRate(env,me,'poll_vote',60);if(rl)return rl}
  const poll=await env.DB.prepare("SELECT * FROM live_polls WHERE id=? AND room_id=? AND status='open'").bind(Number(body.poll_id),roomId).first();
  if(!poll)return json({ok:false,error:'Umfrage ist geschlossen.'},404);
  let pollOpts=[];try{pollOpts=JSON.parse(poll.options)}catch(e){}
  const choice=Number(body.choice);
  if(!Number.isSafeInteger(choice)||choice<0||choice>=Math.max(1,pollOpts.length))
   return json({ok:false,error:'Bitte eine gültige Antwort wählen.'},400);
  await env.DB.prepare('INSERT INTO live_poll_votes (poll_id,user_id,choice) VALUES (?,?,?) ON CONFLICT(poll_id,user_id) DO UPDATE SET choice=excluded.choice').bind(poll.id,me.id,choice).run();
  return json({ok:true,poll_id:poll.id,choice});
 }
 if(request.method==='POST'&&path==='live/question'){
  {const rl=await liveRate(env,me,'question',20);if(rl)return rl}
  const text=String(body.body||'').trim().slice(0,300);if(!text)return json({ok:false,error:'Frage ist leer.'},400);
  const modErr=await moderateLiveText(env,me,text);if(modErr)return modErr;
  const r=await env.DB.prepare('INSERT INTO live_questions (room_id,user_id,body) VALUES (?,?,?)').bind(roomId,me.id,text).run();
  return json({ok:true,id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/question/answer'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  await env.DB.prepare("UPDATE live_questions SET answer=?,status='answered' WHERE room_id=? AND id=?").bind(String(body.answer||'').slice(0,300),roomId,Number(body.question_id)).run();
  return json({ok:true});
 }

 // Live-Spiele: Host startet, Gäste treten bei/eingeladen, Server würfelt und prüft.
 if(request.method==='POST'&&path.startsWith('live/game/')){
  {const rl=await liveRate(env,me,'game',300);if(rl)return rl}
  const action=path.slice('live/game/'.length);
  if(action==='start'){
   if(!isHost)return json({ok:false,error:'Nur der Host startet ein Spiel.'},403);
   const type=String(body.type||'');if(!LIVE_GAMES[type])return json({ok:false,error:'Spiel nicht gefunden.'},400);
   await env.DB.prepare("UPDATE live_games SET status='ended',updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND status IN ('lobby','active')").bind(roomId).run();
   const st={type,title:LIVE_GAMES[type].title,players:[liveGamePlayer(me,0)],invited:[],scores:{},winner_id:null,message:'Warte auf Mitspieler – Einladen oder Beitreten'};
   const r=await env.DB.prepare("INSERT INTO live_games (room_id,host_id,type,status,state) VALUES (?,?,?,'lobby',?)").bind(roomId,me.id,type,JSON.stringify(st)).run();
   await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'chat',?)").bind(roomId,me.id,'🎲 Spiel gestartet: '+st.title+' – tritt bei!').run();
   const row=await env.DB.prepare('SELECT * FROM live_games WHERE id=?').bind(r.meta?.last_row_id).first();
   return json({ok:true,game:liveGameView(row,me.id)});
  }
  let row=await liveCurrentGame(env,roomId);
  if(!row)return json({ok:false,error:'Gerade läuft kein Spiel.'},404);
  // Bei gleichzeitigen Aktionen (z. B. Herz-Tippen) kurz erneut versuchen.
  for(let attempt=0;attempt<4;attempt++){
   row=attempt?await liveCurrentGame(env,roomId):row;if(!row)break;
   const st=liveGameState(row),meta=LIVE_GAMES[st.type];
   const playerIdx=st.players.findIndex(p=>p.user_id===me.id),isPlayer=playerIdx>=0;
   let status=row.status,awards=[];
   const fail=(msg,code=400)=>({error:json({ok:false,error:msg},code)});
   let result=null;
   if(action==='join'){
    const myPart=await liveParticipant(env,roomId,me.id);
    if(!isHost&&myPart?.role!=='guest')result=fail('Nur Host und Gäste im Live spielen mit. Werde erst Gast.',403);
    else if(isPlayer)result={ok:true,already:true};
    else if(row.status==='active'&&['ludo','memory','tictactoe','connect4','battleship','chess','checkers','mill','kniffel','maumau','stack','domino'].includes(st.type))result=fail('Spiel läuft schon – beim nächsten Spiel bist du dabei.',409);
    else if(st.players.length>=meta.max)result=fail('Alle Spielplätze sind belegt.',409);
    else{st.players.push(liveGamePlayer(me,st.players.length));st.invited=(st.invited||[]).filter(x=>x!==me.id);st.message=(me.display_name||me.username)+' ist im Spiel';result={ok:true}}
   }else if(action==='invite'){
    if(!isHost)result=fail('Nur der Host lädt ein.',403);
    else{const uid=Number(body.user_id);const target=await liveParticipant(env,roomId,uid);
     if(!target||uid===me.id||target.role!=='guest')result=fail('Nur Gäste im Live können ins Spiel eingeladen werden.',404);
     else if(st.players.some(p=>p.user_id===uid))result={ok:true,already:true};
     else{st.invited=[...new Set([...(st.invited||[]),uid])];st.message='Einladung gesendet';
      await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'chat',?)").bind(roomId,me.id,'🎲 Einladung zum Spiel '+st.title).run();result={ok:true}}}
   }else if(action==='begin'){
    if(!isHost)result=fail('Nur der Host startet die Runde.',403);
    else if(row.status!=='lobby')result=fail('Spiel läuft schon.',409);
    else if(st.players.length<meta.min)result=fail('Noch zu wenige Mitspieler: mindestens '+meta.min+'.',409);
    else{liveGameInit(st);status='active';result={ok:true}}
   }else if(action==='end'){
    if(!isHost)result=fail('Nur der Host beendet das Spiel.',403);
    else{status='ended';st.message='Spiel beendet';result={ok:true}}
   }else if(action==='leave'){
    if(!isPlayer)result={ok:true};
    else if(row.status==='lobby'){st.players.splice(playerIdx,1);result={ok:true}}
    else{st.players[playerIdx].left=true;if(st.type==='ludo'&&st.turn===playerIdx){st.turn=(st.turn+1)%st.players.length;st.phase='roll';st.dice=null}result={ok:true}}
   }else if(row.status!=='active'){
    result=fail('Spiel ist noch nicht gestartet.',409);
   }else if(!isPlayer&&action!=='finish'){
    result=fail('Tritt erst dem Spiel bei.',403);
   }else if(action==='finish'){
    // Generisch fuer alle 57 Spiele (vorher nur fuer wenige Typen
    // erreichbar, sonst 404 aus liveGamePlay).
    if(!isHost)result=fail('Nur der Host beendet das Spiel.',403);
    else{status='ended';const pool=['heart','countdown','battlepoints'].includes(st.type)?st.taps:st.scores;const sorted=Object.entries(pool||{}).sort((a,b)=>b[1]-a[1]);st.winner_id=sorted[0]?Number(sorted[0][0]):null;st.message='Spiel beendet';if(st.winner_id)awards.push([st.winner_id,5,true]);result={ok:true}}
   }else if(st.type==='ludo'&&action==='roll'){
    if(st.turn!==playerIdx||st.phase!=='roll')result=fail('Du bist nicht am Würfeln.',409);
    else{st.dice=1+liveRandom(6);st.movable=ludoMovable(st,playerIdx,st.dice);
     if(!st.movable.length){st.message='🎲 '+st.dice+' – keine Figur kann ziehen';if(st.dice!==6)st.turn=(st.turn+1)%st.players.length;st.phase='roll'}
     else{st.phase='move';st.message='🎲 '+st.dice+' – wähle eine Figur'}result={ok:true,dice:st.dice}}
   }else if(st.type==='ludo'&&action==='move'){
    const t=Number(body.token);
    if(st.turn!==playerIdx||st.phase!=='move'||!st.movable.includes(t))result=fail('Diese Figur kann nicht ziehen.',409);
    else{const tokens=st.tokens[me.id];let pos=tokens[t]===-1?0:tokens[t]+st.dice;tokens[t]=pos;let extra=st.dice===6||pos===43;let captured=false;
     if(pos<40){const abs=(playerIdx*10+pos)%40;
      if(![0,10,20,30].includes(abs))st.players.forEach((p,pi)=>{if(pi===playerIdx)return;(st.tokens[p.user_id]||[]).forEach((op,ot)=>{if(op>=0&&op<40&&(pi*10+op)%40===abs){st.tokens[p.user_id][ot]=-1;captured=true}})});
     }
     if(captured)extra=true;
     if(tokens.every(x=>x===43)){status='ended';st.winner_id=me.id;st.message='🏆 '+(me.display_name||me.username)+' gewinnt Ludo!';awards.push([me.id,25,true])}
     else{st.message=(captured?'💥 Figur geschlagen! ':'')+(extra?'Nochmal würfeln':'Nächster Spieler');if(!extra)st.turn=(st.turn+1)%st.players.length;st.phase='roll';st.dice=null;st.movable=[]}
     result={ok:true}}
   }else if(st.type==='wheel'&&action==='spin'){
    if(!isHost)result=fail('Nur der Host dreht das Glücksrad.',403);
    else{const winner=st.players[liveRandom(st.players.length)];st.spins=(st.spins||0)+1;st.result={user_id:winner.user_id,name:winner.display_name||winner.username,segment:liveRandom(8)};st.scores[winner.user_id]=(st.scores[winner.user_id]||0)+5;st.winner_id=winner.user_id;st.message='🎡 Glücksrad: '+st.result.name+' +5 Punkte';awards.push([winner.user_id,5,false]);result={ok:true,result:st.result}}
   }else if(LIVE_QUIZ_TYPES.includes(st.type)&&(action==='answer'||action==='next')){result=liveGamePlay(st,me,playerIdx,isHost,action,body,awards);if(result?.status)status=result.status}
   else if(false&&st.type==='quiz'&&action==='answer'){
    if(st.revealed)result=fail('Antwort ist schon aufgelöst.',409);
    else if(st.answers[me.id]!==undefined)result=fail('Du hast schon geantwortet.',409);
    else{st.answers[me.id]=Math.max(0,Math.min(3,Number(body.choice)||0));
     if(Object.keys(st.answers).length>=st.players.filter(p=>!p.left).length){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.user_id]===st.question.a){st.scores[p.user_id]=(st.scores[p.user_id]||0)+10;awards.push([p.user_id,10,false])}});st.message='Quiz aufgelöst'}
     result={ok:true}}
   }else if(st.type==='quiz'&&action==='next'){
    if(!isHost)result=fail('Nur der Host macht weiter.',403);
    else if(!st.revealed){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.user_id]===st.question.a){st.scores[p.user_id]=(st.scores[p.user_id]||0)+10;awards.push([p.user_id,10,false])}});st.message='Quiz aufgelöst';result={ok:true}}
    else{st.round=(st.round||1)+1;st.q_index=(st.q_index+1+liveRandom(LIVE_QUIZ.length-1))%LIVE_QUIZ.length;st.question=LIVE_QUIZ[st.q_index];st.answers={};st.revealed=false;st.message='Neue Quizfrage';result={ok:true}}
   }else if(st.type==='vote'&&action==='vote'){
    st.votes[me.id]=Math.max(0,Math.min(3,Number(body.choice)||0));st.message='Abstimmung läuft';result={ok:true};
   }else if((st.type==='heart'||st.type==='countdown')&&action==='tap'){
    if(Date.now()>Date.parse(st.ends_at)){status='ended';const sorted=Object.entries(st.taps||{}).sort((a,b)=>b[1]-a[1]);const win=sorted[0];st.winner_id=win?Number(win[0]):null;st.message=win?'🏆 Gewinner mit '+win[1]+' Tipps':'Spiel beendet';if(win)awards.push([Number(win[0]),10,true]);result={ok:true,ended:true}}
    else{st.taps[me.id]=(st.taps[me.id]||0)+1;result={ok:true,taps:st.taps[me.id]}}
   }else if(st.type==='dice'&&action==='roll'){
    if(st.revealed)result=fail('Runde ist aufgelöst – Host startet die nächste.',409);
    else if(st.rolls[me.id])result=fail('Du hast schon gewürfelt.',409);
    else{st.rolls[me.id]=1+liveRandom(6);
     if(Object.keys(st.rolls).length>=st.players.filter(p=>!p.left).length){st.revealed=true;const best=Math.max(...Object.values(st.rolls));st.players.forEach(p=>{if(st.rolls[p.user_id]===best){st.scores[p.user_id]=(st.scores[p.user_id]||0)+5;awards.push([p.user_id,5,false])}});st.message='🎲 Höchste Zahl: '+best}
     result={ok:true,roll:st.rolls[me.id]}}
   }else if(st.type==='dice'&&action==='next'){
    if(!isHost)result=fail('Nur der Host macht weiter.',403);
    else{st.round=(st.round||1)+1;st.rolls={};st.revealed=false;st.message='Neue Würfel-Runde';result={ok:true}}
   }else if(st.type==='rps'&&action==='choose'){
    const choice=String(body.choice||'');if(!['stein','schere','papier'].includes(choice))result=fail('Wähle Stein, Schere oder Papier.');
    else if(st.revealed)result=fail('Runde ist aufgelöst.',409);
    else{st.choices[me.id]=choice;
     if(Object.keys(st.choices).length>=st.players.filter(p=>!p.left).length){st.revealed=true;const beats={stein:'schere',schere:'papier',papier:'stein'};
      st.players.forEach(p=>{let pts=0;st.players.forEach(o=>{if(o.user_id!==p.user_id&&beats[st.choices[p.user_id]]===st.choices[o.user_id])pts+=3});if(pts){st.scores[p.user_id]=(st.scores[p.user_id]||0)+pts;awards.push([p.user_id,pts,false])}});st.message='✊ Aufgelöst'}
     result={ok:true}}
   }else if(st.type==='rps'&&action==='next'){
    if(!isHost)result=fail('Nur der Host macht weiter.',403);
    else{st.round=(st.round||1)+1;st.choices={};st.revealed=false;st.message='Neue Runde';result={ok:true}}
   }else if(st.type==='guess'&&action==='guess'){
    const n=Math.floor(Number(body.number));if(!(n>=1&&n<=100))result=fail('Zahl von 1 bis 100.');
    else{const hint=n===st.secret?'richtig':n<st.secret?'höher':'niedriger';st.guesses.push({user_id:me.id,name:me.display_name||me.username,number:n,hint});
     if(n===st.secret){status='ended';st.winner_id=me.id;st.message='🏆 '+(me.display_name||me.username)+' hat die '+n+' erraten!';awards.push([me.id,15,true])}else st.message='🔢 '+n+' – '+hint;
     result={ok:true,hint}}
   }else if(!['ludo','wheel','vote','heart','countdown','dice','rps','guess'].includes(st.type)){result=liveGamePlay(st,me,playerIdx,isHost,action,body,awards);if(result?.status)status=result.status}
   else if(action==='finish'){
    if(!isHost)result=fail('Nur der Host beendet das Spiel.',403);
    else{status='ended';const pool=['heart','countdown','battlepoints'].includes(st.type)?st.taps:st.scores;const sorted=Object.entries(pool||{}).sort((a,b)=>b[1]-a[1]);st.winner_id=sorted[0]?Number(sorted[0][0]):null;st.message='Spiel beendet';if(st.winner_id)awards.push([st.winner_id,5,true]);result={ok:true}}
   }else result=fail('Spiel-Aktion nicht gefunden.',404);
   if(result?.error)return result.error;
   if(await liveSaveGame(env,row,st,status)){
    for(const [uid,pts,win] of awards)await liveAwardGame(env,roomId,uid,pts,win);
    const fresh=await env.DB.prepare('SELECT * FROM live_games WHERE id=?').bind(row.id).first();
    return json({...result,game:liveGameView(fresh,me.id)});
   }
  }
  return json({ok:false,error:'Spielstand hat sich geändert – bitte nochmal tippen.'},409);
 }

 if(request.method==='POST'&&path==='live/extra'){
  {const rl=await liveRate(env,me,'extra',120);if(rl)return rl}
  const action=String(body.action||'');const st=await liveExtras(env,roomId);const now=Date.now();
  const battle=await env.DB.prepare("SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status='active' ORDER BY id DESC LIMIT 1").bind(roomId,roomId).first().catch(()=>null);
  if(action==='speed'){if(!isHost)return json({ok:false,error:'Nur der Host startet die Speed-Challenge.'},403);if(!battle)return json({ok:false,error:'Speed-Challenge geht nur im aktiven Battle.'},409);st.speed_phase=body.phase===3?3:2;st.speed_until=new Date(now+30000).toISOString();await saveLiveExtras(env,roomId,st);await liveAlert(env,roomId,'speed','⚡ Speed-Challenge x'+st.speed_phase+' für 30 Sekunden!');return json({ok:true,multiplier:liveMultiplier(st)})}
  if(action==='boost'||action==='fog'||action==='hammer'||action==='time'){
   const price=action==='hammer'?5:10;
   if(action==='time'&&!battle)return json({ok:false,error:'Zeitmacher geht nur im aktiven Battle.'},409);
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   const floor=walletFloorFor(me).coins;
   // Snapshot 26: Idempotenz-Key optional (Frontend darf ihn senden).
   // Ohne Key erzeugt der Server einen einmaligen Claim; mit Key ist
   // ein Retry ein Duplikat (keine zweite Abbuchung/Wirkung), gleicher
   // Key mit anderer Aktion/Raum ist ein Konflikt.
   const clientKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
   if(clientKey&&!/^[A-Za-z0-9_-]{8,100}$/.test(clientKey))return json({ok:false,code:'idempotency_key_invalid',error:'Aktion konnte nicht sicher gestartet werden. Bitte erneut versuchen.'},400);
   const idem=clientKey||('srv-'+randomToken().slice(0,32));
   const claimToken=randomToken();
   const existingCharge=await env.DB.prepare('SELECT room_id,action,coins,applied FROM live_extra_charges WHERE user_id=? AND idempotency_key=?').bind(me.id,idem).first().catch(()=>null);
   if(existingCharge){
    if(existingCharge.room_id!==roomId||existingCharge.action!==action)
     return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für eine andere Aktion benutzt.'},409);
    if(existingCharge.applied===1)
     return json({ok:true,duplicate:true,price:existingCharge.coins,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
    return json({ok:false,code:'charge_incomplete',error:'Diese Aktion wurde nicht abgeschlossen. Es wird nichts erneut abgebucht.'},409);
   }
   // Laufender Effekt wird nicht erneut verkauft: Wiederkauf wuerde
   // die Restzeit nicht verlaengern (Ende = jetzt+30s/5s), also waere
   // eine zweite Abbuchung reiner Verlust (Doppel-Tipp/Retry).
   const untilField=action==='boost'?'boost_until':action==='fog'?'fog_until':action==='hammer'?'hammer_until':null;
   if(untilField&&Date.parse(st[untilField]||'')>now)
    return json({ok:true,already_active:true,price:0,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
   if(action==='time'){
    // Atomar ueber Claim: Claim entsteht nur bei Guthaben (inkl.
    // Haupt-Admin-Floor) und aktivem Battle; Abbuchung und
    // Battle-Verlaengerung laufen nur mit diesem Claim (applied=2).
    // Vorher verlaengerte das Battle auch bei 402 kostenlos, weil die
    // zweite Anweisung nur die Existenz der Wallet-Zeile pruefte.
    const batch=await env.DB.batch([
     env.DB.prepare(`INSERT OR IGNORE INTO live_extra_charges (user_id,room_id,action,coins,idempotency_key,claim_token,applied)
       SELECT ?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins-?>=?)
         AND EXISTS(SELECT 1 FROM live_battles WHERE id=? AND status='active')`)
       .bind(me.id,roomId,action,price,idem,claimToken,me.id,price,floor,battle.id),
     env.DB.prepare('UPDATE live_extra_charges SET applied=2 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=0').bind(me.id,idem,claimToken),
     env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
       AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
       .bind(price,me.id,me.id,idem,claimToken),
     env.DB.prepare(`UPDATE live_battles SET ends_at=datetime(COALESCE(ends_at,datetime('now')),'+10 seconds') WHERE id=? AND status='active'
       AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
       .bind(battle.id,me.id,idem,claimToken),
     env.DB.prepare('UPDATE live_extra_charges SET applied=1 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2').bind(me.id,idem,claimToken)
    ]);
    if(!batch[1].meta?.changes){
     const again=await env.DB.prepare('SELECT room_id,action,applied FROM live_extra_charges WHERE user_id=? AND idempotency_key=?').bind(me.id,idem).first().catch(()=>null);
     if(again&&again.applied===1&&again.room_id===roomId&&again.action===action)
      return json({ok:true,duplicate:true,price,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
     return json({ok:false,code:'insufficient_coins',error:'Nicht genug Coins oder geschütztes Mindestguthaben. Es wurde nichts abgebucht und nichts verlängert.',wallet:await loadWallet(env,me.id,me)},402);
    }
    await liveAlert(env,roomId,'time','⏰ Zeitmacher: +10 Sekunden Battle!');
    return json({ok:true,price,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
   }
   const oldRaw=await liveExtrasRaw(env,roomId);let cur={};try{cur=JSON.parse(oldRaw)}catch(e){}
   if(action==='boost')cur.boost_until=new Date(now+30000).toISOString();
   if(action==='fog')cur.fog_until=new Date(now+30000).toISOString();
   if(action==='hammer')cur.hammer_until=new Date(now+5000).toISOString();
   const newRaw=JSON.stringify(cur);
   // Atomar: Claim nur bei Guthaben UND unveraendertem State, State-
   // Wechsel und Abbuchung nur mit Claim. Kein Effekt ohne Abbuchung,
   // keine Abbuchung ohne Effekt, kein Doppelkauf bei Retry/Race.
   const batch=await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO live_room_extras (room_id,state) VALUES (?,'{}')").bind(roomId),
    env.DB.prepare(`INSERT OR IGNORE INTO live_extra_charges (user_id,room_id,action,coins,idempotency_key,claim_token,applied)
      SELECT ?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins-?>=?)
        AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
      .bind(me.id,roomId,action,price,idem,claimToken,me.id,price,floor,roomId,oldRaw),
    env.DB.prepare('UPDATE live_extra_charges SET applied=2 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=0').bind(me.id,idem,claimToken),
    env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
      AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
      .bind(newRaw,roomId,oldRaw,me.id,idem,claimToken),
    env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
      AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
      .bind(price,me.id,me.id,idem,claimToken),
    env.DB.prepare('UPDATE live_extra_charges SET applied=1 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2').bind(me.id,idem,claimToken)
   ]);
   if(!batch[2].meta?.changes){
    const again=await env.DB.prepare('SELECT room_id,action,applied FROM live_extra_charges WHERE user_id=? AND idempotency_key=?').bind(me.id,idem).first().catch(()=>null);
    if(again&&again.applied===1&&again.room_id===roomId&&again.action===action)
     return json({ok:true,duplicate:true,price,multiplier:liveMultiplier(cur),wallet:await loadWallet(env,me.id,me)});
    const wallet=await loadWallet(env,me.id,me);
    if(Number(wallet.coins||0)-price<floor)
     return json({ok:false,code:'insufficient_coins',error:'Nicht genug Coins oder geschütztes Mindestguthaben. Es wurde nichts abgebucht.',wallet},402);
    return json({ok:false,code:'state_changed',error:'Live-Stand hat sich geändert – bitte nochmal tippen. Es wurde nichts abgebucht.',wallet},409);
   }
   if(action==='boost')await liveAlert(env,roomId,'boost','🧤 Boost-Handschuh: Punkte x2 für 30 Sekunden!');
   if(action==='fog')await liveAlert(env,roomId,'fog','🌫️ Nebel: Battle-Punkte sind 30 Sekunden versteckt!');
   if(action==='hammer')await liveAlert(env,roomId,'hammer','🔨 Hammer-Effekt!');
   return json({ok:true,price,multiplier:liveMultiplier(cur),wallet:await loadWallet(env,me.id,me)});
  }
  if(action==='extend'){if(!isHost)return json({ok:false,error:'Nur der Host verlängert.'},403);if(!battle)return json({ok:false,error:'Kein aktives Battle.'},409);await env.DB.prepare("UPDATE live_battles SET ends_at=datetime(COALESCE(ends_at,datetime('now')),'+30 seconds') WHERE id=?").bind(battle.id).run();await liveAlert(env,roomId,'time','⏳ Countdown um 30 Sekunden verlängert!');return json({ok:true})}
  if(action==='team'){const team=body.team==='B'?'B':'A';await env.DB.prepare('INSERT INTO live_team_members (room_id,user_id,team) VALUES (?,?,?) ON CONFLICT(room_id,user_id) DO UPDATE SET team=excluded.team').bind(roomId,me.id,team).run();return json({ok:true,team})}
  if(action==='guess_start'){if(!isHost)return json({ok:false,error:'Nur der Host startet das Ratespiel.'},403);const answer=String(body.answer||'').trim().toLowerCase().slice(0,60);if(!answer)return json({ok:false,error:'Antwort fehlt.'},400);st.guess={question:String(body.question||'Rate die Antwort!').slice(0,120),answer,guesses:0,winner:null};await saveLiveExtras(env,roomId,st);await liveAlert(env,roomId,'guess','🔎 Ratespiel: '+st.guess.question);return json({ok:true})}
  if(action==='guess'){if(!st.guess||st.guess.winner)return json({ok:false,error:'Kein offenes Ratespiel.'},409);st.guess.guesses=(st.guess.guesses||0)+1;const ok=String(body.answer||'').trim().toLowerCase()===st.guess.answer;if(ok){st.guess.winner=me.display_name||me.username;await liveAlert(env,roomId,'guess','🏆 '+(me.display_name||me.username)+' hat richtig geraten!')}await saveLiveExtras(env,roomId,st);return json({ok:true,correct:ok})}
  if(action==='treasure_create'||action==='treasure_refund'){
   if(!isHost)return json({ok:false,error:'Nur der Host erstellt eine Schatztruhe.'},403);
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   const oldRaw=await liveExtrasRaw(env,roomId);let cur={};try{cur=JSON.parse(oldRaw)}catch(e){}
   const floor=walletFloorFor(me).coins;
   // Snapshot 26: Nicht abgeholte Coins bleiben nicht ewig gesperrt.
   // 30 Minuten nach dem Oeffnen darf der Host den Rest zurueckholen
   // (treasure_refund) oder eine neue Truhe erstellen; der Rest wird
   // dann atomar mit verrechnet (Netto-Abbuchung, Floor gilt netto).
   const oldTreasure=cur.treasure&&Number(cur.treasure.remaining)>0?cur.treasure:null;
   const refundable=oldTreasure&&Date.parse(oldTreasure.opens_at||'')<now-30*60000
     ?Math.floor(Number(oldTreasure.remaining)):0;
   if(action==='treasure_refund'){
    if(!oldTreasure)return json({ok:false,error:'Keine Schatztruhe offen.'},409);
    if(!refundable)return json({ok:false,error:'Die Schatztruhe kann erst 30 Minuten nach dem Öffnen zurückgeholt werden.'},409);
    // Einmaliges Token im neuen State: parallele Refunds erzeugen
    // verschiedene newRaw, sonst koennte der Verlierer ueber den
    // identischen State des Gewinners ein zweites Mal gutschreiben.
    delete cur.treasure;cur.treasure_refund_token=randomToken().slice(0,16);const newRaw=JSON.stringify(cur);
    const batch=await env.DB.batch([
     env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?`).bind(newRaw,roomId,oldRaw),
     env.DB.prepare(`UPDATE wallets SET coins=coins+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
       AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`).bind(refundable,me.id,roomId,newRaw),
     env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body) SELECT ?,'treasure',?
       WHERE EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
       .bind(roomId,'🧰 Nicht abgeholte '+refundable+' Coins aus der Schatztruhe gehen an den Host zurück.',roomId,newRaw),
     // Snapshot 42: Refund als echte Buchung im Wallet-Verlauf.
     env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions(user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
       SELECT ?, 'live_treasure_refund', ?, 0, w.coins, w.diamonds, ?, '{}' FROM wallets w
       WHERE w.user_id=? AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
       .bind(me.id,refundable,'treasure-refund-'+cur.treasure_refund_token,me.id,roomId,newRaw)
    ]);
    if(!batch[0].meta?.changes)return json({ok:false,error:'Live-Stand hat sich geändert – bitte nochmal tippen. Es wurde nichts gutgeschrieben.'},409);
    return json({ok:true,refunded:refundable,wallet:await loadWallet(env,me.id,me)});
   }
   const coins=Math.max(10,Math.min(100000,Math.floor(Number(body.coins)||0)));
   if(oldTreasure&&!refundable)return json({ok:false,error:'Es ist noch eine Schatztruhe offen.'},409);
   cur.treasure={id:Date.now().toString(36)+randomToken().slice(0,6),coins,remaining:coins,claimed:0,opens_at:new Date(now+60000).toISOString()};
   const newRaw=JSON.stringify(cur),net=coins-refundable;
   // Atomar: State-CAS nur bei Guthaben fuer die Netto-Abbuchung
   // (neue Truhe minus Rueckerstattung der alten), Buchung nur mit
   // neuem State. Retry trifft auf die offene Truhe (409), bucht nie
   // doppelt.
   const batch=await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO live_room_extras (room_id,state) VALUES (?,'{}')").bind(roomId),
    env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
      AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins-?>=?)`).bind(newRaw,roomId,oldRaw,me.id,net,floor),
    env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
      AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`).bind(net,me.id,roomId,newRaw),
    env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body) SELECT ?,'treasure',?
      WHERE EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
      .bind(roomId,'🧰 Schatztruhe mit '+coins+' Coins vom Host – öffnet in 60 Sekunden!',roomId,newRaw),
    // Snapshot 42: Netto-Einsatz (neue Truhe minus Refund der alten)
    // als echte Buchung; bei Netto 0 keine Null-Buchung.
    env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions(user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
      SELECT ?, 'live_treasure_create', ?, 0, w.coins, w.diamonds, ?, ? FROM wallets w
      WHERE w.user_id=? AND ?<>0 AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
      .bind(me.id,-net,'treasure-create-'+cur.treasure.id,JSON.stringify({coins,refunded:refundable}),me.id,net,roomId,newRaw)
   ]);
   if(!batch[1].meta?.changes)return json({ok:false,error:'Nicht genug Coins oder geschütztes Mindestguthaben. Es wurde nichts abgebucht.',wallet:await loadWallet(env,me.id,me)},402);
   return json({ok:true,treasure:cur.treasure,refunded:refundable,wallet:await loadWallet(env,me.id,me)});
  }
  if(action==='treasure_claim'){
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   for(let attempt=0;attempt<5;attempt++){
    const oldRaw=await liveExtrasRaw(env,roomId);let cur={};try{cur=JSON.parse(oldRaw)}catch(e){}
    const t=cur.treasure;
    if(!t||t.remaining<=0)return json({ok:false,error:'Keine Schatztruhe offen.'},409);
    if(Date.parse(t.opens_at)>now)return json({ok:false,error:'Schatztruhe öffnet noch nicht.'},409);
    const already=await env.DB.prepare('SELECT coins,applied FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=?').bind(roomId,t.id,me.id).first().catch(()=>null);
    if(already?.applied===1)return json({ok:true,already:true,coins:already.coins});
    const share=Math.max(1,Math.min(t.remaining,Math.ceil(t.coins/10)));
    t.remaining-=share;t.claimed=(t.claimed||0)+1;const newRaw=JSON.stringify(cur);
    // Atomar: Claim 0->2 nur bei unveraendertem State, dann State-CAS,
    // Gutschrift nur mit Claim, dann applied=1. Kein Doppel-Claim.
    const batch=await env.DB.batch([
     env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(me.id),
     env.DB.prepare('INSERT OR IGNORE INTO live_treasure_claims (room_id,treasure_id,user_id,coins,applied) VALUES (?,?,?,?,0)').bind(roomId,t.id,me.id,share),
     env.DB.prepare(`UPDATE live_treasure_claims SET applied=2,coins=? WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=0
       AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`).bind(share,roomId,t.id,me.id,roomId,oldRaw),
     env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
       AND EXISTS(SELECT 1 FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=2)`)
       .bind(newRaw,roomId,oldRaw,roomId,t.id,me.id),
     env.DB.prepare(`UPDATE wallets SET coins=coins+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
       AND EXISTS(SELECT 1 FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=2)`)
       .bind(share,me.id,roomId,t.id,me.id),
     env.DB.prepare('UPDATE live_treasure_claims SET applied=1 WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=2').bind(roomId,t.id,me.id)
    ]);
    if(batch[2].meta?.changes){
     await liveAlert(env,roomId,'treasure','🪙 '+(me.display_name||me.username)+' bekommt '+share+' Coins aus der Schatztruhe!');
     return json({ok:true,coins:share,wallet:await loadWallet(env,me.id,me)});
    }
    const again=await env.DB.prepare('SELECT coins,applied FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=?').bind(roomId,t.id,me.id).first().catch(()=>null);
    if(again?.applied===1)return json({ok:true,already:true,coins:again.coins});
    // State hat sich geaendert (anderer Claim zuerst): neu lesen und erneut versuchen.
   }
   return json({ok:false,error:'Schatztruhe gerade stark gefragt – bitte nochmal tippen.'},409);
  }
  if(action==='gift_poll'){if(!isHost)return json({ok:false,error:'Nur der Host startet die Geschenk-Abstimmung.'},403);const opts=(Array.isArray(body.options)?body.options:[]).map(x=>String(x).slice(0,60)).filter(x=>LIVE_GIFT_PRICES[x]).slice(0,4);if(opts.length<2)return json({ok:false,error:'Mindestens 2 echte Live-Geschenke wählen.'},400);await env.DB.prepare("UPDATE live_polls SET status='closed' WHERE room_id=? AND status='open'").bind(roomId).run();const r=await env.DB.prepare("INSERT INTO live_polls (room_id,question,options,kind) VALUES (?,?,?,'gift')").bind(roomId,String(body.question||'Welches Geschenk gewinnt?').slice(0,120),JSON.stringify(opts)).run();await liveAlert(env,roomId,'poll','🎁 Geschenk-Abstimmung läuft: '+opts.join(' gegen '));return json({ok:true,poll_id:r.meta?.last_row_id})}
  if(action==='wish_create'||action==='wish_fulfill'||action==='wish_close'||action==='play_join'||action==='play_leave'||action==='play_invite'||action==='play_decline'||action==='victory_task'||action==='victory_task_response'){
   await ensureSearchBuildTables(env);
   if(action==='wish_create'){
    if(!isHost)return json({ok:false,error:'Nur der Host legt Zuschauer-Wünsche an.'},403);
    const label=cleanText(body.label,80),giftName=String(body.gift_name||'');
    if(!label||!LIVE_GIFT_PRICES[giftName])return json({ok:false,error:'Bitte Wunsch und ein echtes Live-Geschenk wählen.'},400);
    const c=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_wishes WHERE room_id=? AND status='open'").bind(roomId).first();
    if(Number(c?.c||0)>=6)return json({ok:false,error:'Höchstens 6 offene Wünsche gleichzeitig. Erfülle oder schließe zuerst einen.'},409);
    const r=await env.DB.prepare('INSERT INTO live_wishes (room_id,host_id,label,gift_name) VALUES (?,?,?,?)').bind(roomId,me.id,label,giftName).run();
    await liveAlert(env,roomId,'wish','💜 Neuer Zuschauer-Wunsch: '+label+' (Geschenk: '+giftName+')');
    return json({ok:true,wish_id:r.meta?.last_row_id});
   }
   if(action==='wish_fulfill'||action==='wish_close'){
    if(!isHost)return json({ok:false,error:'Nur der Host entscheidet über Wünsche.'},403);
    const wish=await env.DB.prepare('SELECT * FROM live_wishes WHERE id=? AND room_id=?').bind(Number(body.wish_id),roomId).first();
    if(!wish)return json({ok:false,error:'Wunsch nicht gefunden.'},404);
    if(action==='wish_fulfill'){
     await env.DB.prepare("UPDATE live_wishes SET status='fulfilled',fulfilled_at=CURRENT_TIMESTAMP WHERE id=?").bind(wish.id).run();
     await liveAlert(env,roomId,'wish','✅ Wunsch erfüllt: '+wish.label);
     return json({ok:true,fulfilled:true});
    }
    await env.DB.prepare("UPDATE live_wishes SET status='closed' WHERE id=?").bind(wish.id).run();
    return json({ok:true,closed:true});
   }
   if(action==='play_join'){
    if(isHost)return json({ok:false,error:'Du bist der Host.'},400);
    if(part.role==='guest')return json({ok:false,error:'Du bist schon Gast im Live.'},409);
    await env.DB.prepare("INSERT INTO live_play_queue (room_id,user_id,status) VALUES (?,?,'waiting') ON CONFLICT(room_id,user_id) DO UPDATE SET status='waiting',created_at=CURRENT_TIMESTAMP").bind(roomId,me.id).run();
    return json({ok:true,status:'waiting',message:'Du stehst auf der Mitspielen-Warteliste.'});
   }
   if(action==='play_leave'){
    await env.DB.prepare('DELETE FROM live_play_queue WHERE room_id=? AND user_id=?').bind(roomId,me.id).run();
    return json({ok:true,left:true});
   }
   if(action==='play_invite'||action==='play_decline'){
    if(!isHost)return json({ok:false,error:'Nur der Host holt Personen von der Warteliste.'},403);
    const uid=Number(body.user_id);
    const queued=await env.DB.prepare("SELECT * FROM live_play_queue WHERE room_id=? AND user_id=? AND status IN ('waiting','invited')").bind(roomId,uid).first();
    if(!queued)return json({ok:false,error:'Person steht nicht auf der Warteliste.'},404);
    if(action==='play_decline'){
     await env.DB.prepare("UPDATE live_play_queue SET status='declined' WHERE room_id=? AND user_id=?").bind(roomId,uid).run();
     return json({ok:true,declined:true});
    }
    const guests=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND last_seen_at>datetime('now','-45 seconds')").bind(roomId).first();
    if(Number(guests?.c||0)>=19)return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt (maximal 20 Personen mit Host).'},409);
    await env.DB.batch([
     env.DB.prepare("UPDATE live_play_queue SET status='invited' WHERE room_id=? AND user_id=?").bind(roomId,uid),
     env.DB.prepare("INSERT INTO live_guest_requests (room_id,user_id,status) VALUES (?,?,'approved') ON CONFLICT(room_id,user_id) DO UPDATE SET status='approved'").bind(roomId,uid)
    ]);
    await liveAlert(env,roomId,'play','🎮 Der Host holt eine Person von der Warteliste als Gast dazu.');
    return json({ok:true,invited:true,message:'Eingeladen. Die Person kann jetzt ihre Gast-Kamera einschalten.'});
   }
   if(action==='victory_task'||action==='victory_task_response'){
    const b=await env.DB.prepare("SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status='active' AND ends_at<=datetime('now') AND ends_at>datetime('now','-3 minutes') ORDER BY id DESC LIMIT 1").bind(roomId,roomId).first();
    if(!b)return json({ok:false,error:'Gerade läuft keine Siegesrunde.'},409);
    const sc=await env.DB.prepare('SELECT room_id,COALESCE(SUM(points),0) points FROM live_battle_scores WHERE battle_id=? GROUP BY room_id').bind(b.id).all();
    const scoreFor=id=>Number((sc.results||[]).find(x=>x.room_id===id)?.points||0);
    const otherId=b.room_id===roomId?b.opponent_room_id:b.room_id;
    const iWon=scoreFor(roomId)>scoreFor(otherId);
    if(action==='victory_task'){
     if(!isHost||!iWon)return json({ok:false,error:'Nur der Gewinner-Host darf eine freiwillige Aufgabe vorschlagen.'},403);
     const task=cleanText(body.task,120);
     if(!task)return json({ok:false,error:'Bitte eine leichte, freiwillige Aufgabe eingeben.'},400);
     st.victory_task=task;st.victory_task_response=null;await saveLiveExtras(env,roomId,st);
     await liveAlert(env,otherId,'battle','🏆 Siegesrunde-Aufgabe (freiwillig): '+task);
     return json({ok:true,task});
    }
    if(!isHost||iWon)return json({ok:false,error:'Nur der andere Host antwortet auf die Aufgabe.'},403);
    const response=body.response==='accept'?'accept':'decline';
    st.victory_task_response=response;await saveLiveExtras(env,roomId,st);
    return json({ok:true,response,message:response==='accept'?'Aufgabe angenommen. Viel Spaß!':'Aufgabe abgelehnt – alles gut, sie ist freiwillig.'});
   }
  }
  return json({ok:false,error:'Live-Funktion nicht gefunden.'},404);
 }
 if(request.method==='POST'&&path==='live/membership'){
  {const rl=await liveRate(env,me,'membership',20);if(rl)return rl}
  const kind=body.kind==='subscription'?'subscription':'fanclub';
  if(isHost)return json({ok:false,error:'Eigenes Live.'},400);
  await ensureSearchBuildTables(env);
  if(body.action==='cancel'){
   if(kind==='fanclub'){
    const r=await env.DB.prepare('DELETE FROM live_memberships WHERE host_id=? AND user_id=? AND kind=?').bind(room.host_id,me.id,kind).run();
    return json({ok:true,cancelled:!!r.meta?.changes,message:'Fanclub-Mitgliedschaft beendet.'});
   }
   const r=await env.DB.prepare(`UPDATE live_memberships SET cancelled_at=COALESCE(cancelled_at,CURRENT_TIMESTAMP) WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')`).bind(room.host_id,me.id).run();
   if(!r.meta?.changes)return json({ok:false,error:'Kein aktives Abo gefunden.'},404);
   return json({ok:true,cancelled:true,message:'Abo gekündigt. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'});
  }
  if(kind==='subscription'){
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   const price=500,floor=walletFloorFor(me).coins,diamonds=Math.round(price*0.745*100)/100;
   const existing=await env.DB.prepare("SELECT 1 x FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')").bind(room.host_id,me.id).first();
   if(existing){await env.DB.prepare('UPDATE live_memberships SET cancelled_at=NULL WHERE host_id=? AND user_id=? AND kind=?').bind(room.host_id,me.id,'subscription').run().catch(()=>{});return json({ok:true,already:true})}
   // Atomar: Mitgliedschaft mit einmaligem Zahlungs-Token nur bei Guthaben
   // und ohne aktives Abo anlegen/verlaengern; Abbuchung, Host-Gutschrift
   // und Kaufbeleg nur mit diesem Token. Parallele Klicks buchen einmal.
   const token=randomToken();
   const batch=await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(room.host_id),
    env.DB.prepare(`INSERT INTO live_memberships (host_id,user_id,kind,expires_at,cancelled_at,payment_token)
      SELECT ?,?,'subscription',datetime('now','+30 days'),NULL,?
      WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins-?>=?)
      ON CONFLICT(host_id,user_id,kind) DO UPDATE SET expires_at=excluded.expires_at,cancelled_at=NULL,payment_token=excluded.payment_token
      WHERE live_memberships.expires_at IS NULL OR live_memberships.expires_at<=datetime('now')`)
      .bind(room.host_id,me.id,token,me.id,price,floor),
    env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
      AND EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(price,me.id,room.host_id,me.id,token),
    env.DB.prepare(`UPDATE wallets SET diamonds=diamonds+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
      AND EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(diamonds,room.host_id,room.host_id,me.id,token),
    env.DB.prepare(`INSERT OR IGNORE INTO shop_purchases (user_id,item_id,category,pay_currency,price_amount,grant_type,grant_amount,idempotency_key,applied)
      SELECT ?,'live_subscription','subscription','coins',?,'entitlement',1,?,1
      WHERE EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(me.id,price,'live-sub-'+token,room.host_id,me.id,token),
    // Snapshot 42: Host-Gutschrift als echte Buchung (Kaeufer hat den
    // shop_purchases-Beleg, der Host hatte bisher keine Zeile).
    env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions(user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
      SELECT ?, 'live_subscription_received', 0, ?, w.coins, w.diamonds, ?, '{}' FROM wallets w
      WHERE w.user_id=? AND EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(room.host_id,diamonds,'live-sub-host-'+token,room.host_id,room.host_id,me.id,token)
   ]);
   if(!batch[1].meta?.changes){
    const again=await env.DB.prepare("SELECT 1 x FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')").bind(room.host_id,me.id).first();
    if(again)return json({ok:true,already:true});
    return json({ok:false,error:'Nicht genug Coins oder geschütztes Mindestguthaben. Es wurde nichts abgebucht.'},402);
   }
   return json({ok:true,kind});
  }
  await env.DB.prepare(`INSERT INTO live_memberships (host_id,user_id,kind,expires_at) VALUES (?,?,?,CASE WHEN ?='subscription' THEN datetime('now','+30 days') ELSE NULL END)
   ON CONFLICT(host_id,user_id,kind) DO UPDATE SET expires_at=excluded.expires_at`).bind(room.host_id,me.id,kind,kind).run();
  return json({ok:true,kind});
 }
 return json({ok:false,error:'Live-Aktion nicht gefunden.'},404);
}

async function handleApiRequest(context){
 const {request,env}=context;const url=new URL(request.url);
 // Snapshot 49: doppelte Slashes/Trailing-Slash wie im Router
 // normalisieren, sonst 404 fuer /api//live bzw. /api/live/.
 const path=url.pathname.replace(/^\/api\/?/,'').replace(/\/{2,}/g,'/').replace(/^\/+|\/+$/g,'');
 // Snapshot 49: ehrlich 413 statt still {} bei Riesen-Body (Apple-
 // Callback ist ein Formular des Anbieters, kein JSON von uns).
 if(request.method!=='GET'&&!(request.method==='POST'&&path==='auth/social/callback/apple')
    &&Number(request.headers.get('content-length')||0)>MAX_BODY_BYTES)
   return json({ok:false,code:'body_too_large',error:'Anfrage zu groß.'},413);
 // Alte Echtgeld-/Payout-Routen bleiben blockiert. Der neue Shop verkauft
 // nur mit vorhandenem Coins-/Diamanten-Guthaben ueber /shop/purchase;
 // Echtgeld-Aufladung ist bis PayPal/Stripe-Webhooks ehrlich deaktiviert.
 const SHOP_ROUTES=new Set(['create-paypal-order','paypal-return','create-checkout-session','stripe-webhook','request-payout','admin/payouts']);
 if(SHOP_ROUTES.has(path))return json({ok:false,code:'topup_not_activated',error:'Echtgeld-Aufladung ist noch nicht aktiviert. Kaufen geht aktuell mit Coins oder Diamanten im Shop.'},410);
 if(request.method!=='GET'&&!(request.method==='POST'&&path==='auth/social/callback/apple')&&!csrfOk(request,url))return json({ok:false,error:'Ungültige Herkunft'},403);
 // location-info braucht keine DB: nur die eigene Cloudflare-Stadt des Aufrufers.
 if(request.method==='GET'&&path==='location-info'){const city=serverCity(request);return json(city?{ok:true,city,city_detected:true}:{ok:true,city:null,city_detected:false,message:CITY_UNDETECTED_ERROR})}
 if(request.method==='GET'&&path==='auth/social/config'){return json({ok:true,providers:socialConfig(env)})}
 if(request.method==='POST'&&path==='auth/social/start'&&!env.DB){const body=await safeBody(request);const provider=socialProvider(body.provider);if(!provider)return json({ok:false,code:'social_provider_unknown',error:'Dieses Netzwerk ist nicht vorgesehen.'},400);if(!socialEnabled(env,body.provider))return json({ok:false,code:'social_not_activated',error:`${provider.label}-Anmeldung ist noch nicht aktiviert. Es fehlen die echten OAuth-Zugangsdaten des Betreibers.`},503);return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503)}
 if((request.method==='GET'||request.method==='POST')&&path.startsWith('auth/social/callback/')&&!env.DB){const providerId=path.slice('auth/social/callback/'.length);if(!socialProvider(providerId)||!socialEnabled(env,providerId))return socialRedirect(env,url,'not-activated',providerId);return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503)}
 if(!env.DB)return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503);
 try{
  await ensureSearchBuildTables(env);
  if(request.method==='GET'&&(path===''||path==='health')){return json({ok:true,app:'Flivanto',database:'connected',shop_enabled:true,topup_enabled:false,effects_enabled:true,gift_sending_enabled:false,live_enabled:true,live_gift_sending_enabled:true,gifts_live_only:true,visibility_requests_enabled:VISIBILITY_REQUESTS_ENABLED,live_effects_enabled:true,video_boost_enabled:true,upload_enabled:UPLOAD_ENABLED,media_storage:false,email_verification:emailConfigured(env),social_login:socialConfig(env).filter(p=>p.enabled).map(p=>p.id)})}
  if(request.method==='GET'&&path==='profiles'){return json({ok:false,error:'Bitte Dating-Entdecken verwenden'},410)}
  if(request.method==='GET'&&path==='me'){
    // Altbestand ohne gueltiges Geburtsdatum ist nicht eingeloggt
    // (Runde 20): requireAdult statt requireUser, sonst bekaeme eine
    // alte Session weiter E-Mail/Stadt/Daten ueber selfUser.
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:true,user:selfUser(auth.user)});
  }
  {const sb=await handleSearchBuild(request,env,url,path);if(sb)return sb}
  if(request.method==='POST'&&path==='auth/social/start'){return await handleSocialStart(request,env,url)}
  if((request.method==='GET'||request.method==='POST')&&path.startsWith('auth/social/callback/')){return await handleSocialCallback(request,env,url,path.slice('auth/social/callback/'.length))}
  if(request.method==='GET'&&path==='auth/social/pending'){return await handleSocialPending(request,env,url)}
  if(request.method==='POST'&&path==='auth/social/complete'){return await handleSocialComplete(request,env,url)}
  if(request.method==='POST'&&path==='auth/social/unlink'){return await handleSocialUnlink(request,env,url)}

  if(path==='me/profile'){
    // Eigenes Profil echt laden/speichern (Runde 15). Identitaet nur aus
    // der Session; CSRF greift global fuer Nicht-GET. Antwort enthaelt
    // immer die kanonisch gespeicherten Werte aus der DB.
    if(request.method!=='GET'&&request.method!=='PATCH')
      return json({ok:false,code:'method_not_allowed',error:'Diese Aktion ist für das Profil nicht erlaubt.'},405);
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureDatingTables(env);
    const me=auth.user.id;
    if(request.method==='GET'){
      const loaded=await loadOwnProfile(env,me);
      if(!loaded)return json({ok:false,error:'Profil nicht gefunden'},404);
      return json({ok:true,profile:profileEditView(loaded.u,loaded.p)});
    }
    if(!await rateLimit(env,me,'profile_edit',20,'minute'))
      return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.'},429);
    const parsed=await readProfileJson(request);if(parsed.error)return parsed.error;
    const loaded=await loadOwnProfile(env,me);
    if(!loaded)return json({ok:false,error:'Profil nicht gefunden'},404);
    const checked=validateProfilePatch(parsed.body,{
      display_name:loaded.u.display_name,bio:loaded.u.bio||null,
      interests:loaded.p.interests||null,gender:loaded.p.gender||null,
      dating_visible:hasDatingProfile(loaded.p)&&hasDatingLocation(loaded.p)&&!!loaded.p.dating_visible,dating_profile_created:hasDatingProfile(loaded.p),has_dating_location:hasDatingLocation(loaded.p),
      show_city:isOptIn(loaded.p.show_city),
      show_distance:isOptIn(loaded.p.show_distance),
      avatar_url:safeStoredAvatarUrl(loaded.u.avatar_url),
      dating_suspended:!!loaded.p.dating_suspended},url);
    if(checked.error)return checked.error; // atomar: bei Fehler wird NICHTS gespeichert
    const n=checked.next;
    const batchResults=await env.DB.batch([
      env.DB.prepare('UPDATE users SET display_name=?,bio=?,avatar_url=? WHERE id=?')
        .bind(n.display_name,n.bio,n.avatar_url,me),
      env.DB.prepare(`INSERT INTO profiles (user_id,interests,gender,dating_visible,show_city,show_distance,last_active_at)
          VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET interests=excluded.interests,
            gender=excluded.gender,dating_visible=excluded.dating_visible,
            show_city=excluded.show_city,show_distance=excluded.show_distance,
            last_active_at=CURRENT_TIMESTAMP`)
        .bind(me,n.interests,n.gender,n.dating_visible?1:0,n.show_city?1:0,n.show_distance?1:0),
      // Dating aus = Matches/Chats sofort aufloesen (auch Altbestand,
      // falls Dating schon aus war und noch aktive Matches existieren).
      ...(n.dating_visible?[]:[dissolveMatchesStmt(env,me)]),
    ]);
    const matchesDissolved=n.dating_visible?0:((batchResults[2]&&batchResults[2].meta&&batchResults[2].meta.changes)||0);
    // Alt-Felder synchron halten, damit kein Leser (app.js-Fallback)
    // einen veralteten Stadt-/Distanz-Stand sieht.
    try{await env.DB.prepare('UPDATE users SET show_city=?,show_distance=? WHERE id=?').bind(n.show_city?1:0,n.show_distance?1:0,me).run()}catch(e){}
    const after=await loadOwnProfile(env,me);
    if(!after)return json({ok:false,error:'Profil konnte nicht erneut geladen werden'},500);
    return json({ok:true,profile:profileEditView(after.u,after.p),matches_dissolved:matchesDissolved});
  }
  if(request.method==='GET'&&path==='feed'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);await ensureSearchBuildTables(env);
    const meId=auth.user.id;
    const tab=['following'].includes(String(url.searchParams.get('tab')||''))?'following':'foryou';
    const wantedId=Number(url.searchParams.get('video_id')||0);
    let extra='',extraBinds=[];
    if(Number.isSafeInteger(wantedId)&&wantedId>0){extra=' AND v.id=?';extraBinds=[wantedId]}
    else if(tab==='following'){extra=' AND EXISTS(SELECT 1 FROM follows ff WHERE ff.follower_id=? AND ff.following_id=v.user_id)';extraBinds=[meId]}
    else{extra=` AND NOT EXISTS(SELECT 1 FROM feed_feedback fb WHERE fb.user_id=? AND fb.creator_id=v.user_id AND v.user_id<>? AND (fb.kind='hide_creator' OR (fb.kind='not_interested' AND fb.created_at>datetime('now','-30 days'))))`;extraBinds=[meId,meId]}
    const realVideos=await videoCardRows(env,meId,`${visibleVideoWhere()} AND COALESCE(v.moderation_status,'visible')='visible'${extra}`,[meId,meId,meId,meId,meId,meId,meId,...extraBinds],`v.created_at DESC`);
    realVideos.sort((a,b)=>Number(b.video_boost)-Number(a.video_boost));
    const videos=realVideos.slice(0,30);
    return json({ok:true,tab,videos,empty_reason:videos.length?null:(tab==='following'?'following_empty':'no_videos')});
  }
  if(path==='me/bubble-design'||path==='me/message-bubble-design'){
    // Eigenes Nachrichtenblasen-Design fuer alle Chats (Snapshot 22).
    // Nur Session-Identitaet, 18+ wie ueberall; CSRF greift global.
    // Speichern wirkt nur auf danach gesendete Nachrichten (Snapshot
    // an der Nachricht), alte Nachrichten bleiben unveraendert.
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureBubbleDesignColumns(env);const me=auth.user.id;
    if(request.method==='GET')return json({ok:true,...await bubbleDesignView(env,me)});
    if(request.method!=='PUT'&&request.method!=='PATCH'&&request.method!=='POST')
      return json({ok:false,code:'method_not_allowed',error:'Diese Aktion ist für das Nachrichtenblasen-Design nicht erlaubt.'},405);
    if(!await rateLimit(env,me,'bubble_design',20,'minute'))
      return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.'},429);
    const body=await safeBody(request);
    if(!body||typeof body!=='object'||Array.isArray(body))
      return json({ok:false,code:'bubble_design_invalid',error:'Bitte ein gültiges Nachrichtenblasen-Design wählen.'},400);
    const input=Object.prototype.hasOwnProperty.call(body,'bubble_design')?body.bubble_design
      :Object.prototype.hasOwnProperty.call(body,'design')?body.design:body;
    const checked=normalizeBubbleDesign(input);
    if(!checked.ok)return json({ok:false,code:'bubble_design_invalid',error:checked.error},400);
    const stored=checked.design?JSON.stringify(checked.design):null;
    // Design + Gueltig-ab atomar in einem UPDATE: Nachrichten vor diesem
    // Zeitpunkt tragen ihre alte Kopie, danach gesendete die neue.
    await env.DB.prepare("UPDATE users SET bubble_design=?,bubble_design_valid_from=CURRENT_TIMESTAMP WHERE id=?").bind(stored,me).run();
    return json({ok:true,...await bubbleDesignView(env,me)});
  }
  if(path==='me/visibility'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);const me=auth.user.id;
    if(request.method==='GET'){const r=await env.DB.prepare('SELECT account_visibility FROM profiles WHERE user_id=?').bind(me).first();let v=r?.account_visibility;if(!v){try{const u=await env.DB.prepare('SELECT visibility FROM users WHERE id=?').bind(me).first();if(['public','followers','private'].includes(u?.visibility))v=u.visibility}catch(e){}}return json({ok:true,account_visibility:v||'public',visibility_requests_enabled:true})}
    if(request.method!=='PATCH'&&request.method!=='POST')return json({ok:false,error:'Methode nicht erlaubt'},405);
    const body=await safeBody(request);const v=body.account_visibility;
    if(!['public','followers','private'].includes(v))return json({ok:false,error:'Bitte öffentlich, nur Follower oder privat wählen.'},400);
    await env.DB.prepare(`INSERT INTO profiles (user_id,account_visibility,last_active_at) VALUES (?,?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET account_visibility=excluded.account_visibility,last_active_at=CURRENT_TIMESTAMP`).bind(me,v).run();
    try{await env.DB.prepare('UPDATE users SET visibility=? WHERE id=?').bind(v,me).run()}catch(e){}
    if(v==='public'){const reqs=await env.DB.prepare("SELECT requester_id FROM follow_requests WHERE target_id=? AND status='pending'").bind(me).all();for(const r of reqs.results||[])await env.DB.prepare('INSERT OR IGNORE INTO follows (follower_id,following_id) VALUES (?,?)').bind(r.requester_id,me).run();await env.DB.prepare('DELETE FROM follow_requests WHERE target_id=?').bind(me).run()}
    return json({ok:true,account_visibility:v,visibility_requests_enabled:true});
  }
  if(path==='follow-requests'||path.startsWith('follow-requests/')){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);const me=auth.user.id;
    if(request.method==='GET'){
      const incoming=await env.DB.prepare(`SELECT fr.requester_id AS user_id,u.username,u.display_name,u.avatar_url,fr.created_at FROM follow_requests fr JOIN users u ON u.id=fr.requester_id WHERE fr.target_id=? AND fr.status='pending' AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME.replaceAll('u.id','fr.requester_id')} ORDER BY fr.created_at DESC LIMIT 100`).bind(me,me,me).all();
      const outgoing=await env.DB.prepare(`SELECT fr.target_id AS user_id,u.username,u.display_name,u.avatar_url,fr.created_at FROM follow_requests fr JOIN users u ON u.id=fr.target_id WHERE fr.requester_id=? AND fr.status='pending' AND ${eligibleTarget('u')} ORDER BY fr.created_at DESC LIMIT 100`).bind(me).all();
      const reqMap=rows=>(rows.results||[]).map(x=>({...x,avatar_url:safeStoredAvatarUrl(x.avatar_url)}));
      return json({ok:true,incoming:reqMap(incoming),outgoing:reqMap(outgoing)});
    }
    if(request.method!=='POST')return json({ok:false,error:'Methode nicht erlaubt'},405);
    const body=await safeBody(request);const other=body.user_id,action=body.action;
    if(!Number.isSafeInteger(other)||other<1||other===me||!['accept','decline','cancel'].includes(action))return json({ok:false,error:'Ungültige Follow-Anfrage.'},400);
    if(action==='cancel'){await env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(me,other).run();return json({ok:true,cancelled:true})}
    const req=await env.DB.prepare("SELECT requester_id FROM follow_requests WHERE requester_id=? AND target_id=? AND status='pending'").bind(other,me).first();
    if(!req)return json({ok:false,error:'Follow-Anfrage nicht gefunden.'},404);
    if(action==='accept')await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO follows (follower_id,following_id) VALUES (?,?)').bind(other,me),env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(other,me)]);
    else await env.DB.prepare("UPDATE follow_requests SET status='declined',decided_at=CURRENT_TIMESTAMP WHERE requester_id=? AND target_id=?").bind(other,me).run();
    return json({ok:true,action});
  }
  if(request.method==='GET'&&path==='friends'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);const me=auth.user.id;
    const following=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,EXISTS(SELECT 1 FROM follows b WHERE b.follower_id=u.id AND b.following_id=?) AS mutual FROM follows f JOIN users u ON u.id=f.following_id WHERE f.follower_id=? AND ${eligibleTarget('u')} ORDER BY u.display_name LIMIT 200`).bind(me,me).all();
    const followers=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,EXISTS(SELECT 1 FROM follows b WHERE b.follower_id=? AND b.following_id=u.id) AS mutual FROM follows f JOIN users u ON u.id=f.follower_id WHERE f.following_id=? AND ${eligibleTarget('u')} ORDER BY u.display_name LIMIT 200`).bind(me,me).all();
    const map=rows=>(rows.results||[]).map(x=>({...x,avatar_url:safeStoredAvatarUrl(x.avatar_url),mutual:!!x.mutual}));
    return json({ok:true,following:map(following),followers:map(followers),friends:map(following).filter(x=>x.mutual)});
  }
  if(request.method==='GET'&&path==='me/activity'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);await ensureShopTables(env);await ensureSearchBuildTables(env);const me=auth.user.id;const items=[];
    const typeFilter=String(url.searchParams.get('type')||'all');
    const follows=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,f.created_at FROM follows f JOIN users u ON u.id=f.follower_id WHERE f.following_id=? AND ${eligibleTarget('u')} ORDER BY f.created_at DESC LIMIT 30`).bind(me).all();
    for(const x of follows.results||[])items.push({type:'follow',user_id:x.user_id,username:x.username,display_name:x.display_name,avatar_url:safeStoredAvatarUrl(x.avatar_url),text:(x.display_name||x.username)+' folgt dir jetzt.',created_at:x.created_at});
    const likes=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,v.id AS video_id,v.title,vl.created_at FROM video_likes vl JOIN videos v ON v.id=vl.video_id JOIN users u ON u.id=vl.user_id WHERE v.user_id=? AND vl.user_id<>? AND ${eligibleTarget('u')} ORDER BY vl.created_at DESC LIMIT 30`).bind(me,me).all().catch(()=>({results:[]}));
    for(const x of likes.results||[])items.push({type:'like',user_id:x.user_id,username:x.username,display_name:x.display_name,avatar_url:safeStoredAvatarUrl(x.avatar_url),video_id:x.video_id,text:(x.display_name||x.username)+' hat dein Video gelikt.',created_at:x.created_at});
    const comments=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,v.id AS video_id,c.body,c.created_at FROM comments c JOIN videos v ON v.id=c.video_id JOIN users u ON u.id=c.user_id WHERE v.user_id=? AND c.user_id<>? AND ${eligibleTarget('u')} ORDER BY c.created_at DESC LIMIT 30`).bind(me,me).all().catch(()=>({results:[]}));
    for(const x of comments.results||[])items.push({type:'comment',user_id:x.user_id,username:x.username,display_name:x.display_name,avatar_url:safeStoredAvatarUrl(x.avatar_url),video_id:x.video_id,text:(x.display_name||x.username)+' hat kommentiert: '+String(x.body||'').slice(0,120),created_at:x.created_at});
    const gifts=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,g.item_id,g.created_at FROM gift_events g JOIN users u ON u.id=g.sender_id WHERE g.receiver_id=? AND g.applied=1 AND ${eligibleTarget('u')} ORDER BY g.created_at DESC LIMIT 30`).bind(me).all().catch(()=>({results:[]}));
    for(const x of gifts.results||[])items.push({type:'gift',user_id:x.user_id,username:x.username,display_name:x.display_name,avatar_url:safeStoredAvatarUrl(x.avatar_url),text:(x.display_name||x.username)+' hat dir ein Geschenk im Live gesendet.',created_at:x.created_at});
    const reposts=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,v.id AS video_id,rp.created_at FROM video_reposts rp JOIN videos v ON v.id=rp.video_id JOIN users u ON u.id=rp.user_id WHERE v.user_id=? AND rp.user_id<>? AND ${eligibleTarget('u')} ORDER BY rp.created_at DESC LIMIT 30`).bind(me,me).all().catch(()=>({results:[]}));
    for(const x of reposts.results||[])items.push({type:'repost',user_id:x.user_id,username:x.username,display_name:x.display_name,avatar_url:safeStoredAvatarUrl(x.avatar_url),video_id:x.video_id,text:(x.display_name||x.username)+' hat dein Video empfohlen.',created_at:x.created_at});
    const reqs=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,fr.created_at FROM follow_requests fr JOIN users u ON u.id=fr.requester_id WHERE fr.target_id=? AND fr.status='pending' AND ${eligibleTarget('u')} ORDER BY fr.created_at DESC LIMIT 30`).bind(me).all().catch(()=>({results:[]}));
    for(const x of reqs.results||[])items.push({type:'follow_request',user_id:x.user_id,username:x.username,display_name:x.display_name,avatar_url:safeStoredAvatarUrl(x.avatar_url),text:(x.display_name||x.username)+' möchte dir folgen.',created_at:x.created_at});
    items.sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
    const readRow=await env.DB.prepare('SELECT activity_read_at FROM profiles WHERE user_id=?').bind(me).first().catch(()=>null);
    const readAt=readRow?.activity_read_at||null;
    const unread=readAt?items.filter(x=>String(x.created_at||'')>String(readAt)).length:items.length;
    const filtered=typeFilter==='all'?items:items.filter(x=>x.type===typeFilter||(typeFilter==='follow'&&x.type==='follow_request'));
    return json({ok:true,activity:filtered.slice(0,100),unread,read_at:readAt});
  }
  if(request.method==='GET'&&path==='me/videos'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);
    await ensureSearchBuildTables(env);const rows=await env.DB.prepare(`SELECT id,title,description,video_url,thumbnail_url,views,visibility,moderation_status,created_at,pinned_at FROM videos WHERE user_id=? ORDER BY CASE WHEN pinned_at IS NULL THEN 1 ELSE 0 END,pinned_at DESC,created_at DESC LIMIT 100`).bind(auth.user.id).all();
    return json({ok:true,videos:(rows.results||[]).map(v=>({...v,pinned:!!v.pinned_at}))});
  }
  if(request.method==='POST'&&path==='videos/view'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;const body=await safeBody(request);const videoId=body.video_id;
    if(!Number.isSafeInteger(videoId)||videoId<1||!(await visibleRealVideo(env,auth.user.id,videoId)))return json({ok:false,error:'Video nicht gefunden'},404);
    await ensureStudioTables(env);await env.DB.batch([env.DB.prepare('UPDATE videos SET views=views+1 WHERE id=?').bind(videoId),env.DB.prepare('INSERT INTO video_view_events (video_id,viewer_id) VALUES (?,?)').bind(videoId,auth.user.id)]);
    const r=await env.DB.prepare('SELECT views FROM videos WHERE id=?').bind(videoId).first();return json({ok:true,views:Number(r?.views||0)});
  }
  if(path==='live'||path.startsWith('live/'))return handleLive(request,env,url,path);
  if(request.method==='GET'&&path==='search'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);const me=auth.user.id;
    const q=String(url.searchParams.get('q')||'').trim().slice(0,80);if(q.length<2)return json({ok:true,users:[],videos:[],results:[],empty_reason:'query_too_short'});
    const like='%'+q.replace(/[%_\\]/g,'\\$&').toLowerCase()+'%';
    const users=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,COALESCE(p.account_visibility,'public') AS account_visibility,EXISTS(SELECT 1 FROM follows f WHERE f.follower_id=? AND f.following_id=u.id) AS following_by_me,EXISTS(SELECT 1 FROM follow_requests fr WHERE fr.requester_id=? AND fr.target_id=u.id AND fr.status='pending') AS requested_by_me FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE u.id<>? AND ${eligibleTarget('u')} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME} AND (lower(u.username) LIKE ? ESCAPE '\\' OR lower(u.display_name) LIKE ? ESCAPE '\\') ORDER BY u.display_name LIMIT 30`).bind(me,me,me,me,me,like,like).all();
    const videos=await env.DB.prepare(`SELECT v.id,v.title,v.description,v.video_url,v.thumbnail_url,v.views,v.created_at,u.id AS user_id,u.username,u.display_name FROM videos v JOIN users u ON u.id=v.user_id LEFT JOIN profiles p ON p.user_id=u.id WHERE ${visibleVideoWhere()} AND COALESCE(v.moderation_status,'visible')='visible' AND (lower(COALESCE(v.title,'')) LIKE ? ESCAPE '\\' OR lower(COALESCE(v.description,'')) LIKE ? ESCAPE '\\' OR lower(u.username) LIKE ? ESCAPE '\\') ORDER BY v.created_at DESC LIMIT 30`).bind(me,me,me,me,me,me,me,like,like,like).all();
    const userList=(users.results||[]).map(x=>({...x,avatar_url:safeStoredAvatarUrl(x.avatar_url),following_by_me:!!x.following_by_me,requested_by_me:!!x.requested_by_me}));
    return json({ok:true,users:userList,videos:videos.results||[],results:[...userList,...(videos.results||[])],empty_reason:(userList.length||videos.results?.length)?null:'no_results'});
  }
  if(request.method==='GET'&&path==='wallet'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:true,...await loadWallet(env,auth.user.id,auth.user),shop_enabled:true,topup_enabled:false,effects_enabled:true,gift_sending_enabled:false,live_effects_enabled:true,video_boost_enabled:true,inventory:await loadInventory(env,auth.user.id),...await loadWalletTransactions(env,auth.user.id)});
  }
  if(request.method==='GET'&&path==='shop/catalog'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:true,effects_enabled:true,gift_sending_enabled:false,live_effects_enabled:true,video_boost_enabled:true,categories:SHOP_CATEGORIES,items:SHOP_CATALOG.map(shopItemView),
      wallet:await loadWallet(env,auth.user.id,auth.user),inventory:await loadInventory(env,auth.user.id),
      topup:{enabled:false,providers:[{id:'paypal',label:'PayPal',enabled:false},{id:'stripe',label:'Karte / Apple Pay / Google Pay',enabled:false}],
      packs:TOPUP_PACKS,message:'Aufladung mit echtem Geld ist noch nicht aktiviert, bis PayPal/Stripe echt verbunden sind. Kaufen geht jetzt mit Coins oder Diamanten.'}});
  }
  if(request.method==='POST'&&path==='shop/purchase'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return await handleShopPurchase(request,env,auth.user);
  }
  if(request.method==='POST'&&path==='shop/topup'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:false,code:'topup_not_activated',error:'Aufladung mit echtem Geld ist noch nicht aktiviert, bis PayPal/Stripe echt verbunden sind. Es wurde nichts abgebucht und nichts gutgeschrieben.'},503);
  }
  if(request.method==='POST'&&(path==='gifts/send'||path==='send-gift')){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return await handleGiftSend(request,env,auth.user);
  }
  if(request.method==='GET'&&path==='gifts/received'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return await handleGiftsReceived(env,auth.user);
  }
  if(request.method==='GET'&&path==='studio'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureStudioTables(env);
    const joined=await env.DB.prepare('SELECT kind FROM studio_interests WHERE user_id=?').bind(auth.user.id).all().catch(()=>({results:[]}));
    return json({ok:true,current:await studioPeriod(env,auth.user.id,7,0),previous:await studioPeriod(env,auth.user.id,14,7),joined:(joined.results||[]).map(x=>x.kind),creator_shop_enabled:false,marketplace_enabled:false,payout_enabled:false});
  }
  if(request.method==='POST'&&path==='studio/join'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;const body=await safeBody(request);
    const kinds=['creator_shop','marketplace','start_week','friendly_community'];if(!kinds.includes(body.kind))return json({ok:false,error:'Unbekannte Teilnahme'},400);
    await ensureStudioTables(env);await env.DB.prepare('INSERT OR IGNORE INTO studio_interests (user_id,kind) VALUES (?,?)').bind(auth.user.id,body.kind).run();
    return json({ok:true,kind:body.kind,joined:true,enabled:false});
  }
  if(request.method==='GET'&&path==='me/stats'){
    // Eigene Statistiken (Runde 13): Identitaet nur aus der Session,
    // kein user_id/creator_id-Parameter (keine Fremdabfrage). Echte
    // COUNT(*)-Werte; eine echte 0 bleibt 0, Fehler sind keine Nullen.
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);
    const me=auth.user.id;
    const row=await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM follows f JOIN users fu ON fu.id=f.following_id WHERE f.follower_id=? AND ${eligibleTarget('fu')}) AS following,
      (SELECT COUNT(*) FROM follows f JOIN users fu ON fu.id=f.follower_id WHERE f.following_id=? AND ${eligibleTarget('fu')}) AS followers,
      (SELECT COUNT(*) FROM video_likes vl JOIN videos v ON v.id=vl.video_id JOIN users lu ON lu.id=vl.user_id WHERE v.user_id=? AND ${eligibleTarget('lu')}) AS likes_received,
      (SELECT COUNT(*) FROM comments c JOIN videos v ON v.id=c.video_id JOIN users cu ON cu.id=c.user_id WHERE v.user_id=? AND ${eligibleTarget('cu')}) AS comments_received,
      (SELECT COUNT(*) FROM videos WHERE user_id=?) AS videos_count`).bind(me,me,me,me,me).first();
    return json({ok:true,stats:{following:row?.following||0,followers:row?.followers||0,
      likes_received:row?.likes_received||0,comments_received:row?.comments_received||0,
      videos_count:row?.videos_count||0}});
  }
  if(request.method==='GET'&&path==='videos/config'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:true,upload_enabled:UPLOAD_ENABLED,reason:'media_storage_not_configured',message:UPLOAD_DISABLED_ERROR});
  }
  if(request.method!=='GET'&&(path==='videos'||path.startsWith('videos/')||path==='upload')){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:false,code:'upload_disabled',error:UPLOAD_DISABLED_ERROR},503);
  }
  if(request.method==='GET'&&path.startsWith('media/')){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:false,error:'Video nicht gefunden'},404);
  }
  if(request.method==='POST'&&path==='resend-verification'){
    const body=await safeBody(request);const email=normalizeEmail(body.email);
    // Immer generisch antworten, keine Enumeration.
    try{
      if(email){
        await env.DB.prepare('CREATE TABLE IF NOT EXISTS registration_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,email TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
        const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
        const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,email).first();
        if(!attempts||attempts.count<5){
          await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,email).run();
          const user=await env.DB.prepare('SELECT id,display_name,email,email_verified_at FROM users WHERE lower(email)=?').bind(email).first();
          if(user&&!user.email_verified_at){
            await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
            await env.DB.prepare("UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL").bind(user.id).run();
            const token=randomToken();
            await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(user.id,await sha256(token)).run();
            await sendVerificationEmail(env,user.email,user.display_name,`${emailLinkOrigin(env,url)}/api/verify-email?token=${token}`);
          }
        }
      }
    }catch(e){}
    return json({ok:true,message:'Wenn ein unverifiziertes Konto mit dieser E-Mail-Adresse existiert, senden wir eine neue Bestätigungs-E-Mail. Bitte prüfe auch deinen Spam-Ordner.'},202);
  }
  if(request.method==='POST'&&path==='logout'){
    const token=sessionToken(request);
    if(token){await ensureSessionsTable(env);await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(token)).run()}
    return json({ok:true},200,{'set-cookie':sessionClearCookie(url)});
  }
  if(request.method==='POST'&&path==='logout-all'){
    const auth=await requireUser(request,env);if(auth.error)return auth.error;
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(auth.user.id).run();
    return json({ok:true},200,{'set-cookie':sessionClearCookie(url)});
  }
  if(request.method==='POST'&&path==='register'){
    const body=await safeBody(request);
    // body.city wird bewusst ignoriert (nicht Pflichtfeld, keine Quelle):
    // die Stadt kommt unten nur aus serverCity(request) / Cloudflare.
    const username=normalizeUsername(body.username);
    const displayName=normalizeDisplayName(body.display_name);
    const email=normalizeEmail(body.email);
    if(!username||!displayName||!email||!body.password||!body.birthdate)return json({ok:false,error:'Benutzername, Name, E-Mail, Geburtstag und Passwort sind Pflicht'},400);
    const birthdateCheck=validateRegistrationBirthdate(body.birthdate);
    if(!birthdateCheck.ok)return json({ok:false,error:birthdateCheck.error,code:birthdateCheck.code},birthdateCheck.status);
    if(!isValidUsername(username))return json({ok:false,code:'username_invalid',error:'Benutzername: bitte 3 bis 30 Zeichen, nur Buchstaben, Zahlen, Punkt, Unterstrich oder Bindestrich (keine Leerzeichen).'},400);
    if(!isValidEmail(email))return json({ok:false,code:'email_invalid',error:'Bitte eine gültige E-Mail-Adresse eingeben.'},400);
    if(typeof body.display_name==='string'&&body.display_name.trim().length>50)return json({ok:false,code:'display_name_invalid',error:'Anzeigename: bitte höchstens 50 Zeichen.'},400);
    if(typeof body.password!=='string'||body.password.length<8)return json({ok:false,error:'Passwort muss mindestens 8 Zeichen haben'},400);
    if(body.website)return json({ok:false,error:'Registrierung abgelehnt'},400);
    if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
    if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
    const city=serverCity(request);
    if(!city)return json({ok:false,error:CITY_UNDETECTED_ERROR,code:'city_not_detected'},503);
    const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
    const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,email).first();
    if(attempts.count>=5)return json({ok:false,error:'Zu viele Versuche. Bitte später erneut versuchen.'},429);
    await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,email).run();
    // Ein Konto pro Person (Benutzername/E-Mail eindeutig), nicht pro
    // Geraet: Registrierung/Anmeldung auf mehreren Geraeten erlaubt.
    const existingUser=await env.DB.prepare('SELECT id FROM users WHERE lower(username)=? OR lower(email)=?').bind(username,email).first();
    if(existingUser)return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
    await ensureDatingTables(env); // Profil-Spalten mit show_city/show_distance Default 0
    const passwordHash=await hashPassword(body.password);
    let result;
    try{
      result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,bio,city,birthdate) VALUES (?,?,?,?,?,?,?)').bind(username,displayName,email,passwordHash,cleanText(body.bio,200)||null,city,birthdateCheck.birthdate).run();
    }catch(e){
      if(e&&/unique|constraint/i.test(String(e.message||e)))return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
      throw e;
    }
    const userId=result.meta.last_row_id;const token=randomToken();const tokenHash=await sha256(token);
    try{
      // Profil, Wallet und Token atomar in einem Batch. Schlaegt er
      // fehl, wird das gerade erstellte, noch unverifizierte Konto
      // unten entfernt, damit Username/E-Mail nicht durch eine Waise
      // blockiert bleiben.
      await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(userId),
        env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId),
        env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,tokenHash)
      ]);
    }catch(e){
      try{await env.DB.prepare('DELETE FROM users WHERE id=? AND email_verified_at IS NULL').bind(userId).run()}catch(_e){}
      if(e&&/unique|constraint/i.test(String(e.message||e)))return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
      throw e;
    }
    const link=`${emailLinkOrigin(env,url)}/api/verify-email?token=${token}`;
    const sent=await sendVerificationEmail(env,email,displayName,link);
    return json({ok:true,id:userId,city,email_sent:sent,message:sent?'Bitte prüfe dein E-Mail-Postfach und klicke auf den Bestätigungslink. Keine Mail bekommen? Im Anmeldebereich kannst du sie erneut senden lassen.':'Konto erstellt, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte lasse sie dir im Anmeldebereich erneut senden.'},201);
  }
  if(request.method==='GET'&&path==='verify-email'){
    // Nur Zwischenseite, NICHTS aendern, kein DB-Lookup (Scanner/Prefetch).
    // Die Seite bestaetigt automatisch per POST (jedes Geraet).
    const token=url.searchParams.get('token')||'';
    if(!/^[a-f0-9]{64}$/.test(token))
      return html('<h1>Link ungültig oder abgelaufen</h1><p>Bitte melde dich an oder fordere im Anmeldebereich eine neue Bestätigungs-E-Mail an.</p>',400);
    return verifyEmailPage(token);
  }
  if(request.method==='POST'&&path==='verify-email'){
    // Bestaetigung auf jedem Geraet (Mehrgeraete-Anmeldung): Mail-
    // Besitz ist der Beweis, keine Geraete-ID noetig, keine Bindung.
    // Gesperrt/Alter ausserhalb 18-120 (Berlin): Token verbraucht,
    // keine Verifizierung, keine Session. Bestehende Sessions auf
    // anderen Geraeten bleiben gueltig.
    const body=await safeBody(request);
    const token=typeof body.token==='string'?body.token:'';
    const invalid=()=>json({ok:false,code:'verify_invalid',error:'Dieser Link ist ungültig, abgelaufen oder wurde schon benutzt. Falls du dich schon registriert hast, melde dich einfach an – oder lasse dir im Anmeldebereich eine neue Bestätigungs-E-Mail senden.'},400);
    if(!/^[a-f0-9]{64}$/.test(token))return invalid();
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    const row=await env.DB.prepare("SELECT t.id,t.user_id,u.is_banned,u.birthdate FROM email_verification_tokens t JOIN users u ON u.id=t.user_id WHERE t.token_hash=? AND t.used_at IS NULL AND t.expires_at>datetime('now')").bind(await sha256(token)).first();
    if(!row)return invalid();
    // Token atomar beanspruchen: genau ein Erfolg, kein Replay.
    const claim=await env.DB.prepare("UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=? AND used_at IS NULL AND expires_at>datetime('now')").bind(row.id).run();
    if(!claim.meta||!claim.meta.changes)return invalid();
    if(row.is_banned)
      return json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt. Es wurde keine Anmeldung erstellt.'},403);
    const age=ageFromBirthdate(row.birthdate);
    if(age===null||age<18)
      return json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Es wurde keine Anmeldung erstellt.'},403);
    await env.DB.prepare("UPDATE users SET email_verified_at=COALESCE(email_verified_at,CURRENT_TIMESTAMP) WHERE id=?").bind(row.user_id).run();
    // Frische Session fuer dieses Geraet; andere Sessions bleiben.
    await ensureSessionsTable(env);
    const sessionTokenValue=await createSession(env,row.user_id,request);
    return json({ok:true,verified:true,session:true,redirect:'/?verified=1'},200,{'set-cookie':sessionSetCookie(url,sessionTokenValue)});
  }
  if(request.method==='POST'&&path==='login'){
    const body=await safeBody(request);
    if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    const loginIpHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');const login=typeof body.login==='string'?body.login.trim().toLowerCase():'';const loginHash=await sha256(login);
    const loginAttempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM login_attempts WHERE (ip_hash=? OR login_hash=?) AND created_at>datetime('now','-15 minutes')").bind(loginIpHash,loginHash).first();
    if(loginAttempts&&loginAttempts.count>=10)return json({ok:false,error:'Zu viele Login-Versuche. Bitte später erneut versuchen.'},429,{'retry-after':'900'});
    await env.DB.prepare('INSERT INTO login_attempts (ip_hash,login_hash) VALUES (?,?)').bind(loginIpHash,loginHash).run();
    // Login darf Benutzername ODER E-Mail sein. Frontend sendet zusaetzlich
    // username/email getrennt, damit ein noch ausgefuelltes anderes Feld
    // (z. B. Benutzername aus der Registrierung) den Login mit E-Mail
    // nicht blockiert. Passwort entscheidet, welcher Kandidat passt.
    const loginCandidates=[...new Set([login,normalizeUsername(body.username),normalizeEmail(body.email)].filter(Boolean))];
    let user=null;
    for(const candidate of loginCandidates){
      // birthdate mitladen fuer den Altbestand-Alterscheck unten; fehlt
      // die Spalte in einer Uralt-DB, ist birthdate NULL und der Check
      // lehnt fail-closed ab statt mit 500 zu enden (wie getSessionUser).
      let found=null;
      try{found=await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned,birthdate,role FROM users WHERE lower(username)=? OR lower(email)=?').bind(candidate,candidate).first()}
      catch(e){found=await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned,NULL AS birthdate FROM users WHERE lower(username)=? OR lower(email)=?').bind(candidate,candidate).first()}
      if(found&&await checkPassword(body.password||'',found.password_hash)){user=found;break}
      if(found&&!user)user=found;
    }
    if(!user||!(await checkPassword(body.password||'',user.password_hash)))return json({ok:false,error:'Login oder Passwort falsch'},401);
    if(user.is_banned)return json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt'},403);
    if(!user.email_verified_at)return json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse. Keine Mail bekommen? Lasse dir unten eine neue Bestätigungs-E-Mail senden.'},403);
    // Altbestand (Runde 20): ohne gueltiges Geburtsdatum mit Alter 18-120
    // nach Europe/Berlin (fehlend/ungueltig/<18/>120/Zukunft) keine
    // Session. Steht bewusst nach Passwort/Sperre/Verifizierung
    // (falsches Passwort bleibt generisch 401, keine Enumeration).
    // Ein Geburtsdatum aus dem Request wird nie akzeptiert (nicht
    // aenderbar, keine Selbst-Reparatur); Meldung neutral ohne Grund.
    const loginAge=ageFromBirthdate(user.birthdate);
    if(loginAge===null||loginAge<18)
      return json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Mit diesem Konto ist keine Anmeldung möglich.'},403);
    // Mehrere Geraete erlaubt: keine Geraete-ID, keine Bindung,
    // keine Geraetewechsel-E-Mail. Jede Anmeldung bekommt eine eigene
    // Session (HttpOnly-Cookie), bestehende bleiben gueltig.
    const sessionTokenValue=await createSession(env,user.id,request);
    return json({ok:true,user:selfUser(user),session:{expires_in:SESSION_MAX_AGE}},200,{'set-cookie':sessionSetCookie(url,sessionTokenValue)});
  }
  if(request.method==='GET'&&path==='confirm-device-change'){
    // Alt-Link aus frueheren E-Mails: nichts aendern, keine Sessions
    // widerrufen, nur erklaeren, dass Anmeldung ueberall geht.
    return deviceChangeConfirmPage();
  }
  if(request.method==='POST'&&path==='confirm-device-change'){
    // Alt-Clients: ehrlich ok, aber keine Aenderung noetig.
    return json({ok:true,device_changed:false,sessions_revoked:false,code:'device_change_not_needed',message:'Kein Gerätewechsel mehr nötig: Anmeldung ist auf mehreren Geräten erlaubt, bestehende Anmeldungen bleiben gültig.'});
  }
  // /api/stats (Runde 13 entfernt): lieferte Zaehler fuer beliebige
  // creator_id/video_id und Fake-0 ohne Parameter. Eigene Zahlen gibt
  // es nur noch ueber /api/me/stats, Admin-Zahlen ueber /api/admin/stats.
  if(request.method==='POST'&&path==='follow'){
    // Actor: Session+verifiziert+nicht gesperrt+18-120 Berlin (auch Admin).
    // Ziel nur sichtbar/eligible/nicht blockiert, sonst generisch 404
    // (Phantom-IDs verraten nichts). Unfollow geht immer (Aufraeumen),
    // verraet aber keinen Zaehler fuer unsichtbare Ziele (null).
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    const me=auth.user;await ensureVisibilityColumns(env);
    const parsed=await readActionBody(request,'following_id',['follow','unfollow']);
    if(parsed.error)return parsed.error;
    const targetId=parsed.body.following_id;
    if(targetId===me.id&&parsed.body.action==='follow')
      return json({ok:false,code:'self_follow',error:'Du kannst dir nicht selbst folgen'},400);
    if(!await rateLimit(env,me.id,'follow',60,'minute'))
      return json({ok:false,code:'rate_limited',error:'Bitte kurz warten'},429);
    if(parsed.body.action==='unfollow'){
      await env.DB.batch([
        env.DB.prepare('DELETE FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,targetId),
        env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(me.id,targetId)]);
      const visible=targetId!==me.id&&await followableUser(env,me.id,targetId);
      return json({ok:true,following:false,
        followers:visible?await eligibleFollowerCount(env,targetId):null});
    }
    const target=await env.DB.prepare(`SELECT u.id,COALESCE(p.account_visibility,'public') AS account_visibility FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE u.id=? AND ${eligibleTarget('u')} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}`).bind(targetId,me.id,me.id).first();
    if(!target)return json({ok:false,code:'target_not_found',error:'Nutzer nicht gefunden'},404);
    if(target.account_visibility!=='public'){
      const already=await env.DB.prepare('SELECT 1 AS x FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,targetId).first();
      if(already)return json({ok:true,following:true,requested:false,followers:await eligibleFollowerCount(env,targetId)});
      await env.DB.prepare(`INSERT INTO follow_requests (requester_id,target_id,status,created_at,decided_at) VALUES (?,?,'pending',CURRENT_TIMESTAMP,NULL) ON CONFLICT(requester_id,target_id) DO UPDATE SET status='pending',created_at=CURRENT_TIMESTAMP,decided_at=NULL WHERE follow_requests.status='declined' AND follow_requests.decided_at<=datetime('now','-7 days')`).bind(me.id,targetId).run();
      return json({ok:true,following:false,requested:true,followers:null,message:'Follow-Anfrage gesendet.'});
    }
    await env.DB.prepare(`INSERT OR IGNORE INTO follows (follower_id,following_id)
      SELECT ?,u.id FROM users u LEFT JOIN profiles p ON p.user_id=u.id
      WHERE u.id=? AND ${followableWhere()}`).bind(me.id,targetId,me.id,me.id).run();
    if(!await followableUser(env,me.id,targetId))
      return json({ok:false,code:'target_not_found',error:'Nutzer nicht gefunden'},404);
    return json({ok:true,following:true,requested:false,followers:await eligibleFollowerCount(env,targetId)});
  }
  if(request.method==='POST'&&path==='like'){
    // Wie Follow; Video muss fuer mich sichtbar sein (visibleVideoWhere,
    // dieselbe Sichtbarkeit wie Feed/Kommentare). Selbst-Like bleibt
    // erlaubt (1 Like/Konto, idempotent, eigenes Video ist sichtbar).
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    const me=auth.user;await ensureVisibilityColumns(env);
    const parsed=await readActionBody(request,'video_id',['like','unlike']);
    if(parsed.error)return parsed.error;
    const videoId=parsed.body.video_id;
    if(!await rateLimit(env,me.id,'video_like',120,'minute'))
      return json({ok:false,code:'rate_limited',error:'Bitte kurz warten'},429);
    if(parsed.body.action==='unlike'){
      await env.DB.prepare('DELETE FROM video_likes WHERE user_id=? AND video_id=?')
        .bind(me.id,videoId).run();
      const visible=await visibleRealVideo(env,me.id,videoId);
      return json({ok:true,liked:false,
        likes:visible?await eligibleLikeCount(env,videoId):null});
    }
    if(!await visibleRealVideo(env,me.id,videoId))
      return json({ok:false,code:'video_not_found',error:'Video nicht gefunden'},404);
    await env.DB.prepare(`INSERT OR IGNORE INTO video_likes (user_id,video_id)
      SELECT ?,v.id FROM videos v JOIN users u ON u.id=v.user_id
      LEFT JOIN profiles p ON p.user_id=u.id
      WHERE v.id=? AND ${visibleVideoWhere()}`)
      .bind(me.id,videoId,me.id,me.id,me.id,me.id,me.id,me.id,me.id).run();
    if(!await visibleRealVideo(env,me.id,videoId))
      return json({ok:false,code:'video_not_found',error:'Video nicht gefunden'},404);
    return json({ok:true,liked:true,likes:await eligibleLikeCount(env,videoId)});
  }
  if(request.method==='GET'&&path==='comments'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    const rawVideoId=url.searchParams.get('video_id');const videoId=Number(rawVideoId);
    if(!rawVideoId||!Number.isInteger(videoId)||videoId<1)return json({ok:false,error:'Ungültiges Video'},400);
    if(!await visibleRealVideo(env,auth.user.id,videoId))return json({ok:false,error:'Video nicht gefunden'},404);
    const rows=await env.DB.prepare(`SELECT comments.id,comments.body,comments.created_at,users.id AS user_id,users.username,users.display_name FROM comments JOIN users ON users.id=comments.user_id WHERE comments.video_id=? AND COALESCE(comments.moderation_status,'visible')='visible' AND ${eligibleTarget('users')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=users.id) OR (bl.blocker_id=users.id AND bl.blocked_id=?)) ORDER BY comments.id DESC LIMIT 100`).bind(videoId,auth.user.id,auth.user.id).all();
    const commentEffects=await activeEffectsFor(env,(rows.results||[]).map(c=>c.user_id));
    return json({ok:true,comments:(rows.results||[]).map(c=>({id:c.id,body:c.body,created_at:c.created_at,user_id:c.user_id,username:c.username,display_name:c.display_name,...effectView(commentEffects.get(c.user_id))}))});
  }
  if(request.method==='POST'&&path==='comments'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    const body=await safeBody(request);const videoId=Number(body.video_id);
    if(!Number.isInteger(videoId)||videoId<1)return json({ok:false,error:'Ungültiges Video'},400);
    const text=typeof body.body==='string'?body.body.trim().slice(0,500):'';
    if(!text)return json({ok:false,error:'Kommentar fehlt'},400);
    if(!await visibleRealVideo(env,auth.user.id,videoId))return json({ok:false,error:'Video nicht gefunden'},404);
    const result=await env.DB.prepare('INSERT INTO comments (video_id,user_id,body) VALUES (?,?,?)').bind(videoId,auth.user.id,text).run();return json({ok:true,id:result.meta.last_row_id});
  }
  if(request.method==='POST'&&path==='location'){return json({ok:false,error:'Bitte den groben Dating-Standort verwenden'},410)}
  // --- Dating/Match/Chat-Routen (Runde 6) ---
  if(path.startsWith('dating/')||path==='inbox'||path==='messages'||path==='messages/read'||path==='block'||path==='unmatch'||path==='report'||path==='nearby'){
    await ensureDatingTables(env);await ensureBubbleDesignColumns(env);
    if(request.method==='GET'&&path==='dating/profile'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      const p=await myDatingProfile(env,auth.user.id);
      if(!hasDatingProfile(p)){
        // Nichts vom Dating zeigen: keine Altwerte, keine Profile, keine
        // Matches. Nur der Erstellen-Hinweis ist im Frontend sichtbar.
        return json({ok:true,profile:{profile_created:false,dating_visible:false,
          dating_suspended:!!p.dating_suspended,show_city:false,show_distance:false,
          city:p.own_city||null,has_location:false,photos:[]}});
      }
      const prefs=await getDatingPrefs(env,auth.user.id);
      return json({ok:true,profile:{profile_created:true,gender:p.gender||null,
        looking_for:p.looking_for||null,bio:p.dating_bio||null,photos:parseDatingPhotos(p.dating_photos),
        interests:p.interests||null,dating_visible:!!p.dating_visible,
        dating_suspended:!!p.dating_suspended,show_city:isOptIn(p.show_city),
        show_distance:isOptIn(p.show_distance),city:p.own_city||null,
        has_location:p.coarse_lat!==null&&p.coarse_lat!==undefined,
        preferences:{looking_for_gender:prefs.looking_for_gender,age_min:prefs.age_min,
          age_max:prefs.age_max,max_distance_km:prefs.max_distance_km,goal:prefs.goal||null}}});
    }
    if((request.method==='PUT'||request.method==='POST')&&path==='dating/profile'){
      // Dating-Profil entsteht nur durch ausdrueckliches Erstellen mit
      // eigenen Angaben. Registrierung/Profilzeile allein reicht nicht.
      // Stadt/Geburtstag sind keine Felder und werden nie uebernommen.
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const parsed=await readProfileJson(request);if(parsed.error)return parsed.error;
      const body=parsed.body;
      if(!body||typeof body!=='object'||Array.isArray(body))
        return json({ok:false,code:'body_invalid',error:'Ungültige Daten. Es wurde nichts gespeichert.'},400);
      const allowed=new Set(['gender','bio','photos','interests','looking_for','looking_for_gender','age_min','age_max','max_distance_km','dating_visible','show_city','show_distance']);
      const bad=Object.keys(body).find(k=>!allowed.has(k));
      if(bad)return json({ok:false,code:'field_not_editable',error:'„'+bad+'“ kann im Dating-Profil nicht geändert werden. Stadt und Geburtstag sind fest.'},400);
      const p=await myDatingProfile(env,me.id);
      const creating=!hasDatingProfile(p);
      // Kein Auto-Anlegen von Dating-Filtern vor dem Erstellen:
      const currentPrefs=creating
        ?{looking_for_gender:null,age_min:null,age_max:null,max_distance_km:null}
        :await getDatingPrefs(env,me.id);
      let gender=creating?null:(p.gender||null);
      if(body.gender!==undefined){gender=body.gender;
        if(gender!==null&&!['female','male','diverse'].includes(gender))
          return json({ok:false,code:'gender_invalid',error:'Bitte ein gültiges Geschlecht fürs Dating wählen.'},400)}
      for(const field of ['dating_visible','show_city','show_distance']){
        if(body[field]!==undefined&&typeof body[field]!=='boolean')
          return json({ok:false,code:field+'_invalid',error:'Sichtbarkeit muss an oder aus sein.'},400);
      }
      // Sichtbar nur mit ausdruecklichem Opt-in (dating_visible:true im
      // Erstellen-/Speichern-Schritt); ohne Angabe bleibt es beim
      // bisherigen Zustand, beim Erstellen also unsichtbar.
      let visible=creating?false:(body.dating_visible===undefined?!!p.dating_visible:body.dating_visible);
      if(visible&&p.account_visibility==='private')
        return json({ok:false,code:'dating_private_account',error:'Mit einem privaten Konto ist Dating nicht nutzbar.'},403);
      if(body.dating_visible===true&&p.dating_suspended)return json({ok:false,code:'dating_suspended',error:'Dein Dating ist gerade pausiert und kann nicht eingeschaltet werden. Bitte wende dich an den Support.'},403);
      let bio=creating?null:(p.dating_bio||null);
      if(body.bio!==undefined){
        if(body.bio!==null&&(typeof body.bio!=='string'||codePoints(body.bio.trim())>300||BIDI_OR_INVISIBLE.test(body.bio)))
          return json({ok:false,code:'bio_invalid',error:'Dating-Bio: bitte höchstens 300 Zeichen ohne versteckte Sonderzeichen.'},400);
        bio=body.bio===null?null:(cleanText(body.bio,300).replace(/\n{3,}/g,'\n\n')||null);
      }
      let photos=creating?[]:parseDatingPhotos(p.dating_photos);
      if(body.photos!==undefined){
        if(!Array.isArray(body.photos)||body.photos.length>6)
          return json({ok:false,code:'photos_invalid',error:'Fotos: höchstens 6 eigene Flivanto-Media-Pfade.'},400);
        photos=[];
        for(const photo of body.photos){const r=normalizeAvatarUrl(photo,url);
          if(!r.ok||!r.value)return json({ok:false,code:'photos_invalid',error:'Fotos: Nur eigene Flivanto-Media-Pfade (/api/media/…) sind erlaubt, keine fremden Links.'},400);
          if(!photos.includes(r.value))photos.push(r.value);}
      }
      let interests=creating?null:(p.interests||null);
      if(body.interests!==undefined){
        const r=normalizeInterests(body.interests);
        if(!r.ok)return json({ok:false,code:'interests_invalid',error:'Interessen: höchstens 10 Begriffe à 30 Zeichen, durch Komma getrennt (insgesamt 200 Zeichen).'},400);
        interests=r.value;
      }
      let lookingFor=creating?null:(p.looking_for||null);
      if(body.looking_for!==undefined){
        if(body.looking_for!==null&&(typeof body.looking_for!=='string'||codePoints(body.looking_for.trim())>60||BIDI_OR_INVISIBLE.test(body.looking_for)))
          return json({ok:false,code:'looking_for_invalid',error:'„Ich suche“: bitte höchstens 60 Zeichen ohne versteckte Sonderzeichen.'},400);
        lookingFor=body.looking_for===null?null:(cleanText(body.looking_for,60).replace(/\s+/g,' ')||null);
      }
      const lookingForGender=body.looking_for_gender===undefined?(creating?null:currentPrefs.looking_for_gender):body.looking_for_gender;
      if((creating||visible)&&!['female','male','diverse','all'].includes(lookingForGender))
        return json({ok:false,code:'looking_for_gender_invalid',error:'Bitte wählen, wen du suchst.'},400);
      const ageMin=body.age_min===undefined?(creating?null:currentPrefs.age_min):body.age_min;
      const ageMax=body.age_max===undefined?(creating?null:currentPrefs.age_max):body.age_max;
      if((creating||visible)&&(!Number.isSafeInteger(ageMin)||!Number.isSafeInteger(ageMax)||ageMin<18||ageMin>120||ageMax<18||ageMax>120||ageMax<ageMin))
        return json({ok:false,code:'age_range_invalid',error:'Alter bitte von 18 bis 120 Jahren angeben (von ≤ bis). Es wurde nichts gespeichert.'},400);
      const maxDistance=body.max_distance_km===undefined?(creating?null:currentPrefs.max_distance_km):body.max_distance_km;
      if((creating||visible)&&![0,5,10,25,50,100].includes(maxDistance))
        return json({ok:false,code:'distance_invalid',error:'Entfernung bitte 5, 10, 25, 50, 100 km oder überall wählen.'},400);
      // Pflichtfelder beim Erstellen und solange sichtbar; Deaktivieren
      // (dating_visible:false) geht immer, auch bei Altbestand-Luecken.
      if((creating||visible)&&(!gender||!bio||!interests||!lookingFor))
        return json({ok:false,code:'dating_profile_incomplete',error:'Bitte Dating-Profil vollständig ausfüllen: Geschlecht, Bio, Interessen und „Ich suche“. Fotos sind optional, solange der Upload nicht aktiviert ist.'},400);
      const nextShowCity=body.show_city===undefined?(creating?false:isOptIn(p.show_city)):body.show_city;
      const nextShowDistance=body.show_distance===undefined?(creating?false:isOptIn(p.show_distance)):body.show_distance;
      if(visible&&!(nextShowCity&&hasDatingLocation({...p,show_city:nextShowCity?1:0})))
        return datingLocationRequiredError();
      if(!nextShowCity)visible=false;
      // Bio-Moderation serverseitig (Snapshot 43), als letzte Pruefung
      // vor dem Schreiben: nur wenn die Bio in dieser Anfrage mitkommt
      // (Erstellen/Bearbeiten/Formular-Speichern), nicht beim blossen
      // Ein-/Ausschalten ohne Bio - Deaktivieren geht immer. Bei Block/
      // Verwarnung wird NICHTS gespeichert (kein Teil-Update).
      if(body.bio!==undefined&&bio){
        const bioError=await moderateDatingBio(env,me,bio);
        if(bioError)return bioError;
      }
      const batchResults=await env.DB.batch([
        env.DB.prepare(`UPDATE profiles SET gender=?,looking_for=?,dating_bio=?,dating_photos=?,interests=?,dating_visible=?,
          show_city=?,show_distance=?,dating_profile_created_at=COALESCE(dating_profile_created_at,CURRENT_TIMESTAMP),
          last_active_at=CURRENT_TIMESTAMP WHERE user_id=?`)
        .bind(gender,lookingFor,bio,JSON.stringify(photos),interests,visible?1:0,
          nextShowCity?1:0,nextShowDistance?1:0,
          me.id),
        env.DB.prepare(`INSERT INTO dating_preferences
          (user_id,looking_for_gender,age_min,age_max,max_distance_km,goal,updated_at)
          VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET looking_for_gender=excluded.looking_for_gender,
            age_min=excluded.age_min,age_max=excluded.age_max,
            max_distance_km=excluded.max_distance_km,goal=excluded.goal,updated_at=CURRENT_TIMESTAMP`)
        .bind(me.id,['female','male','diverse','all'].includes(lookingForGender)?lookingForGender:'all',
          Number.isSafeInteger(ageMin)&&ageMin>=18&&ageMin<=120?ageMin:18,
          Number.isSafeInteger(ageMax)&&ageMax>=18&&ageMax<=120?ageMax:120,
          [0,5,10,25,50,100].includes(maxDistance)?maxDistance:50,lookingFor),
        ...(visible?[]:[dissolveMatchesStmt(env,me.id)]),
      ]);
      const matchesDissolved=visible?0:((batchResults[2]&&batchResults[2].meta&&batchResults[2].meta.changes)||0);
      return json({ok:true,profile_created:true,created:creating,dating_visible:visible,matches_dissolved:matchesDissolved});
    }
    if(request.method==='DELETE'&&path==='dating/profile'){
      // Dating-Profil loeschen: danach ist Dating wieder komplett
      // gesperrt, bis der Nutzer es selbst neu erstellt. Matches/Chats
      // werden beendet (unmatched_at), Swipes/Filter/grober Standort und
      // Dating-Angaben geloescht. Blockierungen, Meldungen und eine
      // Dating-Pause (dating_suspended) bleiben bestehen (kein
      // Umgehen der Moderation durch Loeschen + Neuerstellen).
      // Geschlecht/Interessen bleiben im allgemeinen Profil erhalten.
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const p=await myDatingProfile(env,me.id);
      if(!hasDatingProfile(p))return datingProfileRequiredError();
      const batchResults=await env.DB.batch([
        dissolveMatchesStmt(env,me.id),
        env.DB.prepare('DELETE FROM swipes WHERE from_user_id=? OR to_user_id=?').bind(me.id,me.id),
        env.DB.prepare('DELETE FROM dating_preferences WHERE user_id=?').bind(me.id),
        env.DB.prepare(`UPDATE profiles SET dating_profile_created_at=NULL,dating_visible=0,
          looking_for=NULL,dating_bio=NULL,dating_photos=NULL,show_city=0,show_distance=0,
          coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL,
          last_active_at=CURRENT_TIMESTAMP WHERE user_id=?`).bind(me.id),
      ]);
      const matchesDissolved=(batchResults[0]&&batchResults[0].meta&&batchResults[0].meta.changes)||0;
      return json({ok:true,profile_created:false,dating_visible:false,matches_dissolved:matchesDissolved});
    }
    if(request.method==='GET'&&path==='dating/preferences'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      const prefs=await getDatingPrefs(env,auth.user.id);
      return json({ok:true,preferences:{looking_for_gender:prefs.looking_for_gender,age_min:prefs.age_min,
        age_max:prefs.age_max,max_distance_km:prefs.max_distance_km,goal:prefs.goal,interests:prefs.interests,
        smoking:prefs.smoking,alcohol:prefs.alcohol,children:prefs.children}});
    }
    if((request.method==='PUT'||request.method==='POST')&&path==='dating/preferences'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      const body=await safeBody(request);
      const gender=['female','male','diverse','all'].includes(body.looking_for_gender)?body.looking_for_gender:'all';
      // Altersfilter strikt 18-120: keine stille Kappung mehr (99 war die
      // alte Kappe), ungueltige Werte werden ehrlich abgelehnt.
      const ageMin=body.age_min===undefined?18:body.age_min;
      const ageMax=body.age_max===undefined?120:body.age_max;
      if(!Number.isSafeInteger(ageMin)||!Number.isSafeInteger(ageMax)
         ||ageMin<18||ageMin>120||ageMax<18||ageMax>120||ageMax<ageMin)
        return json({ok:false,code:'age_range_invalid',error:'Alter bitte von 18 bis 120 Jahren angeben (von ≤ bis). Es wurde nichts gespeichert.'},400);
      const dist=[0,5,10,25,50,100].includes(Number(body.max_distance_km))?Number(body.max_distance_km):50;
      await env.DB.prepare(`INSERT INTO dating_preferences
          (user_id,looking_for_gender,age_min,age_max,max_distance_km,goal,interests,smoking,alcohol,children,updated_at)
          VALUES (?,?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET looking_for_gender=excluded.looking_for_gender,
            age_min=excluded.age_min,age_max=excluded.age_max,max_distance_km=excluded.max_distance_km,
            goal=excluded.goal,interests=excluded.interests,smoking=excluded.smoking,
            alcohol=excluded.alcohol,children=excluded.children,updated_at=CURRENT_TIMESTAMP`)
        .bind(auth.user.id,gender,ageMin,ageMax,dist,
          cleanText(body.goal,60)||null,cleanText(body.interests,200)||null,
          cleanText(body.smoking,40)||null,cleanText(body.alcohol,40)||null,
          cleanText(body.children,40)||null).run();
      return json({ok:true,preferences:{age_min:ageMin,age_max:ageMax}});
    }
    if(request.method==='GET'&&path==='dating/discover'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'discover',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      await env.DB.prepare('UPDATE profiles SET last_active_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(me.id).run();
      const prefs=await getDatingPrefs(env,me.id);
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,CASE WHEN COALESCE(p.show_city,0)=1 THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
          p.gender,p.looking_for,p.dating_bio,p.dating_photos,p.interests,p.show_city,p.show_distance,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lat ELSE NULL END AS coarse_lat,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lon ELSE NULL END AS coarse_lon,p.last_active_at
        FROM users u JOIN profiles p ON p.user_id=u.id
        WHERE u.id<>? AND ${eligibleTarget()}
          AND p.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND p.dating_visible=1 AND COALESCE(p.dating_suspended,0)=0
          AND COALESCE(p.account_visibility,'public') IN ('public','followers')
          AND (?='all' OR p.gender=?)
          AND NOT EXISTS (SELECT 1 FROM swipes sw WHERE sw.from_user_id=? AND sw.to_user_id=u.id)
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(p.last_active_at,'') DESC,u.id DESC LIMIT 200`)
        .bind(me.id,prefs.looking_for_gender,prefs.looking_for_gender,me.id,me.id,me.id).all();
      const bucketRank=km=>km===null?9:km<7?0:km<17?1:km<37?2:km<75?3:4;
      const discoverEffects=await activeEffectsFor(env,[...results.map(r=>r.id),me.id]);
      for(const r of results){const e=discoverEffects.get(r.id);
        r.premium=!!(e&&e.premium);r.profile_effects=(e&&e.profile_effects)||[];
        r._boost=!!(e&&(e.profile_boost||e.dating_boost));}
      const myPremium=!!(discoverEffects.get(me.id)&&discoverEffects.get(me.id).premium);
      const cards=results.map(r=>datingCard(r,myProfile))
        .filter(c=>c.age!==null&&c.age>=prefs.age_min&&c.age<=prefs.age_max)
        .filter(c=>!(prefs.max_distance_km>0&&c._km!==null&&c._km>prefs.max_distance_km))
        .sort((a,b)=>bucketRank(a._km)-bucketRank(b._km)||(b._boost?1:0)-(a._boost?1:0))
        .slice(0,myPremium?50:20).map(({_km,_boost,...c})=>c);
      return json({ok:true,profiles:cards});
    }
    if(request.method==='POST'&&path==='dating/swipe'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);
      const toId=Number(body.to_user_id),liked=body.liked?1:0,superLike=liked&&body.super_like?1:0;
      if(!Number.isInteger(toId)||toId<1||toId===me.id)return json({ok:false,error:'Ungültiges Profil'},400);
      const prev=await env.DB.prepare('SELECT liked FROM swipes WHERE from_user_id=? AND to_user_id=?').bind(me.id,toId).first();
      if(prev&&prev.liked!==liked)return json({ok:false,error:'Deine Entscheidung steht schon'},409);
      if(!prev){
        if(!await rateLimit(env,me.id,'swipe',300,'day')||!await rateLimit(env,me.id,'swipe_min',60,'minute'))
          return json({ok:false,error:'Swipe-Limit erreicht. Bitte später erneut versuchen.'},429);
        if(liked&&!await rateLimit(env,me.id,'like',100,'day'))
          return json({ok:false,error:'Like-Limit für heute erreicht'},429);
        if(superLike&&!await rateLimit(env,me.id,'super_like',await hasActivePremium(env,me.id)?5:1,'day'))
          return json({ok:false,error:'Super-Herz-Limit für heute erreicht (ohne Premium 1, mit Premium 5 pro Tag)'},429);
        const ins=await env.DB.prepare(`INSERT INTO swipes (from_user_id,to_user_id,liked,super_like,updated_at)
          SELECT ?,u.id,?,?,CURRENT_TIMESTAMP FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND p.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND p.dating_visible=1 AND COALESCE(p.dating_suspended,0)=0
            AND COALESCE(p.account_visibility,'public') IN ('public','followers')
            AND ${eligibleTarget()} AND ${NO_BLOCK_WITH_ME}
          ON CONFLICT(from_user_id,to_user_id) DO NOTHING`)
          .bind(me.id,liked,superLike,toId,me.id,me.id).run();
        if(!ins.meta.changes)return json({ok:false,error:'Profil nicht verfügbar'},404);
      }
      let match=null;
      if(liked){
        const other=await env.DB.prepare(`SELECT u.id FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
            AND COALESCE(p.account_visibility,'public')<>'private'
            AND p.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND p.dating_visible=1`).bind(toId).first();
        if(other){
          const a=Math.min(me.id,toId),b=Math.max(me.id,toId);
          await env.DB.prepare(`INSERT INTO matches (user_a_id,user_b_id)
            SELECT ?,? WHERE EXISTS (SELECT 1 FROM swipes WHERE from_user_id=? AND to_user_id=? AND liked=1)
              AND EXISTS (SELECT 1 FROM profiles WHERE user_id=? AND dating_profile_created_at IS NOT NULL AND COALESCE(show_city,0)=1 AND coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL AND dating_visible=1 AND COALESCE(dating_suspended,0)=0 AND COALESCE(account_visibility,'public')<>'private')
              AND EXISTS (SELECT 1 FROM profiles WHERE user_id=? AND dating_profile_created_at IS NOT NULL AND COALESCE(show_city,0)=1 AND coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL AND dating_visible=1 AND COALESCE(dating_suspended,0)=0 AND COALESCE(account_visibility,'public')<>'private')
              AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE
                (bl.blocker_id=? AND bl.blocked_id=?) OR (bl.blocker_id=? AND bl.blocked_id=?))
            ON CONFLICT(user_a_id,user_b_id) DO NOTHING`)
            .bind(a,b,toId,me.id,me.id,toId,me.id,toId,toId,me.id).run();
          match=await env.DB.prepare('SELECT id FROM matches WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(a,b).first();
        }
      }
      return json({ok:true,matched:!!match,match_id:match?match.id:null});
    }
    if(request.method==='POST'&&path==='dating/location'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      const body=await safeBody(request);
      const lat=Number(body.latitude),lon=Number(body.longitude);
      if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat<-90||lat>90||lon<-180||lon>180)
        return json({ok:false,error:'Ungültiger Standort'},400);
      if(!await rateLimit(env,auth.user.id,'location',5,'day'))
        return json({ok:false,error:'Standort kann heute nicht öfter aktualisiert werden'},429);
      await myDatingProfile(env,auth.user.id);
      const clearExact=(datingProfileColumns.has('latitude')&&datingProfileColumns.has('longitude'))
        ?'latitude=NULL,longitude=NULL,':'';
      await env.DB.prepare(`UPDATE profiles SET coarse_lat=?,coarse_lon=?,${clearExact}location_updated_at=CURRENT_TIMESTAMP WHERE user_id=?`)
        .bind(coarseCoord(lat),coarseCoord(lon),auth.user.id).run();
      return json({ok:true});
    }
    if(request.method==='DELETE'&&path==='dating/location'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      await env.DB.batch([
        env.DB.prepare('UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL,show_city=0,show_distance=0,dating_visible=0 WHERE user_id=?').bind(auth.user.id),
        dissolveMatchesStmt(env,auth.user.id)]);
      return json({ok:true,dating_visible:false});
    }
    if(request.method==='GET'&&path==='nearby'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      const radius=[5,10,25,50,100].includes(Number(url.searchParams.get('radius')))?Number(url.searchParams.get('radius')):50;
      if(myProfile.coarse_lat===null||myProfile.coarse_lat===undefined||myProfile.coarse_lon===null||myProfile.coarse_lon===undefined)
        return json({ok:true,people:[],needs_location:true,hint:'Teile zuerst grob deinen Standort, um Leute in deiner Nähe zu sehen.'});
      // Snapshot 43 (KI2): Nearby wendet dieselben Dating-Praeferenzen
      // an wie Discover (gesuchtes Geschlecht + Alter) und zeigt keine
      // bereits geswipten Profile mehr. Der Radius-Parameter bleibt die
      // Entfernungsgrenze (max_distance_km gilt weiter nur in Discover).
      const prefs=await getDatingPrefs(env,me.id);
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,CASE WHEN COALESCE(p.show_city,0)=1 THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
          p.gender,p.looking_for,p.dating_bio,p.dating_photos,p.interests,p.show_city,p.show_distance,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lat ELSE NULL END AS coarse_lat,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lon ELSE NULL END AS coarse_lon,p.last_active_at
        FROM users u JOIN profiles p ON p.user_id=u.id
        WHERE u.id<>? AND ${eligibleTarget()}
          AND p.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND p.dating_visible=1 AND COALESCE(p.dating_suspended,0)=0
          AND COALESCE(p.account_visibility,'public') IN ('public','followers')
          AND (?='all' OR p.gender=?)
          AND NOT EXISTS (SELECT 1 FROM swipes sw WHERE sw.from_user_id=? AND sw.to_user_id=u.id)
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(p.last_active_at,'') DESC,u.id DESC LIMIT 200`)
        .bind(me.id,prefs.looking_for_gender,prefs.looking_for_gender,me.id,me.id,me.id).all();
      const nearbyEffects=await activeEffectsFor(env,results.map(r=>r.id));
      for(const r of results){const e=nearbyEffects.get(r.id);
        r.premium=!!(e&&e.premium);r.profile_effects=(e&&e.profile_effects)||[];
        r._boost=!!(e&&e.profile_boost);}
      const bucketRank=km=>km===null?9:km<7?0:km<17?1:km<37?2:km<75?3:4;
      const people=results.map(r=>datingCard(r,myProfile))
        .filter(c=>c.age!==null&&c.age>=prefs.age_min&&c.age<=prefs.age_max)
        .filter(c=>c._km!==null&&c._km<=radius)
        .sort((a,b)=>bucketRank(a._km)-bucketRank(b._km)||(b._boost?1:0)-(a._boost?1:0)||a._km-b._km)
        .slice(0,50).map(({_km,_boost,...c})=>c);
      return json({ok:true,people});
    }
    if(request.method==='GET'&&path==='inbox'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const {results}=await env.DB.prepare(`SELECT m.id AS match_id,m.created_at AS matched_at,
          u.id,u.username,u.display_name,u.avatar_url,
          (SELECT body FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_body,
          (SELECT created_at FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_at,
          (SELECT sender_id FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_sender_id,
          (SELECT bubble_design FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_bubble_design,
          (SELECT COUNT(*) FROM messages WHERE match_id=m.id AND receiver_id=? AND read_at IS NULL) AS unread
        FROM matches m
        JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
        LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN profiles mp ON mp.user_id=?
        WHERE (m.user_a_id=? OR m.user_b_id=?) AND m.unmatched_at IS NULL
          AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
          AND p.dating_profile_created_at IS NOT NULL AND mp.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND COALESCE(mp.show_city,0)=1 AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND mp.coarse_lat IS NOT NULL AND mp.coarse_lon IS NOT NULL AND COALESCE(p.dating_visible,0)=1 AND COALESCE(mp.dating_visible,0)=1
          AND COALESCE(p.account_visibility,'public')<>'private' AND COALESCE(mp.account_visibility,'public')<>'private'
          AND COALESCE(mp.dating_suspended,0)=0
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(last_at,m.created_at) DESC LIMIT 100`)
        .bind(me.id,me.id,me.id,me.id,me.id,me.id,me.id).all();
      const inboxEffects=await activeEffectsFor(env,results.map(r=>r.id));
      const conversations=results.map(r=>({match_id:r.match_id,matched_at:r.matched_at,
        user:{id:r.id,username:r.username,display_name:r.display_name,
          avatar_url:safeStoredAvatarUrl(r.avatar_url),...effectView(inboxEffects.get(r.id))},
        last_body:r.last_body,last_at:r.last_at,last_sender_id:r.last_sender_id??null,last_bubble_design:parseBubbleDesign(r.last_bubble_design),unread:r.unread}));
      return json({ok:true,conversations,unread_total:conversations.reduce((n,c)=>n+c.unread,0)});
    }
    if(request.method==='GET'&&path==='messages'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const matchId=Number(url.searchParams.get('match_id'));
      const match=await myActiveMatch(env,me.id,matchId);
      if(!match)return json({ok:false,error:'Chat nicht gefunden'},404);
      const beforeId=Number(url.searchParams.get('before_id'))||null;
      const {results}=await env.DB.prepare(`SELECT id,sender_id,body,created_at,read_at,bubble_design FROM messages
        WHERE match_id=? AND (? IS NULL OR id<?) ORDER BY id DESC LIMIT 50`)
        .bind(matchId,beforeId,beforeId).all();
      const messages=results.reverse().map(m=>({id:m.id,body:m.body,created_at:m.created_at,
        read_at:m.read_at,mine:m.sender_id===me.id,sender_id:m.sender_id,
        bubble_design:parseBubbleDesign(m.bubble_design)}));
      return json({ok:true,messages,other_user_id:match.other_id});
    }
    if(request.method==='POST'&&path==='messages'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);
      const matchId=Number(body.match_id);
      if(!Number.isInteger(matchId)||matchId<1)return json({ok:false,error:'Match fehlt. Chat ist nur nach einem Match möglich.'},400);
      const raw=typeof body.body==='string'?body.body:'';
      const text=raw.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,'').trim();
      if(!text||text.length>1000)return json({ok:false,error:'Nachricht ungültig (1 bis 1000 Zeichen)'},400);
      const clientMsgId=cleanText(body.client_msg_id,64)||null;
      if(clientMsgId){
        const dup=await env.DB.prepare('SELECT id,bubble_design FROM messages WHERE sender_id=? AND client_msg_id=?').bind(me.id,clientMsgId).first();
        if(dup)return json({ok:true,id:dup.id,duplicate:true,bubble_design:parseBubbleDesign(dup.bubble_design)});
      }
      if(!await rateLimit(env,me.id,'message',30,'minute')||!await rateLimit(env,me.id,'message_day',500,'day'))
        return json({ok:false,error:'Bitte kurz warten'},429);
      const r=await env.DB.prepare(`INSERT OR IGNORE INTO messages (match_id,sender_id,receiver_id,body,client_msg_id,bubble_design)
        SELECT m.id,?,CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END,?,?,(SELECT bubble_design FROM users WHERE id=?)
        FROM matches m
        JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
        LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN profiles mp ON mp.user_id=?
        WHERE m.id=? AND m.unmatched_at IS NULL AND (m.user_a_id=? OR m.user_b_id=?)
          AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
          AND p.dating_profile_created_at IS NOT NULL AND mp.dating_profile_created_at IS NOT NULL AND COALESCE(p.show_city,0)=1 AND COALESCE(mp.show_city,0)=1 AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND mp.coarse_lat IS NOT NULL AND mp.coarse_lon IS NOT NULL AND COALESCE(p.dating_visible,0)=1 AND COALESCE(mp.dating_visible,0)=1
          AND COALESCE(p.account_visibility,'public')<>'private' AND COALESCE(mp.account_visibility,'public')<>'private'
          AND COALESCE(mp.dating_suspended,0)=0
          AND ${NO_BLOCK_WITH_ME}`)
        .bind(me.id,me.id,text,clientMsgId,me.id,me.id,me.id,matchId,me.id,me.id,me.id,me.id).run();
      if(!r.meta.changes)return json({ok:false,error:'Ihr habt kein Match'},403);
      const saved=await env.DB.prepare('SELECT bubble_design FROM messages WHERE id=?').bind(r.meta.last_row_id).first().catch(()=>null);
      return json({ok:true,id:r.meta.last_row_id,bubble_design:parseBubbleDesign(saved?.bubble_design)},201);
    }
    if(request.method==='POST'&&path==='messages/read'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);const matchId=Number(body.match_id);
      const match=await myActiveMatch(env,me.id,matchId);
      if(!match)return json({ok:false,error:'Chat nicht gefunden'},404);
      await env.DB.prepare('UPDATE messages SET read_at=CURRENT_TIMESTAMP WHERE match_id=? AND receiver_id=? AND read_at IS NULL')
        .bind(matchId,me.id).run();
      return json({ok:true});
    }
    if(request.method==='POST'&&path==='block'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);const targetId=Number(body.target_user_id);
      if(!Number.isInteger(targetId)||targetId<1||targetId===me.id)return json({ok:false,error:'Ungültiger Nutzer'},400);
      const target=await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      const a=Math.min(me.id,targetId),b=Math.max(me.id,targetId);
      await ensureVisibilityColumns(env);
      await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)').bind(me.id,targetId),
        env.DB.prepare('UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=? WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(me.id,a,b),
        env.DB.prepare('DELETE FROM follows WHERE (follower_id=? AND following_id=?) OR (follower_id=? AND following_id=?)').bind(me.id,targetId,targetId,me.id),
        env.DB.prepare('DELETE FROM follow_requests WHERE (requester_id=? AND target_id=?) OR (requester_id=? AND target_id=?)').bind(me.id,targetId,targetId,me.id),
        env.DB.prepare('DELETE FROM video_likes WHERE (user_id=? AND video_id IN (SELECT id FROM videos WHERE user_id=?)) OR (user_id=? AND video_id IN (SELECT id FROM videos WHERE user_id=?))').bind(me.id,targetId,targetId,me.id)
      ]);
      return json({ok:true});
    }
    if(request.method==='DELETE'&&path==='block'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      const body=await safeBody(request);const targetId=Number(body.target_user_id);
      if(!Number.isInteger(targetId)||targetId<1)return json({ok:false,error:'Ungültiger Nutzer'},400);
      await env.DB.prepare('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?').bind(auth.user.id,targetId).run();
      return json({ok:true});
    }
    if(request.method==='POST'&&path==='unmatch'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);const matchId=Number(body.match_id);
      if(!Number.isInteger(matchId)||matchId<1)return json({ok:false,error:'Match fehlt'},400);
      const r=await env.DB.prepare(`UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=?
        WHERE id=? AND unmatched_at IS NULL AND (user_a_id=? OR user_b_id=?)`)
        .bind(me.id,matchId,me.id,me.id).run();
      if(!r.meta.changes)return json({ok:false,error:'Match nicht gefunden'},404);
      return json({ok:true});
    }
    if(request.method==='POST'&&path==='report'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);const targetId=Number(body.target_user_id);
      const context=['dating','chat','profile'].includes(body.context)?body.context:null;
      const reason=['spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other'].includes(body.reason)?body.reason:null;
      // Rate-Limit VOR jedem Ziel-/Nachrichten-/Dedupe-Lookup: auch
      // Probes auf nicht existierende IDs zaehlen mit (3/Minute, 10/Tag).
      if(!await rateLimit(env,me.id,'report_min',3,'minute')
         ||!await rateLimit(env,me.id,'report',10,'day'))
        return json({ok:false,code:'rate_limited',error:'Melde-Limit erreicht. Bitte später erneut versuchen.'},429);
      if(!Number.isSafeInteger(targetId)||targetId<1||targetId===me.id||!context||!reason)
        return reportAccepted();
      let messageId=null;
      if(body.message_id!==undefined&&body.message_id!==null){
        messageId=Number(body.message_id);
        if(!Number.isSafeInteger(messageId)||messageId<1)return reportAccepted();
      }
      // Atomare Dedupe in einem Statement (kein SELECT-dann-INSERT-Race,
      // keine Vervielfachung ueber Kontexte): eingefuegt wird nur, wenn
      // das Ziel existiert, keine offene Meldung von mir gegen diese
      // Person laeuft und eine angegebene Nachricht wirklich vom
      // Gemeldeten an mich ist (kein Framing mit eigener Nachricht).
      // Jeder andere Fall endet in derselben generischen Antwort.
      const r=await env.DB.prepare(`INSERT INTO reports (reporter_id,reported_id,context,reason,details,message_id)
        SELECT ?,?,?,?,?,?
        WHERE EXISTS (SELECT 1 FROM users WHERE id=?)
          AND NOT EXISTS (SELECT 1 FROM reports WHERE reporter_id=? AND reported_id=?
            AND status IN ('open','reviewing'))
          AND (? IS NULL OR EXISTS (SELECT 1 FROM messages
            WHERE id=? AND sender_id=? AND receiver_id=?))`)
        .bind(me.id,targetId,context,reason,cleanText(body.details,500)||null,messageId,
          targetId,me.id,targetId,messageId,messageId,targetId,me.id).run();
      if(r.meta&&r.meta.changes){
        // Snapshot 45: Ziel-Felder fuellen, die die Admin-Meldungsliste
        // (app.js moderation/reports) liest - sonst steht dort kein
        // gemeldeter Nutzer, nur "user". Wie in chatrooms.js, Fehler
        // (Spalten fehlen in Alt-DB) duerfen die Meldung nicht kippen.
        await env.DB.prepare(`UPDATE reports SET target_user_id=?,target_type='user',target_id=?
          WHERE id=?`).bind(targetId,String(targetId),r.meta.last_row_id).run().catch(()=>{});
        if(reason==='underage_suspected')
          await maybeAutoSuspendDatingForUnderageReports(env,targetId);
      }
      return reportAccepted();
    }
    return json({ok:false,error:'Route nicht gefunden'},404);
  }
  if(path.startsWith('admin/')){
    // Moderatoren duerfen nur Meldungen/Inhalte moderieren. Uebersicht,
    // Nutzer, Rollen, Guthaben, Kaeufe, Audit und System nur ab Admin.
    // Alle Wege: echte Session + E-Mail bestaetigt + nicht gesperrt +
    // Alter 18-120 Europe/Berlin (requireAdult in beiden Guards).
    const moderationRoute=['admin/reports','admin/reports/action','admin/content','admin/content/action'].includes(path);
    const auth=moderationRoute?await requireModerator(request,env):await requireAdmin(request,env);
    if(auth.error)return auth.error;
    const admin=auth.user;
    const actorRole=effectiveRole(admin),actorRank=roleRank(actorRole);
    await ensureAdminPanelSchema(env);
    const audit=(action,targetId,details)=>adminAudit(env,admin,action,targetId,details);

    if(request.method==='GET'&&['admin/stats','admin/overview','admin/system'].includes(path)){
      return json(await adminOverview(env,admin));
    }

    if(request.method==='GET'&&path==='admin/users'){
      const limit=adminLimit(url,100),offset=adminOffset(url),like=adminSearch(url);
      const canSearchEmail=actorRole==='superadmin';
      const where=like?(canSearchEmail?"WHERE lower(u.username) LIKE ? ESCAPE '\\' OR lower(u.display_name) LIKE ? ESCAPE '\\' OR lower(COALESCE(u.email,'')) LIKE ? ESCAPE '\\'":"WHERE lower(u.username) LIKE ? ESCAPE '\\' OR lower(u.display_name) LIKE ? ESCAPE '\\'"):'';
      const stmt=env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.role,u.is_admin,u.is_main_admin,u.is_banned,u.created_at,
          CASE WHEN u.email_verified_at IS NOT NULL THEN 1 ELSE 0 END AS email_verified,
          CASE WHEN p.dating_profile_created_at IS NOT NULL THEN COALESCE(p.dating_visible,0) ELSE 0 END AS dating_visible,COALESCE(p.dating_suspended,0) AS dating_suspended,
          COALESCE(w.coins,0) AS coins,COALESCE(w.diamonds,0) AS diamonds
        FROM users u LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN wallets w ON w.user_id=u.id ${where}
        ORDER BY u.id DESC LIMIT ? OFFSET ?`);
      const rows=like?(canSearchEmail?await stmt.bind(like,like,like,limit,offset).all():await stmt.bind(like,like,limit,offset).all()):await stmt.bind(limit,offset).all();
      const users=(rows.results||[]).map(u=>{
        const role=effectiveRole(u),wallet=walletView(u);
        const maySeeWallet=u.id===admin.id||roleRank(role)<actorRank;
        return {id:u.id,username:u.username,display_name:u.display_name,role,
          is_moderator:roleRank(role)>=1,is_admin:roleRank(role)>=2,is_superadmin:role==='superadmin',
          ...(actorRole==='superadmin'?{is_main_admin:isMainAdmin(u)}:{}),
          is_banned:!!u.is_banned,email_verified:!!u.email_verified,
          dating_visible:!!u.dating_visible,dating_suspended:!!u.dating_suspended,
          ...(maySeeWallet?{coins:wallet.coins,diamonds:wallet.diamonds,coins_eur:wallet.coins_eur,
            diamonds_eur:wallet.diamonds_eur,total_eur:wallet.total_eur}:{wallet_hidden:true}),
          created_at:u.created_at};
      });
      return json({ok:true,users});
    }

    if(request.method==='POST'&&path==='admin/update-user'){
      const body=await safeBody(request);
      // E-Mail-Bestaetigung, E-Mail, Stadt und Geburtstag bleiben fuer
      // Admins unantastbar. Guthaben nur ueber admin/wallet-adjust.
      const fields=new Set(['target_user_id','user_id','display_name','role','is_admin','is_banned']);
      if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!fields.has(k)))
        return json({ok:false,code:'admin_field_not_allowed',error:'Dieses Feld kann ein Admin nicht ändern. Die E-Mail-Bestätigung geht nur über den Bestätigungslink.'},400);
      const targetId=Number(body.target_user_id??body.user_id);
      const target=Number.isInteger(targetId)&&targetId>0
        ?await env.DB.prepare('SELECT id,username,display_name,role,is_admin,is_main_admin,is_banned FROM users WHERE id=?').bind(targetId).first():null;
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      const targetRole=effectiveRole(target),targetRank=roleRank(targetRole);
      let nextRole=targetRole;
      if(body.role!==undefined){
        if(!ADMIN_ROLES.includes(body.role))return json({ok:false,error:'Ungültiger Rang'},400);
        nextRole=body.role;
      }else if(body.is_admin!==undefined){
        nextRole=body.is_admin?'admin':'user';
      }
      const nextRank=roleRank(nextRole);
      const isBanned=body.is_banned===undefined?null:(body.is_banned?1:0);
      const displayName=typeof body.display_name==='string'&&body.display_name.trim()?body.display_name.trim().slice(0,50):null;
      if(isMainAdmin(target)){
        if(nextRole!=='superadmin'||isBanned===1)
          return json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann nicht gesperrt oder degradiert werden'},403);
        if(targetId!==admin.id)
          return json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann von anderen Admins nicht geändert werden'},403);
      }
      if(targetId===admin.id&&(nextRank<actorRank||isBanned===1))
        return json({ok:false,error:'Du kannst dich nicht selbst sperren oder degradieren'},400);
      if(targetId!==admin.id&&targetRank>=actorRank)
        return json({ok:false,error:'Du kannst nur Nutzer mit niedrigerem Rang ändern'},403);
      if(nextRank>actorRank||(nextRank>=roleRank('admin')&&actorRole!=='superadmin'&&targetId!==admin.id))
        return json({ok:false,error:'Admin- und Superadmin-Ränge kann nur ein Superadmin vergeben'},403);
      if(targetRole==='superadmin'&&nextRole!=='superadmin'){
        const c=await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='superadmin' AND COALESCE(is_banned,0)=0").first();
        if(c.count<=1)return json({ok:false,error:'Der letzte Superadmin kann nicht degradiert werden'},400);
      }
      if(isBanned===1&&targetRole==='superadmin'){
        const c=await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='superadmin' AND COALESCE(is_banned,0)=0").first();
        if(c.count<=1)return json({ok:false,error:'Der letzte Superadmin kann nicht gesperrt werden'},400);
      }
      const stmts=[env.DB.prepare('UPDATE users SET display_name=COALESCE(?,display_name),role=?,is_admin=?,is_banned=COALESCE(?,is_banned) WHERE id=?')
        .bind(displayName,nextRole,nextRank>=2?1:0,isBanned,targetId)];
      if(isBanned===1){stmts.push(env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId));stmts.push(...await revokeAccountArtifacts(env,targetId,false))}
      await env.DB.batch(stmts);
      await audit('update-user',targetId,{from_role:targetRole,to_role:nextRole,is_banned:isBanned,display_name_changed:!!displayName});
      return json({ok:true,user:{id:targetId,username:target.username,role:nextRole,is_admin:nextRank>=2,is_banned:isBanned===null?!!target.is_banned:!!isBanned}});
    }

    if(request.method==='POST'&&path==='admin/wallet-adjust'){
      const body=await safeBody(request);
      const fields=new Set(['target_user_id','user_id','currency','delta','reason','idempotency_key']);
      if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!fields.has(k)))
        return json({ok:false,error:'Ungültige Guthaben-Änderung'},400);
      const targetId=Number(body.target_user_id??body.user_id);
      const currency=['coins','diamonds'].includes(body.currency)?body.currency:null;
      const delta=Number(body.delta);
       if(!Number.isInteger(targetId)||targetId<1||!currency||!Number.isSafeInteger(delta)||delta===0||Math.abs(delta)>1000000000000)
        return json({ok:false,error:'Bitte Nutzer, Währung und einen gültigen Betrag angeben'},400);
      // Snapshot 26: Idempotency-Key optional, aber wenn gesendet,
      // bucht ein Retry nie doppelt (vorher fehlte der Schutz hier).
      const clientKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
      if(clientKey&&!/^[A-Za-z0-9_-]{8,100}$/.test(clientKey))
        return json({ok:false,code:'idempotency_key_invalid',error:'Bitte gültigen Idempotency-Key angeben.'},400);
      const target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      if(isMainAdmin(target)&&targetId!==admin.id)
        return json({ok:false,code:'main_admin_protected',error:'Das Guthaben des Haupt-Admins kann nur er selbst ändern'},403);
      if(targetId!==admin.id&&roleRank(effectiveRole(target))>=actorRank)
        return json({ok:false,error:'Du kannst das Guthaben nur bei niedrigerem Rang ändern'},403);
      if(!await rateLimit(env,admin.id,'admin_wallet_adjust',30,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit.'},429);
      await loadWallet(env,targetId,target); // Floor nur MAX-anhebend vor Abzug
      const floor=walletFloorFor(target)[currency];
      const idem=clientKey||('srv-'+randomToken().slice(0,32));
      const claimToken=randomToken();
      const existingAdj=await env.DB.prepare('SELECT target_user_id,currency,delta,applied FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=?').bind(admin.id,idem).first().catch(()=>null);
      if(existingAdj){
        if(existingAdj.target_user_id!==targetId||existingAdj.currency!==currency||Number(existingAdj.delta)!==delta)
          return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für eine andere Änderung benutzt.'},409);
        if(existingAdj.applied===1)
          return json({ok:true,duplicate:true,user:{id:targetId,username:target.username},wallet:await loadWallet(env,targetId,target)});
        return json({ok:false,code:'adjustment_incomplete',error:'Diese Änderung wurde nicht abgeschlossen. Es wird nichts erneut gebucht.'},409);
      }
      const auditDetails=JSON.stringify({currency,delta,reason:typeof body.reason==='string'?body.reason.trim().slice(0,200):null}).slice(0,1000);
      // Atomar: Claim nur, wenn das Ergebnis den Floor nicht
      // unterschreitet; Buchung und Audit nur mit Claim (applied=2).
      const batch=await env.DB.batch([
        env.DB.prepare(`INSERT OR IGNORE INTO admin_wallet_adjustments (actor_id,target_user_id,currency,delta,idempotency_key,claim_token,applied)
          SELECT ?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND ${currency}+?>=?)`)
          .bind(admin.id,targetId,currency,delta,idem,claimToken,targetId,delta,floor),
        env.DB.prepare('UPDATE admin_wallet_adjustments SET applied=2 WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=0').bind(admin.id,idem,claimToken),
        env.DB.prepare(`UPDATE wallets SET ${currency}=${currency}+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
          AND EXISTS(SELECT 1 FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
          .bind(delta,targetId,admin.id,idem,claimToken),
        env.DB.prepare(`INSERT INTO admin_audit_log (admin_user_id,action,target_user_id,details)
          SELECT ?,'wallet-adjust',?,? WHERE EXISTS(SELECT 1 FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
          .bind(admin.id,targetId,auditDetails,admin.id,idem,claimToken),
        env.DB.prepare('UPDATE admin_wallet_adjustments SET applied=1 WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2').bind(admin.id,idem,claimToken)
      ]);
      if(!batch[1].meta?.changes){
        const again=await env.DB.prepare('SELECT target_user_id,currency,delta,applied FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=?').bind(admin.id,idem).first().catch(()=>null);
        if(again&&again.applied===1&&again.target_user_id===targetId&&again.currency===currency&&Number(again.delta)===delta)
          return json({ok:true,duplicate:true,user:{id:targetId,username:target.username},wallet:await loadWallet(env,targetId,target)});
        if(floor>0&&delta<0)return json({ok:false,code:'wallet_floor_protected',error:'Das geschützte Mindestguthaben darf nicht unterschritten werden. Es wurde nichts abgebucht.'},403);
        return json({ok:false,code:'insufficient_balance',error:'Nicht genug Guthaben für diese Abziehung',wallet:await loadWallet(env,targetId,target)},402);
      }
      const wallet=await loadWallet(env,targetId,target);
      return json({ok:true,user:{id:targetId,username:target.username},wallet});
    }

    if(request.method==='GET'&&path==='admin/shop-purchases'){
      const limit=adminLimit(url,50),offset=adminOffset(url),like=adminSearch(url);
      const userId=Number(url.searchParams.get('user_id')||0);
      const clauses=[],binds=[];
      if(Number.isInteger(userId)&&userId>0){clauses.push('sp.user_id=?');binds.push(userId)}
      if(like){clauses.push("(lower(u.username) LIKE ? ESCAPE '\\' OR lower(sp.item_id) LIKE ? ESCAPE '\\' OR lower(sp.category) LIKE ? ESCAPE '\\')");binds.push(like,like,like)}
      if(actorRole!=='superadmin'){clauses.push("NOT (COALESCE(u.is_main_admin,0)=1 OR (lower(u.username)=? AND (u.is_admin=1 OR u.role IN ('admin','superadmin'))))");binds.push(MAIN_ADMIN_USERNAME)}
      const where=clauses.length?'WHERE '+clauses.join(' AND '):'';
      const rows=await env.DB.prepare(`SELECT sp.id,sp.user_id,u.username,u.display_name,sp.item_id,sp.category,
          sp.pay_currency,sp.price_amount,sp.grant_type,sp.grant_amount,sp.applied,sp.created_at
        FROM shop_purchases sp JOIN users u ON u.id=sp.user_id ${where}
        ORDER BY sp.created_at DESC,sp.id DESC LIMIT ? OFFSET ?`).bind(...binds,limit,offset).all();
      return json({ok:true,purchases:rows.results||[]});
    }

    if(request.method==='GET'&&path==='admin/audit'){
      const limit=adminLimit(url,50),offset=adminOffset(url);
      const rows=await env.DB.prepare(`SELECT a.id,a.action,a.details,a.created_at,
          a.admin_user_id,au.username AS admin_username,au.display_name AS admin_name,
          a.target_user_id,tu.username AS target_username,tu.display_name AS target_name,tu.is_admin AS target_is_admin,tu.role AS target_role,tu.is_main_admin AS target_is_main_admin
        FROM admin_audit_log a
        LEFT JOIN users au ON au.id=a.admin_user_id
        LEFT JOIN users tu ON tu.id=a.target_user_id
        ORDER BY a.created_at DESC,a.id DESC LIMIT ? OFFSET ?`).bind(limit,offset).all();
      const auditRows=(rows.results||[]).map(a=>{const {target_is_admin,target_role,target_is_main_admin,...rest}=a;
        if(actorRole!=='superadmin'&&isMainAdmin({username:a.target_username,is_admin:target_is_admin,role:target_role,is_main_admin:target_is_main_admin}))rest.details=null;
        return rest});
      return json({ok:true,audit:auditRows});
    }

    if(request.method==='POST'&&path==='admin/delete-user'){
      const body=await safeBody(request);const targetId=Number(body.target_user_id??body.user_id);
      if(!Number.isInteger(targetId)||targetId<1||targetId===admin.id)return json({ok:false,error:'Ungültiger Nutzer'},400);
      const target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      if(isMainAdmin(target))return json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann nicht gelöscht werden'},403);
      if(roleRank(effectiveRole(target))>=actorRank)return json({ok:false,error:'Du kannst nur Nutzer mit niedrigerem Rang löschen'},403);
      if(effectiveRole(target)==='superadmin'){
        const c=await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='superadmin' AND COALESCE(is_banned,0)=0").first();
        if(c.count<=1)return json({ok:false,error:'Der letzte Superadmin kann nicht gelöscht werden'},400);
      }
      await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId),...await revokeAccountArtifacts(env,targetId,true),env.DB.prepare('DELETE FROM users WHERE id=?').bind(targetId)]);
      await audit('delete-user',targetId,{username:target.username,role:effectiveRole(target)});
      return json({ok:true});
    }

    if(request.method==='GET'&&path==='admin/reports'){
      const status=['open','reviewing','actioned','dismissed'].includes(url.searchParams.get('status'))?url.searchParams.get('status'):'open';
      const context=['dating','chat','profile'].includes(url.searchParams.get('context'))?url.searchParams.get('context'):null;
      const limit=adminLimit(url,100),offset=adminOffset(url);
      const stmt=env.DB.prepare(`SELECT r.id,r.context,r.reason,r.details,r.status,r.created_at,
          r.reporter_id,ru.username AS reporter_username,ru.display_name AS reporter_name,
          r.reported_id,tu.username AS reported_username,tu.display_name AS reported_name,
          tu.role AS reported_role,tu.is_admin AS reported_is_admin,tu.is_main_admin AS reported_is_main_admin_flag,
          msg.body AS reported_message
        FROM reports r
        JOIN users ru ON ru.id=r.reporter_id JOIN users tu ON tu.id=r.reported_id
        LEFT JOIN messages msg ON msg.id=r.message_id
        WHERE r.status=? ${context?'AND r.context=?':''}
        ORDER BY r.created_at ASC,r.id ASC LIMIT ? OFFSET ?`);
      const rows=context?await stmt.bind(status,context,limit,offset).all():await stmt.bind(status,limit,offset).all();
      const canSeeRoles=actorRank>=roleRank('admin');
      const reports=(rows.results||[]).map(r=>({
        id:r.id,context:r.context,reason:r.reason,details:r.details,status:r.status,created_at:r.created_at,
        reporter_id:r.reporter_id,reporter_username:r.reporter_username,reporter_name:r.reporter_name,
        reported_id:r.reported_id,reported_username:r.reported_username,reported_name:r.reported_name,
        reported_message:r.reported_message,
        ...(canSeeRoles?{reported_role:effectiveRole({username:r.reported_username,role:r.reported_role,is_admin:r.reported_is_admin})}:{}),
        ...(actorRole==='superadmin'?{reported_is_main_admin:isMainAdmin({username:r.reported_username,is_admin:r.reported_is_admin,role:r.reported_role,is_main_admin:r.reported_is_main_admin_flag})}:{})
      }));
      return json({ok:true,reports});
    }

    if(request.method==='POST'&&path==='admin/reports/action'){
      const body=await safeBody(request);const reportId=Number(body.id);
      const action=['dismiss','reviewing','dating_suspend','dating_unsuspend','ban'].includes(body.action)?body.action:null;
      if(!Number.isInteger(reportId)||reportId<1||!action)return json({ok:false,error:'Ungültige Aktion'},400);
      const report=await env.DB.prepare('SELECT id,reported_id,context,reason FROM reports WHERE id=?').bind(reportId).first();
      if(!report)return json({ok:false,error:'Meldung nicht gefunden'},404);
      const targetId=report.reported_id;
      const target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin FROM users WHERE id=?').bind(targetId).first();
      if((action==='ban'||action==='dating_suspend')&&isMainAdmin(target))
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann nicht gesperrt oder pausiert werden'},403);
      // dating_suspend auch manuell nie gegen Admin-Rang (Runde 23):
      // weder Moderator gegen Admin noch Admin gegen Superadmin.
      // Wiederherstellung (dating_unsuspend) bleibt erlaubt.
      if(action==='dating_suspend'&&isReportProtectedAdmin(target))
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,code:'admin_protected',error:'Das Dating eines Admins kann hier nicht pausiert werden'},403);
      if(action==='ban'){
        if(targetId===admin.id)return json({ok:false,error:'Du kannst dich nicht selbst sperren'},400);
        if(target&&roleRank(effectiveRole(target))>=actorRank)
          return actorRank<roleRank('admin')
            ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
            :json({ok:false,error:'Du kannst nur Nutzer mit niedrigerem Rang sperren'},403);
        if(target&&effectiveRole(target)==='superadmin'){
          const c=await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='superadmin' AND COALESCE(is_banned,0)=0").first();
          if(c.count<=1)return json({ok:false,error:'Der letzte Superadmin kann nicht gesperrt werden'},400);
        }
        await env.DB.batch([
          env.DB.prepare('UPDATE users SET is_banned=1 WHERE id=?').bind(targetId),
          env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId),
          ...await revokeAccountArtifacts(env,targetId,false)
        ]);
      }
      if(action==='dating_suspend'||action==='dating_unsuspend'){
        await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(targetId).run();
        await env.DB.prepare('UPDATE profiles SET dating_suspended=? WHERE user_id=?')
          .bind(action==='dating_suspend'?1:0,targetId).run();
      }
      const newStatus=action==='dismiss'?'dismissed':action==='reviewing'?'reviewing':'actioned';
      await env.DB.prepare(`UPDATE reports SET status=?,resolved_by=?,
          resolved_at=CASE WHEN ?='reviewing' THEN NULL ELSE CURRENT_TIMESTAMP END WHERE id=?`)
        .bind(newStatus,admin.id,newStatus,reportId).run();
      await audit('report-'+action,targetId,{report_id:reportId,context:report.context,reason:report.reason});
      return json({ok:true,status:newStatus});
    }

    if(request.method==='GET'&&path==='admin/content'){
      const type=url.searchParams.get('type')==='comments'?'comments':'videos';
      const status=['visible','hidden'].includes(url.searchParams.get('status'))?url.searchParams.get('status'):null;
      const limit=adminLimit(url,50),offset=adminOffset(url),like=adminSearch(url);
      let rows;
      if(type==='videos'){
        const clauses=[],binds=[];
        if(status){clauses.push('v.moderation_status=?');binds.push(status)}
        if(like){clauses.push("(lower(COALESCE(v.title,'')) LIKE ? ESCAPE '\\' OR lower(COALESCE(v.description,'')) LIKE ? ESCAPE '\\' OR lower(u.username) LIKE ? ESCAPE '\\')");binds.push(like,like,like)}
        rows=await env.DB.prepare(`SELECT v.id,v.user_id,u.username,u.display_name,u.role,u.is_admin,
            v.title,v.description,v.video_url,v.visibility,v.views,v.moderation_status,v.created_at,
            (SELECT COUNT(*) FROM comments c WHERE c.video_id=v.id) AS comments_count
          FROM videos v JOIN users u ON u.id=v.user_id ${clauses.length?'WHERE '+clauses.join(' AND '):''}
          ORDER BY v.created_at DESC,v.id DESC LIMIT ? OFFSET ?`).bind(...binds,limit,offset).all();
      }else{
        const clauses=[],binds=[];
        if(status){clauses.push('c.moderation_status=?');binds.push(status)}
        if(like){clauses.push("(lower(c.body) LIKE ? ESCAPE '\\' OR lower(u.username) LIKE ? ESCAPE '\\')");binds.push(like,like)}
        rows=await env.DB.prepare(`SELECT c.id,c.video_id,c.live_session_id,c.user_id,u.username,u.display_name,u.role,u.is_admin,
            c.body,c.moderation_status,c.created_at
          FROM comments c JOIN users u ON u.id=c.user_id ${clauses.length?'WHERE '+clauses.join(' AND '):''}
          ORDER BY c.created_at DESC,c.id DESC LIMIT ? OFFSET ?`).bind(...binds,limit,offset).all();
      }
      const canSeeRoles=actorRank>=roleRank('admin');
      const items=(rows.results||[]).map(x=>{
        const {role,is_admin,...rest}=x;
        return {...rest,
          ...(canSeeRoles?{owner_role:effectiveRole(x)}:{}),
          ...(actorRole==='superadmin'?{owner_is_main_admin:isMainAdmin(x)}:{})};
      });
      return json({ok:true,type,items});
    }

    if(request.method==='POST'&&path==='admin/content/action'){
      const body=await safeBody(request);
      const type=['videos','comments'].includes(body.type)?body.type:null;
      const id=Number(body.id),action=['hide','restore','delete'].includes(body.action)?body.action:null;
      if(!type||!Number.isInteger(id)||id<1||!action)return json({ok:false,error:'Ungültige Moderationsaktion'},400);
      const item=await env.DB.prepare(`SELECT x.id,x.user_id,u.username,u.role,u.is_admin
        FROM ${type} x JOIN users u ON u.id=x.user_id WHERE x.id=?`).bind(id).first();
      if(!item)return json({ok:false,error:'Inhalt nicht gefunden'},404);
      if(isMainAdmin(item)&&item.user_id!==admin.id&&action!=='restore')
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,code:'main_admin_protected',error:'Inhalte des Haupt-Admins kann nur er selbst moderieren'},403);
      if(item.user_id!==admin.id&&roleRank(effectiveRole(item))>actorRank)
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,error:'Du kannst Inhalte eines höheren Rangs nicht moderieren'},403);
      if(action==='delete')await env.DB.prepare(`DELETE FROM ${type} WHERE id=?`).bind(id).run();
      else await env.DB.prepare(`UPDATE ${type} SET moderation_status=? WHERE id=?`).bind(action==='hide'?'hidden':'visible',id).run();
      await audit('content-'+action,item.user_id,{type,content_id:id});
      return json({ok:true,type,id,action,moderation_status:action==='delete'?null:(action==='hide'?'hidden':'visible')});
    }

    return json({ok:false,error:'Route nicht gefunden'},404);
  }
  if(request.method==='POST'&&path==='users'){return json({ok:false,error:'Bitte /api/register verwenden'},400)}
  return json({ok:false,error:'Route nicht gefunden'},404);
 }catch(error){if(error&&error.code==='social_schema_invalid')return json({ok:false,code:'social_not_activated',error:'Social-Anmeldung ist noch nicht aktiviert. Die Datenbank muss erst vom Betreiber geprüft werden.'},503);console.error(error);return json({ok:false,error:'Interner Fehler'},500)}
}

// Robuster JSON-Error-Handler: Auch Fehler vor dem inneren try (CSRF,
// Social-Config, fehlende Migration/Tabelle, unerwartete Exceptions)
// duerfen niemals als leere/HTML-Antwort beim Frontend landen.
export async function onRequest(context){
  try{
    const response=await handleApiRequest(context);
    if(response instanceof Response)return response;
    console.error('API handler returned no Response');
    return json({ok:false,code:'internal_error',error:'Interner Fehler. Bitte versuche es gleich erneut.'},500);
  }catch(error){
    if(error&&error.code==='social_schema_invalid')
      return json({ok:false,code:'social_not_activated',error:'Social-Anmeldung ist noch nicht aktiviert. Die Datenbank muss erst vom Betreiber geprüft werden.'},503);
    console.error(error);
    return json({ok:false,code:'internal_error',error:'Interner Fehler. Bitte versuche es gleich erneut.'},500);
  }
}
