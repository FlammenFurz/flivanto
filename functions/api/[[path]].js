function responseHeaders(base,extraHeaders={}){const headers=new Headers(base);if(extraHeaders instanceof Headers){for(const [k,v] of extraHeaders.entries())headers.append(k,v)}else{for(const [k,v] of Object.entries(extraHeaders))headers.set(k,v)}return headers}
function json(data,status=200,extraHeaders={}){return new Response(JSON.stringify(data),{status,headers:responseHeaders({'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'},extraHeaders)})}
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
function sessionToken(request){return cookieValue(request,SESSION_COOKIE)||cookieValue(request,'flivanto_session')}
async function createSession(env,userId){
  await ensureSessionsTable(env);
  const token=randomToken();
  await env.DB.prepare("INSERT INTO sessions (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+30 days'))").bind(userId,await sha256(token)).run();
  return token;
}
function sessionSetCookie(url,token){const secure=url.protocol==='https:'?'; Secure':'';return `${sessionCookieName(url)}=${token}; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE}`}
function sessionClearCookie(url){const secure=url.protocol==='https:'?'; Secure':'';return `${sessionCookieName(url)}=; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=0`}
async function getSessionUser(request,env){
  const token=sessionToken(request);if(!token)return null;
  await ensureSessionsTable(env);
  const tokenHash=await sha256(token);
  let user=null;
  try{user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,u.birthdate FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>datetime('now')`).bind(tokenHash).first()}
  catch(e){user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,NULL AS birthdate FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>datetime('now')`).bind(tokenHash).first()}
  if(!user)return null;
  if(user.is_banned||!user.email_verified_at)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(tokenHash).run();
  return user;
}
async function requireUser(request,env){
  const user=await getSessionUser(request,env);
  if(!user)return {error:json({ok:false,error:'Bitte zuerst anmelden'},401)};
  if(user.is_banned)return {error:json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt'},403)};
  if(!user.email_verified_at)return {error:json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse.'},403)};
  return {user};
}
async function requireAdmin(request,env){
  const auth=await requireUser(request,env);
  if(auth.error)return auth;
  if(!auth.user.is_admin)return {error:json({ok:false,error:'Kein Admin-Zugriff'},403)};
  return auth;
}
function csrfOk(request,url){
  const origin=request.headers.get('origin');
  if(origin&&origin!==url.origin)return false;
  return request.headers.get('sec-fetch-site')!=='cross-site';
}
function publicUser(u){return {id:u.id,username:u.username,display_name:u.display_name,email:u.email,city:u.city??null,email_verified:true,is_admin:!!u.is_admin}}
// Stadt-Sichtbarkeit (Runde 16): Opt-in ist nur der ausdruecklich gespeicherte
// Wert 1 (bzw. echtes true). NULL/fehlend/0/2/'1' heisst privat (Default AUS).
// publicUser geht nur an den Inhaber selbst (me/Login/Social-Complete);
// Fremde bekommen die Stadt nur ueber Feed/Dating/Nearby mit show_city=1.
const isOptIn=v=>v===1||v===true;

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
    profiles:[['gender','TEXT'],['dating_visible','INTEGER NOT NULL DEFAULT 0'],['dating_suspended','INTEGER NOT NULL DEFAULT 0'],['show_city','INTEGER NOT NULL DEFAULT 0 CHECK(show_city IN (0,1))'],['show_distance','INTEGER NOT NULL DEFAULT 0 CHECK(show_distance IN (0,1))'],['coarse_lat','REAL'],['coarse_lon','REAL'],['last_active_at','TEXT'],['location_updated_at','TEXT']],
    swipes:[['super_like','INTEGER NOT NULL DEFAULT 0'],['updated_at','TEXT']],
    matches:[['unmatched_at','TEXT'],['unmatched_by','INTEGER']],
    messages:[['client_msg_id','TEXT']]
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
    'CREATE INDEX IF NOT EXISTS idx_profiles_dating ON profiles(dating_visible,dating_suspended)',
    'CREATE INDEX IF NOT EXISTS idx_swipes_to ON swipes(to_user_id,liked)',
    'CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id,id)',
    'CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status,created_at)',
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
  if(age===null||age<18)return {error:json({ok:false,code:'age_not_eligible',error:'Dieser Bereich ist nur für verifizierte Nutzer von 18 bis 120 Jahren'},403)};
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
  return `${alias}.email_verified_at IS NOT NULL AND COALESCE(${alias}.is_banned,0)=0
  AND ${alias}.birthdate IS NOT NULL AND date(${alias}.birthdate)=${alias}.birthdate
  AND ${alias}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
}
async function myDatingProfile(env,meId){
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(meId).run();
  return env.DB.prepare('SELECT p.*,u.city AS own_city FROM profiles p JOIN users u ON u.id=p.user_id WHERE p.user_id=?').bind(meId).first();
}
async function requireDatingOptIn(request,env){
  const auth=await requireAdult(request,env);if(auth.error)return auth;
  await ensureDatingTables(env);
  const profile=await myDatingProfile(env,auth.user.id);
  if(!profile||!profile.dating_visible||profile.dating_suspended)
    return {error:json({ok:false,error:'Aktiviere zuerst Dating in deinem Profil',code:'dating_not_active'},403)};
  return {user:auth.user,profile};
}
function cleanText(v,max){
  if(typeof v!=='string')return '';
  return v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,'').trim().slice(0,max);
}
// Normalisierung (Runde 13): E-Mail/Benutzername werden getrimmt und
// kleingeschrieben gespeichert und verglichen (lower(...) auch fuer
// Altbestand), damit Max@Example.de und max@example.de dasselbe Konto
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
  if(next.dating_visible&&!next.gender)
    return profileError('gender_required','Bitte zuerst dein Geschlecht fürs Dating wählen oder Dating ausschalten.');
  if(body.dating_visible===true&&current.dating_suspended)
    return profileError('dating_suspended','Dein Dating ist gerade pausiert und kann nicht eingeschaltet werden. Bitte wende dich an den Support.',403);
  return {next};
}
async function readProfileJson(request){
  // Strikt statt safeBody: kaputtes JSON ist kein leeres Update.
  const text=await request.text();
  if(text.length>8192)return profileError('body_too_large','Anfrage zu groß. Es wurde nichts gespeichert.',413);
  try{return {body:JSON.parse(text||'{}')}}
  catch(e){return profileError('body_invalid','Ungültige Daten. Es wurde nichts gespeichert.')}
}
function profileEditView(u,p){
  return {username:u.username,email:u.email||null,display_name:u.display_name,
    bio:u.bio||null,interests:p.interests||null,gender:p.gender||null,
    dating_visible:!!p.dating_visible,dating_suspended:!!p.dating_suspended,
    show_city:isOptIn(p.show_city),show_distance:isOptIn(p.show_distance),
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
const UPLOAD_DISABLED_ERROR='Video-Upload ist noch nicht aktiviert. Es wurde nichts hochgeladen oder veröffentlicht.';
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
async function safeBody(request){try{return await request.json()}catch(e){return {}}}
async function rateLimit(env,userId,action,limit,windowKind){
  const start=windowKind==='day'?new Date().toISOString().slice(0,10):new Date().toISOString().slice(0,16);
  const row=await env.DB.prepare(`INSERT INTO rate_limit_counters (user_id,action,window_start,count) VALUES (?,?,?,1)
    ON CONFLICT(user_id,action,window_start) DO UPDATE SET count=count+1 RETURNING count`).bind(userId,action,start).first();
  await env.DB.prepare("DELETE FROM rate_limit_counters WHERE user_id=? AND action=? AND window_start<date('now','-2 days')").bind(userId,action).run();
  return row&&row.count<=limit;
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
    bio:row.bio||null,city:isOptIn(row.show_city)?(row.city||null):null,gender:row.gender||null,
    looking_for:row.looking_for||null,interests:row.interests||null,
    distance_label:distanceBucket(km),email_verified:true,_km:km};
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
      AND COALESCE(p.dating_visible,0)=1 AND COALESCE(mp.dating_visible,0)=1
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
    'CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id)',
    'CREATE INDEX IF NOT EXISTS idx_video_likes_video ON video_likes(video_id)'])
    await env.DB.prepare(sql).run();
  for(const [table,col,type] of [
    ['profiles','account_visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(account_visibility IN ('public','followers','private'))"],
    ['videos','visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','followers','friends','private'))"]]){
    const info=await env.DB.prepare(`PRAGMA table_info(${table})`).all();
    if(!(info.results||[]).some(r=>r.name===col))
      await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${col} ${type}`).run();
  }
  visibilityColumnsReady=true;
}
// Sichtbares Video fuer mich (6x "?" = meId): Creator echt/verifiziert/
// 18-120 Berlin/nicht gesperrt, nicht pausiert, kein Block in beide
// Richtungen, abspielbare URL, Konto-/Video-Sichtbarkeit. 'friends' =
// gegenseitiges Folgen. Eigenes Video ist fuer den Creator sichtbar.
function visibleVideoWhere(){
  return `${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}
    AND (substr(v.video_url,1,8)='https://' OR substr(v.video_url,1,11)='/api/media/')
    AND (u.id=? OR (COALESCE(p.account_visibility,'public')='public' AND (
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
    .bind(videoId,meId,meId,meId,meId,meId,meId).first();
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
  await env.DB.prepare('INSERT OR IGNORE INTO dating_preferences (user_id) VALUES (?)').bind(meId).run();
  const prefs=await env.DB.prepare('SELECT * FROM dating_preferences WHERE user_id=?').bind(meId).first();
  return normalizeAgePrefs(prefs);
}

async function hashPassword(password,salt=randomToken().slice(0,32)){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);const hash=[...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('');return `${salt}:${hash}`}
async function checkPassword(password,stored){if(!stored||!stored.includes(':'))return false;const salt=stored.split(':')[0];return await hashPassword(password,salt)===stored}
function escapeHtml(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function sendEmail(env,email,name,subject,htmlBody){name=escapeHtml(name);
  try{
    if(env.RESEND_API_KEY&&env.EMAIL_FROM){
      const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:`Bearer ${env.RESEND_API_KEY}`,'content-type':'application/json'},body:JSON.stringify({from:env.EMAIL_FROM,to:[email],subject,html:htmlBody})});
      return r.ok;
    }
    if(env.BREVO_API_KEY&&env.EMAIL_FROM){
      const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':env.BREVO_API_KEY,'content-type':'application/json'},body:JSON.stringify({sender:{name:'Flivanto',email:env.EMAIL_FROM},to:[{email,name}],subject,htmlContent:htmlBody})});
      return r.ok;
    }
  }catch(e){return false}
  return false;
}
async function sendVerificationEmail(env,email,name,link){
  return sendEmail(env,email,name,'Bitte bestätige deine Flivanto-Registrierung',`<h1>Willkommen bei Flivanto, ${escapeHtml(name)}!</h1><p>Bitte bestätige deine E-Mail-Adresse:</p><p><a href="${link}">E-Mail bestätigen</a></p><p>Öffne den Link am besten auf dem Gerät und im Browser, mit dem du dich registriert hast – dann bist du direkt in der App. Der Link ist 24 Stunden gültig und nur einmal nutzbar.</p><p>Warst du das nicht? Dann ignoriere diese E-Mail.</p>`);
}
// --- Geraetewechsel per E-Mail (Runde 14) ---
// Ein Konto = ein Geraet bleibt. Login mit korrektem Passwort auf einem
// neuen, freien Geraet erstellt KEINE Session und bindet nichts um,
// sondern sendet einen Einmal-Link (nur SHA-256-Hash in der DB, 30 Min.)
// an die verifizierte E-Mail. Erst POST-Bestaetigung mit Passwort +
// "Ich bin kein Roboter" wechselt die Bindung und widerruft alle Sessions.
// GET auf den Link aendert nichts (Mail-Scanner/Prefetch-sicher).
const DEVICE_CHANGE_TOKEN_MINUTES=30;
const DEVICE_CHANGE_MAX_PER_HOUR=3;
const DEVICE_CHANGE_MAX_ATTEMPTS=5;
let deviceChangeTableReady=false;
async function ensureDeviceChangeTable(env){
  if(deviceChangeTableReady)return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS device_change_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,new_device_hash TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,attempts INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
  await env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_device_change_user_created ON device_change_tokens(user_id,created_at)').run();
  deviceChangeTableReady=true;
}
async function sendDeviceChangeEmail(env,user,link){
  return sendEmail(env,user.email,user.display_name,'Flivanto: Gerätewechsel bestätigen',
    `<h1>Gerätewechsel bei Flivanto, ${escapeHtml(user.display_name)}!</h1>`+
    `<p>Es gab eine Anmeldung mit deinem Passwort auf einem neuen Gerät. Dein Konto ist bisher mit einem anderen Gerät verbunden (pro Konto ist nur ein Gerät erlaubt).</p>`+
    `<p><strong>Nur wenn du das warst:</strong> Bestätige den Wechsel hier und gib danach dein Passwort ein:</p>`+
    `<p><a href="${link}">Gerätewechsel bestätigen</a></p>`+
    `<p>Der Link ist ${DEVICE_CHANGE_TOKEN_MINUTES} Minuten gültig und nur einmal nutzbar. Bis zur Bestätigung bleibt dein bisheriges Gerät verbunden. Nach der Bestätigung werden alle bisherigen Anmeldungen (Sessions) widerrufen und du meldest dich auf dem neuen Gerät neu an.</p>`+
    `<p>Warst du das nicht? Dann ignoriere diese E-Mail – es wurde nichts geändert – und ändere zur Sicherheit dein Passwort.</p>`);
}
async function sendDeviceChangedEmail(env,user){
  return sendEmail(env,user.email,user.display_name,'Flivanto: Dein Gerät wurde gewechselt',
    `<h1>Gerät gewechselt, ${escapeHtml(user.display_name)}!</h1>`+
    `<p>Dein Flivanto-Konto ist jetzt mit dem neuen Gerät verbunden. Alle bisherigen Anmeldungen wurden widerrufen.</p>`+
    `<p>Warst du das nicht? Dann wende dich sofort an den Support und ändere dein Passwort.</p>`);
}
function deviceChangeConfirmPage(token){
  // Kein DB-Zugriff, keine Aenderung: nur Formular. Token steht nur im
  // Script dieser Seite (no-store/no-referrer), keine externen Ressourcen.
  return html(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Flivanto Gerätewechsel</title></head><body style="font-family:system-ui,sans-serif;max-width:480px;margin:40px auto;padding:0 16px;line-height:1.5">`+
  `<h1>Gerätewechsel bestätigen</h1>`+
  `<p>Nur bestätigen, wenn du dich gerade auf einem neuen Gerät bei Flivanto anmelden wolltest. Danach ist nur noch das neue Gerät mit deinem Konto verbunden und alle bisherigen Anmeldungen werden widerrufen.</p>`+
  `<p><label>Dein Passwort (falls dein Konto eines hat; bei reiner Social-Anmeldung leer lassen)<br><input id="pw" type="password" autocomplete="current-password" style="width:100%;padding:10px;box-sizing:border-box"></label></p>`+
  `<p><label><input id="human" type="checkbox"> Ich bin kein Roboter</label></p>`+
  `<p><button id="btn" style="padding:12px 20px">Gerätewechsel bestätigen</button></p>`+
  `<p id="msg" aria-live="polite"></p>`+
  `<script>const token=${JSON.stringify(token)};document.getElementById('btn').onclick=async()=>{const msg=document.getElementById('msg'),btn=document.getElementById('btn');const password=document.getElementById('pw').value;if(!document.getElementById('human').checked){msg.textContent='Bitte „Ich bin kein Roboter“ anhaken.';return}btn.disabled=true;msg.textContent='Bitte warten …';try{const r=await fetch('/api/confirm-device-change',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token,password,human_check:true})});const d=await r.json().catch(()=>({}));if(r.ok&&d.ok){msg.innerHTML='✅ Gerät gewechselt. Alle bisherigen Anmeldungen wurden widerrufen. <a href="/">Jetzt auf diesem Gerät anmelden</a>';}else{msg.textContent=d.error||'Das hat nicht geklappt. Bitte melde dich auf dem neuen Gerät erneut an, um einen neuen Link zu bekommen.';btn.disabled=false}}catch(e){msg.textContent='Verbindung fehlgeschlagen. Bitte erneut versuchen.';btn.disabled=false}};</script>`+
  `</body></html>`);
}

// --- E-Mail-Bestaetigung Auto-Login mit Geraetepruefung (Runde 17) ---
// GET aendert NICHTS (Mail-Scanner/Prefetch): nur Zwischenseite, die
// automatisch per POST mit der lokalen Geraete-ID bestaetigt (gleicher
// localStorage-Key wie index.html deviceId()). Kein Extra-Klick, kein
// Captcha, keine Checkbox (die gab es bei der Registrierung).
function verifyEmailPage(token){
  return html(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Flivanto E-Mail bestätigen</title></head><body style="font-family:system-ui,sans-serif;max-width:480px;margin:40px auto;padding:0 16px;line-height:1.5">`+
  `<h1>E-Mail bestätigen</h1><p id="msg" aria-live="polite">Deine E-Mail-Adresse wird bestätigt …</p>`+
  `<p><button id="btn" style="padding:12px 20px;display:none">E-Mail bestätigen &amp; anmelden</button></p>`+
  `<script>const token=${JSON.stringify(token)};history.replaceState(null,'','/api/verify-email');`+
  `function deviceId(){let id=localStorage.getItem('flivantoDeviceId');if(!id){id=crypto.randomUUID?crypto.randomUUID():'device-'+Date.now()+'-'+Math.random().toString(16).slice(2);localStorage.setItem('flivantoDeviceId',id)}return id}`+
  `let done=false;async function go(){if(done)return;done=true;const msg=document.getElementById('msg'),btn=document.getElementById('btn');btn.style.display='none';msg.textContent='Deine E-Mail-Adresse wird bestätigt …';try{const r=await fetch('/api/verify-email',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({token,device_id:deviceId()})});const d=await r.json().catch(()=>({}));if(r.ok&&d.ok&&d.session){location.replace(d.redirect||'/?verified=1');return}msg.textContent=d.error||d.message||'Das hat nicht geklappt. Bitte melde dich an oder lasse dir eine neue Bestätigungs-E-Mail senden.';if(d.redirect){const a=document.createElement('a');a.href=d.redirect;a.textContent=' Jetzt anmelden';msg.appendChild(a)}}catch(e){msg.textContent='Verbindung fehlgeschlagen. Bitte erneut versuchen.';btn.style.display='';done=false}}`+
  `document.getElementById('btn').onclick=go;go();</script></body></html>`);
}
// --- Social Login / OAuth (vorbereitet, ehrlich deaktiviert ohne Secrets) ---
// Keine Fake-Anmeldung: Ein Anbieter ist nur aktiv, wenn alle unten
// genannten Server-Secrets in Cloudflare gesetzt sind. Client-Secrets und
// Provider-Access-Tokens werden nie ans Frontend gegeben und Provider-
// Tokens werden nicht gespeichert. Nach dem OAuth-Callback entsteht erst
// ein kurzlebiger Pending-Schritt: Geburtstag/18+, "Ich bin kein Roboter",
// automatische Stadt und ein Konto pro Geraet werden dort serverseitig
// geprueft, bevor ein Konto erstellt oder eine Session ausgegeben wird.
const SOCIAL_STATE_COOKIE='__Host-flivanto_oauth_state';
const SOCIAL_PENDING_COOKIE='__Host-flivanto_social_pending';
const SOCIAL_STATE_MINUTES=10;
const SOCIAL_PENDING_MINUTES=30;
const SOCIAL_PROVIDERS={
  google:{label:'Google',required:['GOOGLE_CLIENT_ID','GOOGLE_CLIENT_SECRET'],clientIdEnv:'GOOGLE_CLIENT_ID',clientSecretEnv:'GOOGLE_CLIENT_SECRET',authUrl:()=>'https://accounts.google.com/o/oauth2/v2/auth',tokenUrl:'https://oauth2.googleapis.com/token',scope:'openid email profile',pkce:true,oidc:true,note:'Google Cloud OAuth-Webclient'},
  facebook:{label:'Facebook',required:['FACEBOOK_CLIENT_ID','FACEBOOK_CLIENT_SECRET'],clientIdEnv:'FACEBOOK_CLIENT_ID',clientSecretEnv:'FACEBOOK_CLIENT_SECRET',authUrl:()=>'https://www.facebook.com/dialog/oauth',tokenUrl:'https://graph.facebook.com/oauth/access_token',scope:'public_profile,email',pkce:false,note:'Meta-App mit Facebook Login; E-Mail wird nicht als verifiziert uebernommen'},
  apple:{label:'Apple',required:['APPLE_CLIENT_ID','APPLE_TEAM_ID','APPLE_KEY_ID','APPLE_PRIVATE_KEY'],clientIdEnv:'APPLE_CLIENT_ID',authUrl:()=>'https://appleid.apple.com/auth/authorize',tokenUrl:'https://appleid.apple.com/auth/token',scope:'name email',pkce:false,oidc:true,apple:true,note:'Apple Developer Services ID, Team ID, Key ID und .p8-Privatschluessel'},
  tiktok:{label:'TikTok',required:['TIKTOK_CLIENT_KEY','TIKTOK_CLIENT_SECRET'],clientIdEnv:'TIKTOK_CLIENT_KEY',clientSecretEnv:'TIKTOK_CLIENT_SECRET',clientIdParam:'client_key',authUrl:()=>'https://www.tiktok.com/v2/auth/authorize/',tokenUrl:'https://open.tiktokapis.com/v2/oauth/token/',scope:'user.info.basic',scopeSeparator:',',pkce:true,note:'TikTok Login Kit; liefert keine E-Mail'},
  instagram:{label:'Instagram',required:['INSTAGRAM_CLIENT_ID','INSTAGRAM_CLIENT_SECRET'],clientIdEnv:'INSTAGRAM_CLIENT_ID',clientSecretEnv:'INSTAGRAM_CLIENT_SECRET',authUrl:()=>'https://www.instagram.com/oauth/authorize',tokenUrl:'https://api.instagram.com/oauth/access_token',scope:'instagram_business_basic',pkce:false,note:'Nur Instagram Business/Creator-Konten; liefert keine E-Mail'},
  microsoft:{label:'Microsoft',required:['MICROSOFT_CLIENT_ID','MICROSOFT_CLIENT_SECRET'],clientIdEnv:'MICROSOFT_CLIENT_ID',clientSecretEnv:'MICROSOFT_CLIENT_SECRET',authUrl:env=>`https://login.microsoftonline.com/${encodeURIComponent(env.MICROSOFT_TENANT_ID||'common')}/oauth2/v2.0/authorize`,tokenUrl:env=>`https://login.microsoftonline.com/${encodeURIComponent(env.MICROSOFT_TENANT_ID||'common')}/oauth2/v2.0/token`,scope:'openid profile email User.Read',pkce:true,oidc:true,note:'Microsoft Entra App-Registrierung; MICROSOFT_TENANT_ID optional (Standard common)'},
  github:{label:'GitHub',required:['GITHUB_CLIENT_ID','GITHUB_CLIENT_SECRET'],clientIdEnv:'GITHUB_CLIENT_ID',clientSecretEnv:'GITHUB_CLIENT_SECRET',authUrl:()=>'https://github.com/login/oauth/authorize',tokenUrl:'https://github.com/login/oauth/access_token',scope:'read:user user:email',pkce:true,note:'GitHub OAuth App'},
  discord:{label:'Discord',required:['DISCORD_CLIENT_ID','DISCORD_CLIENT_SECRET'],clientIdEnv:'DISCORD_CLIENT_ID',clientSecretEnv:'DISCORD_CLIENT_SECRET',authUrl:()=>'https://discord.com/oauth2/authorize',tokenUrl:'https://discord.com/api/oauth2/token',scope:'identify email',pkce:true,note:'Discord Developer Application'},
  x:{label:'X',required:['X_CLIENT_ID','X_CLIENT_SECRET'],clientIdEnv:'X_CLIENT_ID',clientSecretEnv:'X_CLIENT_SECRET',authUrl:()=>'https://x.com/i/oauth2/authorize',tokenUrl:'https://api.x.com/2/oauth2/token',scope:'tweet.read users.read users.email',pkce:true,note:'X Developer App, OAuth 2.0 vertraulicher Client'}
};
function socialProvider(id){return Object.prototype.hasOwnProperty.call(SOCIAL_PROVIDERS,id)?SOCIAL_PROVIDERS[id]:null}
function socialEnabled(env,id){const p=socialProvider(id);return !!p&&p.required.every(name=>typeof env[name]==='string'&&env[name].trim())}
function socialConfig(env){return Object.entries(SOCIAL_PROVIDERS).map(([id,p])=>({id,label:p.label,enabled:socialEnabled(env,id),note:p.note}))}
function socialRedirectUri(url,id){return `${url.origin}/api/auth/social/callback/${id}`}
function base64UrlBytes(bytes){let bin='';for(const b of bytes)bin+=String.fromCharCode(b);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function base64UrlText(text){return base64UrlBytes(new TextEncoder().encode(text))}
function base64UrlDecode(text){const pad='='.repeat((4-text.length%4)%4);const bin=atob((text+pad).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(bin,c=>c.charCodeAt(0))}
async function sha256Bytes(text){return new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))}
function timingSafeEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0}
function socialCookieName(url,kind){const secure=url.protocol==='https:';if(kind==='state')return secure?SOCIAL_STATE_COOKIE:'flivanto_oauth_state';return secure?SOCIAL_PENDING_COOKIE:'flivanto_social_pending'}
function socialSetCookie(url,kind,value,maxAge){const secure=url.protocol==='https:'?'; Secure':'';return `${socialCookieName(url,kind)}=${value}; HttpOnly${secure}; SameSite=Lax; Path=/api/auth/social; Max-Age=${maxAge}`}
function socialClearCookie(url,kind){return socialSetCookie(url,kind,'',0)}
function socialCookieValue(request,url,kind){return cookieValue(request,socialCookieName(url,kind))||cookieValue(request,kind==='state'?'flivanto_oauth_state':'flivanto_social_pending')}
let socialTablesReady=false;
async function ensureSocialTables(env){
  if(socialTablesReady)return;
  const creates=[
    `CREATE TABLE IF NOT EXISTS social_identities (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,provider TEXT NOT NULL,provider_user_id TEXT NOT NULL,email_at_link TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_login_at TEXT,UNIQUE(provider,provider_user_id),UNIQUE(user_id,provider))`,
    `CREATE TABLE IF NOT EXISTS oauth_states (state_hash TEXT PRIMARY KEY,provider TEXT NOT NULL,code_verifier TEXT,nonce TEXT,device_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS social_pending_logins (token_hash TEXT PRIMARY KEY,provider TEXT NOT NULL,provider_user_id TEXT NOT NULL,existing_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,email TEXT,email_verified INTEGER NOT NULL DEFAULT 0,display_name TEXT,username_hint TEXT,avatar_url TEXT,device_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    'CREATE INDEX IF NOT EXISTS idx_social_identities_user ON social_identities(user_id)',
    'CREATE INDEX IF NOT EXISTS idx_oauth_states_expires ON oauth_states(expires_at)',
    'CREATE INDEX IF NOT EXISTS idx_social_pending_expires ON social_pending_logins(expires_at)'
  ];
  for(const sql of creates)await env.DB.prepare(sql).run();
  socialTablesReady=true;
}
async function appleClientSecret(env){
  const pem=String(env.APPLE_PRIVATE_KEY||'').replace(/\\n/g,'\n');
  const b64=pem.replace(/-----BEGIN PRIVATE KEY-----/g,'').replace(/-----END PRIVATE KEY-----/g,'').replace(/\s/g,'');
  if(!b64)throw new Error('Apple private key missing');
  const key=await crypto.subtle.importKey('pkcs8',base64UrlDecode(b64.replace(/\+/g,'-').replace(/\//g,'_')),{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const now=Math.floor(Date.now()/1000);
  const header=base64UrlText(JSON.stringify({alg:'ES256',kid:env.APPLE_KEY_ID,typ:'JWT'}));
  const payload=base64UrlText(JSON.stringify({iss:env.APPLE_TEAM_ID,iat:now,exp:now+600,aud:'https://appleid.apple.com',sub:env.APPLE_CLIENT_ID}));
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
  const jwksUrl=providerId==='google'?'https://www.googleapis.com/oauth2/v3/certs':providerId==='apple'?'https://appleid.apple.com/auth/keys':'https://login.microsoftonline.com/common/discovery/v2.0/keys';
  let jwks=socialJwksCache.get(jwksUrl);
  if(!jwks||jwks.expires<Date.now()){
    const r=await fetch(jwksUrl,{headers:{accept:'application/json'}});
    if(!r.ok)throw new Error('jwks unavailable');
    jwks={keys:(await r.json()).keys||[],expires:Date.now()+3600000};
    socialJwksCache.set(jwksUrl,jwks);
  }
  const jwk=jwks.keys.find(k=>k.kid===header.kid);
  if(!jwk)throw new Error('signing key not found');
  const alg=header.alg;
  const importAlg=alg==='RS256'?{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'}:alg==='ES256'?{name:'ECDSA',namedCurve:'P-256'}:null;
  if(!importAlg)throw new Error('unsupported id_token alg');
  const key=await crypto.subtle.importKey('jwk',jwk,importAlg,false,['verify']);
  const verifyAlg=alg==='RS256'?{name:'RSASSA-PKCS1-v1_5'}:{name:'ECDSA',hash:'SHA-256'};
  const ok=await crypto.subtle.verify(verifyAlg,key,base64UrlDecode(sigB64),new TextEncoder().encode(`${headB64}.${payloadB64}`));
  if(!ok)throw new Error('id_token signature invalid');
  const now=Math.floor(Date.now()/1000);
  const clientId=env[SOCIAL_PROVIDERS[providerId].clientIdEnv];
  const audiences=Array.isArray(claims.aud)?claims.aud:[claims.aud];
  if(!audiences.includes(clientId)||!claims.sub||claims.exp<=now||claims.iat>now+300)throw new Error('id_token claims invalid');
  if(nonce&&claims.nonce!==nonce)throw new Error('id_token nonce invalid');
  if(providerId==='google'&&claims.iss!=='https://accounts.google.com'&&claims.iss!=='accounts.google.com')throw new Error('id_token issuer invalid');
  if(providerId==='apple'&&claims.iss!=='https://appleid.apple.com')throw new Error('id_token issuer invalid');
  if(providerId==='microsoft'){
    const tenant=env.MICROSOFT_TENANT_ID||'common';
    const expected=tenant==='common'?null:`https://login.microsoftonline.com/${tenant}/v2.0`;
    if(expected?claims.iss!==expected:!/^https:\/\/login\.microsoftonline\.com\/[0-9a-f-]{36}\/v2\.0$/i.test(claims.iss||''))throw new Error('id_token issuer invalid');
  }
  return claims;
}
function socialAvatar(v){return typeof v==='string'&&v.startsWith('https://')?v.slice(0,500):null}
function socialUsernameHint(v){
  if(typeof v!=='string')return null;
  const hint=v.trim().toLowerCase().replace(/^@/,'').replace(/[^a-z0-9._-]/g,'').slice(0,30);
  return hint.length>=3?hint:null;
}
async function socialTokenExchange(env,url,providerId,code,codeVerifier){
  const p=SOCIAL_PROVIDERS[providerId];
  const redirectUri=socialRedirectUri(url,providerId);
  const clientId=env[p.clientIdEnv];
  let response;
  if(providerId==='facebook'){
    const q=new URLSearchParams({client_id:clientId,client_secret:env[p.clientSecretEnv],redirect_uri:redirectUri,code});
    response=await fetch(`${p.tokenUrl}?${q}`,{headers:{accept:'application/json'}});
  }else if(providerId==='instagram'){
    const form=new FormData();
    form.set('client_id',clientId);form.set('client_secret',env[p.clientSecretEnv]);form.set('grant_type','authorization_code');form.set('redirect_uri',redirectUri);form.set('code',code);
    response=await fetch(p.tokenUrl,{method:'POST',body:form,headers:{accept:'application/json'}});
  }else{
    const form=new URLSearchParams();
    form.set('grant_type','authorization_code');form.set('code',code);form.set('redirect_uri',redirectUri);
    if(codeVerifier)form.set('code_verifier',codeVerifier);
    const headers={accept:'application/json','content-type':'application/x-www-form-urlencoded','user-agent':'Flivanto'};
    if(providerId==='x'){
      headers.authorization='Basic '+btoa(`${clientId}:${env[p.clientSecretEnv]}`);
    }else{
      form.set(p.clientIdParam||'client_id',clientId);
      form.set('client_secret',providerId==='apple'?await appleClientSecret(env):env[p.clientSecretEnv]);
    }
    const tokenUrl=typeof p.tokenUrl==='function'?p.tokenUrl(env):p.tokenUrl;
    response=await fetch(tokenUrl,{method:'POST',headers,body:form});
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
  const accessToken=tokenData.access_token;
  const bearer={authorization:`Bearer ${accessToken}`,accept:'application/json','user-agent':'Flivanto'};
  let data=null,claims=null;
  if(providerId==='google'||providerId==='microsoft'||providerId==='apple'){
    claims=await verifySocialIdToken(env,providerId,tokenData.id_token,nonce);
  }
  if(providerId==='google'){
    const r=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    if(data.sub!==claims.sub)throw new Error('provider subject mismatch');
    return {subject:String(data.sub),email:normalizeEmail(data.email)||null,emailVerified:data.email_verified===true||claims.email_verified===true,displayName:normalizeDisplayName(data.name)||null,usernameHint:socialUsernameHint((data.email||'').split('@')[0]),avatarUrl:socialAvatar(data.picture)};
  }
  if(providerId==='microsoft'){
    const r=await fetch('https://graph.microsoft.com/oidc/userinfo',{headers:bearer});
    if(r.ok)data=await r.json();
    const email=normalizeEmail((data&&data.email)||claims.email||claims.preferred_username)||null;
    return {subject:String(claims.sub),email:email&&isValidEmail(email)?email:null,emailVerified:claims.email_verified===true||(data&&data.email_verified===true),displayName:normalizeDisplayName((data&&data.name)||claims.name)||null,usernameHint:socialUsernameHint(email?email.split('@')[0]:''),avatarUrl:null};
  }
  if(providerId==='apple'){
    let firstName='',lastName='';
    try{const parsed=appleUserJson?JSON.parse(appleUserJson):null;firstName=parsed?.name?.firstName||'';lastName=parsed?.name?.lastName||''}catch(e){}
    const email=normalizeEmail(claims.email)||null;
    return {subject:String(claims.sub),email,emailVerified:claims.email_verified===true||claims.email_verified==='true',displayName:normalizeDisplayName(`${firstName} ${lastName}`)||null,usernameHint:socialUsernameHint(email?email.split('@')[0]:''),avatarUrl:null};
  }
  if(providerId==='facebook'){
    const proof=await hmacSha256Hex(env.FACEBOOK_CLIENT_SECRET,accessToken);
    const q=new URLSearchParams({fields:'id,name,email,picture.type(large)',access_token:accessToken,appsecret_proof:proof});
    const r=await fetch(`https://graph.facebook.com/me?${q}`,{headers:{accept:'application/json'}});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    const email=normalizeEmail(data.email)||null;
    return {subject:String(data.id),email,emailVerified:false,displayName:normalizeDisplayName(data.name)||null,usernameHint:socialUsernameHint(email?email.split('@')[0]:data.name),avatarUrl:socialAvatar(data.picture?.data?.url)};
  }
  if(providerId==='tiktok'){
    const subject=String(tokenData.open_id||'');
    if(!subject)throw new Error('provider subject missing');
    const r=await fetch('https://open.tiktokapis.com/v2/user/info/?fields=open_id,union_id,display_name,avatar_url',{headers:bearer});
    if(r.ok){const body=await r.json().catch(()=>({}));data=body.data?.user||null}
    if(data&&String(data.open_id)!==subject)throw new Error('provider subject mismatch');
    return {subject,email:null,emailVerified:false,displayName:normalizeDisplayName(data?.display_name)||null,usernameHint:null,avatarUrl:socialAvatar(data?.avatar_url)};
  }
  if(providerId==='instagram'){
    const subject=String(tokenData.user_id||'');
    if(!subject)throw new Error('provider subject missing');
    const q=new URLSearchParams({fields:'user_id,username,name,account_type,profile_picture_url',access_token:accessToken});
    const r=await fetch(`https://graph.instagram.com/me?${q}`,{headers:{accept:'application/json'}});
    if(r.ok)data=await r.json().catch(()=>null);
    return {subject,email:null,emailVerified:false,displayName:normalizeDisplayName(data?.name||data?.username)||null,usernameHint:socialUsernameHint(data?.username),avatarUrl:socialAvatar(data?.profile_picture_url)};
  }
  if(providerId==='github'){
    const r=await fetch('https://api.github.com/user',{headers:{...bearer,'x-github-api-version':'2022-11-28'}});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    let email=normalizeEmail(data.email)||null,emailVerified=false;
    const er=await fetch('https://api.github.com/user/emails',{headers:{...bearer,'x-github-api-version':'2022-11-28'}});
    if(er.ok){
      const emails=await er.json().catch(()=>[]);
      const chosen=(Array.isArray(emails)?emails:[]).find(x=>x.primary&&x.verified)||(Array.isArray(emails)?emails:[]).find(x=>x.verified);
      if(chosen){email=normalizeEmail(chosen.email);emailVerified=true}
    }
    return {subject:String(data.id),email,emailVerified,displayName:normalizeDisplayName(data.name||data.login)||null,usernameHint:socialUsernameHint(data.login),avatarUrl:socialAvatar(data.avatar_url)};
  }
  if(providerId==='discord'){
    const r=await fetch('https://discord.com/api/users/@me',{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    data=await r.json();
    const email=normalizeEmail(data.email)||null;
    return {subject:String(data.id),email,emailVerified:data.verified===true,displayName:normalizeDisplayName(data.global_name||data.username)||null,usernameHint:socialUsernameHint(data.username),avatarUrl:data.avatar?`https://cdn.discordapp.com/avatars/${data.id}/${data.avatar}.png`:null};
  }
  if(providerId==='x'){
    const r=await fetch('https://api.x.com/2/users/me?user.fields=username,name,profile_image_url,confirmed_email',{headers:bearer});
    if(!r.ok)throw new Error('provider profile failed');
    const body=await r.json().catch(()=>({}));
    data=body.data;
    if(!data||!data.id)throw new Error('provider subject missing');
    const email=normalizeEmail(data.confirmed_email)||null;
    return {subject:String(data.id),email,emailVerified:!!email,displayName:normalizeDisplayName(data.name||data.username)||null,usernameHint:socialUsernameHint(data.username),avatarUrl:socialAvatar(data.profile_image_url)};
  }
  throw new Error('unknown provider');
}
async function handleSocialStart(request,env,url){
  const body=await safeBody(request);
  const providerId=typeof body.provider==='string'?body.provider:'';
  const provider=socialProvider(providerId);
  if(!provider)return json({ok:false,code:'social_provider_unknown',error:'Dieses Netzwerk ist nicht vorgesehen.'},400);
  if(!socialEnabled(env,providerId))return json({ok:false,code:'social_not_activated',error:`${provider.label}-Anmeldung ist noch nicht aktiviert. Es fehlen die echten OAuth-Zugangsdaten des Betreibers.`},503);
  if(body.website)return json({ok:false,error:'Anmeldung abgelehnt'},400);
  if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
  if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
  if(typeof body.device_id!=='string'||!body.device_id.trim()||body.device_id.trim().length>256)return json({ok:false,code:'device_id_missing',error:'Geräte-ID fehlt. Bitte lade die Seite neu und versuche es erneut.'},400);
  await ensureSocialTables(env);
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
  const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
  const attemptHash=await sha256(`social:${providerId}:${ipHash}`);
  const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM login_attempts WHERE login_hash=? AND created_at>datetime('now','-15 minutes')").bind(attemptHash).first();
  if(attempts&&attempts.count>=10)return json({ok:false,error:'Zu viele Anmeldeversuche. Bitte später erneut versuchen.'},429,{'retry-after':'900'});
  await env.DB.prepare('INSERT INTO login_attempts (ip_hash,login_hash) VALUES (?,?)').bind(ipHash,attemptHash).run();
  const state=randomToken();
  const nonce=provider.oidc?randomToken():null;
  const codeVerifier=provider.pkce?(randomToken()+randomToken()).slice(0,96):null;
  const deviceHash=await sha256(body.device_id.trim());
  await env.DB.prepare("DELETE FROM oauth_states WHERE expires_at<=datetime('now')").run();
  await env.DB.prepare(`INSERT INTO oauth_states (state_hash,provider,code_verifier,nonce,device_hash,expires_at) VALUES (?,?,?,?,?,datetime('now','+${SOCIAL_STATE_MINUTES} minutes'))`).bind(await sha256(state),providerId,codeVerifier,nonce,deviceHash).run();
  const authUrl=new URL(provider.authUrl(env));
  authUrl.searchParams.set(provider.clientIdParam||'client_id',env[provider.clientIdEnv]);
  authUrl.searchParams.set('redirect_uri',socialRedirectUri(url,providerId));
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
  return json({ok:true,provider:providerId,authorize_url:authUrl.toString()},200,{'set-cookie':socialSetCookie(url,'state',state,SOCIAL_STATE_MINUTES*60)});
}
function socialRedirect(url,status,providerId,extraHeaders={}){
  const target=new URL('/',url.origin);
  target.searchParams.set('social',status);
  if(providerId)target.searchParams.set('provider',providerId);
  return new Response(null,{status:303,headers:responseHeaders({location:target.toString(),'cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff'},extraHeaders)});
}
async function handleSocialCallback(request,env,url,providerId){
  const provider=socialProvider(providerId);
  if(!provider||!socialEnabled(env,providerId))return socialRedirect(url,'not-activated',providerId);
  let code='',state='',providerError='',appleUserJson=null;
  if(request.method==='POST'){
    if(providerId!=='apple')return socialRedirect(url,'error',providerId);
    const form=await request.formData().catch(()=>null);
    if(!form)return socialRedirect(url,'error',providerId);
    code=String(form.get('code')||'');state=String(form.get('state')||'');providerError=String(form.get('error')||'');appleUserJson=form.get('user')?String(form.get('user')):null;
  }else{
    code=url.searchParams.get('code')||'';state=url.searchParams.get('state')||'';providerError=url.searchParams.get('error')||'';
  }
  if(providerError)return socialRedirect(url,'cancelled',providerId,{'set-cookie':socialClearCookie(url,'state')});
  if(!code||!/^[a-f0-9]{64}$/.test(state))return socialRedirect(url,'error',providerId,{'set-cookie':socialClearCookie(url,'state')});
  const cookieState=socialCookieValue(request,url,'state')||'';
  if(!timingSafeEqual(cookieState,state))return socialRedirect(url,'error',providerId,{'set-cookie':socialClearCookie(url,'state')});
  await ensureSocialTables(env);
  const stateHash=await sha256(state);
  const row=await env.DB.prepare("SELECT provider,code_verifier,nonce,device_hash FROM oauth_states WHERE state_hash=? AND provider=? AND used_at IS NULL AND expires_at>datetime('now')").bind(stateHash,providerId).first();
  if(!row)return socialRedirect(url,'error',providerId,{'set-cookie':socialClearCookie(url,'state')});
  const claim=await env.DB.prepare("UPDATE oauth_states SET used_at=CURRENT_TIMESTAMP WHERE state_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(stateHash).run();
  if(!claim.meta||!claim.meta.changes)return socialRedirect(url,'error',providerId,{'set-cookie':socialClearCookie(url,'state')});
  try{
    const tokenData=await socialTokenExchange(env,url,providerId,code,row.code_verifier);
    const profile=await socialProfile(env,providerId,tokenData,row.nonce,appleUserJson);
    if(!profile.subject||profile.subject.length>255)throw new Error('provider subject invalid');
    let existingUserId=null;
    const identity=await env.DB.prepare('SELECT user_id FROM social_identities WHERE provider=? AND provider_user_id=?').bind(providerId,profile.subject).first();
    if(identity)existingUserId=identity.user_id;
    else if(profile.email&&profile.emailVerified){
      const existing=await env.DB.prepare('SELECT id FROM users WHERE lower(email)=? AND email_verified_at IS NOT NULL').bind(profile.email).first();
      if(existing)existingUserId=existing.id;
    }
    if(existingUserId){
      const existing=await env.DB.prepare('SELECT is_banned FROM users WHERE id=?').bind(existingUserId).first();
      if(!existing||existing.is_banned)return socialRedirect(url,'error',providerId,{'set-cookie':socialClearCookie(url,'state')});
    }
    const pendingToken=randomToken();
    await env.DB.prepare("DELETE FROM social_pending_logins WHERE expires_at<=datetime('now')").run();
    await env.DB.prepare(`INSERT INTO social_pending_logins (token_hash,provider,provider_user_id,existing_user_id,email,email_verified,display_name,username_hint,avatar_url,device_hash,expires_at) VALUES (?,?,?,?,?,?,?,?,?,?,datetime('now','+${SOCIAL_PENDING_MINUTES} minutes'))`)
      .bind(await sha256(pendingToken),providerId,profile.subject,existingUserId,profile.email,profile.emailVerified?1:0,profile.displayName,profile.usernameHint,profile.avatarUrl,row.device_hash).run();
    const headers=new Headers();
    headers.append('set-cookie',socialClearCookie(url,'state'));
    headers.append('set-cookie',socialSetCookie(url,'pending',pendingToken,SOCIAL_PENDING_MINUTES*60));
    return socialRedirect(url,'complete',providerId,headers);
  }catch(e){
    return socialRedirect(url,'error',providerId,{'set-cookie':socialClearCookie(url,'state')});
  }
}
async function socialPendingRow(request,env,url){
  const pendingCookie=socialCookieValue(request,url,'pending')||'';
  if(!/^[a-f0-9]{64}$/.test(pendingCookie))return null;
  await ensureSocialTables(env);
  return env.DB.prepare("SELECT * FROM social_pending_logins WHERE token_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(await sha256(pendingCookie)).first();
}
async function handleSocialPending(request,env,url){
  const pending=await socialPendingRow(request,env,url);
  if(!pending)return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
  let requiresBirthdate=true,existingAccount=false;
  if(pending.existing_user_id){
    existingAccount=true;
    const user=await env.DB.prepare('SELECT birthdate FROM users WHERE id=?').bind(pending.existing_user_id).first();
    requiresBirthdate=!(user&&ageFromBirthdate(user.birthdate)!==null&&ageFromBirthdate(user.birthdate)>=18);
  }
  return json({ok:true,pending:{provider:pending.provider,label:SOCIAL_PROVIDERS[pending.provider].label,existing_account:existingAccount,requires_birthdate:requiresBirthdate,email:pending.email,email_verified:!!pending.email_verified,display_name:pending.display_name,username_hint:pending.username_hint,city:serverCity(request)}});
}
async function sendSocialDeviceChange(env,url,user,deviceHash){
  await ensureDeviceChangeTable(env);
  const recent=await env.DB.prepare("SELECT COUNT(*) AS count FROM device_change_tokens WHERE user_id=? AND created_at>datetime('now','-1 hour')").bind(user.id).first();
  if(recent&&recent.count>=DEVICE_CHANGE_MAX_PER_HOUR)return {ok:false,status:429,code:'device_change_rate_limited',error:'Es wurden schon mehrere Gerätewechsel-E-Mails angefordert. Bitte prüfe dein Postfach (auch Spam) und versuche es später erneut. Es wurde keine Anmeldung erstellt.'};
  await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL').bind(user.id).run();
  const changeToken=randomToken();
  await env.DB.prepare("INSERT INTO device_change_tokens (user_id,new_device_hash,token_hash,expires_at) VALUES (?,?,?,datetime('now','+"+DEVICE_CHANGE_TOKEN_MINUTES+" minutes'))").bind(user.id,deviceHash,await sha256(changeToken)).run();
  const sent=await sendDeviceChangeEmail(env,user,`${url.origin}/api/confirm-device-change?token=${changeToken}`);
  if(!sent){
    await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE token_hash=?').bind(await sha256(changeToken)).run();
    return {ok:false,status:503,code:'device_change_email_unavailable',error:'Gerätewechsel: Die Bestätigungs-E-Mail konnte gerade nicht gesendet werden. Es wurde nichts geändert und keine Anmeldung erstellt.'};
  }
  return {ok:false,status:409,code:'device_change_required',email_sent:true,error:'Gerätewechsel: Dieses Konto ist schon mit einem anderen Gerät verbunden. Wir haben dir eine E-Mail mit einem Bestätigungslink gesendet (30 Minuten gültig, bitte auch Spam prüfen). Erst danach kannst du dich hier anmelden.'};
}
async function handleSocialComplete(request,env,url){
  await ensureDatingTables(env); // Profil-Spalten mit show_city/show_distance Default 0
  const body=await safeBody(request);
  if(body.website)return json({ok:false,error:'Anmeldung abgelehnt'},400);
  if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
  if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
  if(typeof body.device_id!=='string'||!body.device_id.trim()||body.device_id.trim().length>256)return json({ok:false,code:'device_id_missing',error:'Geräte-ID fehlt. Bitte lade die Seite neu und versuche es erneut.'},400);
  const pending=await socialPendingRow(request,env,url);
  if(!pending)return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
  const deviceHash=await sha256(body.device_id.trim());
  if(!timingSafeEqual(deviceHash,pending.device_hash))return json({ok:false,code:'social_device_mismatch',error:'Diese Social-Anmeldung wurde auf einem anderen Gerät gestartet. Bitte starte sie auf diesem Gerät erneut.'},409);
  const claimPending=async()=>{
    const claim=await env.DB.prepare("UPDATE social_pending_logins SET used_at=CURRENT_TIMESTAMP WHERE token_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(pending.token_hash).run();
    return !!(claim.meta&&claim.meta.changes);
  };
  const boundDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();
  if(pending.existing_user_id){
    const user=await env.DB.prepare('SELECT id,username,display_name,email,city,birthdate,email_verified_at,is_admin,is_banned FROM users WHERE id=?').bind(pending.existing_user_id).first();
    if(!user||user.is_banned)return json({ok:false,error:'Dieses Konto ist gesperrt'},403);
    const age=ageFromBirthdate(user.birthdate);
    if(age===null||age<18){
      const check=validateRegistrationBirthdate(body.birthdate);
      if(!check.ok)return json({ok:false,error:check.error,code:check.code},check.status);
      if(user.birthdate&&age!==null&&age<18)return json({ok:false,code:'under_18',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'},403);
      await env.DB.prepare('UPDATE users SET birthdate=? WHERE id=?').bind(check.birthdate,user.id).run();
      user.birthdate=check.birthdate;
    }
    if(boundDevice&&boundDevice.user_id!==user.id)return json({ok:false,code:'device_bound_to_other_account',error:'Dieses Gerät ist schon mit einem anderen Flivanto-Konto verbunden. Pro Gerät ist nur ein Konto erlaubt, deshalb wurde keine Anmeldung erstellt.'},409);
    if(!boundDevice){
      const accountDevice=await env.DB.prepare('SELECT device_hash FROM device_accounts WHERE user_id=?').bind(user.id).first();
      if(accountDevice){
        if(!(await claimPending()))return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
        const change=await sendSocialDeviceChange(env,url,user,deviceHash);
        return json({ok:false,code:change.code,email_sent:!!change.email_sent,error:change.error},change.status,{'set-cookie':socialClearCookie(url,'pending')});
      }
    }
    if(!(await claimPending()))return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
    const identity=await env.DB.prepare('SELECT user_id FROM social_identities WHERE provider=? AND provider_user_id=?').bind(pending.provider,pending.provider_user_id).first();
    if(identity&&identity.user_id!==user.id)return json({ok:false,error:'Dieses Netzwerk-Konto ist schon mit einem anderen Flivanto-Konto verbunden.'},409,{'set-cookie':socialClearCookie(url,'pending')});
    await env.DB.batch([
      env.DB.prepare('INSERT OR IGNORE INTO social_identities (user_id,provider,provider_user_id,email_at_link,last_login_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP)').bind(user.id,pending.provider,pending.provider_user_id,pending.email),
      env.DB.prepare('UPDATE social_identities SET last_login_at=CURRENT_TIMESTAMP WHERE provider=? AND provider_user_id=? AND user_id=?').bind(pending.provider,pending.provider_user_id,user.id),
      env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(user.id),
      env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(user.id)
    ]);
    if(!boundDevice)await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,user.id).run();
    else await env.DB.prepare('UPDATE device_accounts SET last_seen_at=CURRENT_TIMESTAMP WHERE device_hash=?').bind(deviceHash).run();
    if(!user.email_verified_at){
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
      await env.DB.prepare('UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL').bind(user.id).run();
      const verificationValue=randomToken();
      await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(user.id,await sha256(verificationValue)).run();
      const sent=await sendVerificationEmail(env,user.email,user.display_name,`${url.origin}/api/verify-email?token=${verificationValue}`);
      return json({ok:false,code:'email_not_verified',email_sent:sent,error:sent?'Bitte bestätige zuerst deine E-Mail-Adresse. Wir haben dir eine neue Bestätigungs-E-Mail gesendet.':'Bitte bestätige zuerst deine E-Mail-Adresse. Die E-Mail konnte gerade nicht gesendet werden.'},403,{'set-cookie':socialClearCookie(url,'pending')});
    }
    const sessionTokenValue=await createSession(env,user.id);
    const headers=new Headers();
    headers.append('set-cookie',sessionSetCookie(url,sessionTokenValue));
    headers.append('set-cookie',socialClearCookie(url,'pending'));
    return json({ok:true,user:publicUser(user),provider:pending.provider,session:{expires_in:SESSION_MAX_AGE}},200,headers);
  }
  const username=normalizeUsername(body.username||pending.username_hint);
  const displayName=normalizeDisplayName(body.display_name||pending.display_name);
  const email=normalizeEmail(body.email||pending.email);
  if(!username||!displayName||!email||!body.birthdate)return json({ok:false,error:'Benutzername, Name, E-Mail und Geburtstag sind Pflicht'},400);
  const birthdateCheck=validateRegistrationBirthdate(body.birthdate);
  if(!birthdateCheck.ok)return json({ok:false,error:birthdateCheck.error,code:birthdateCheck.code},birthdateCheck.status);
  if(!isValidUsername(username))return json({ok:false,code:'username_invalid',error:'Benutzername: bitte 3 bis 30 Zeichen, nur Buchstaben, Zahlen, Punkt, Unterstrich oder Bindestrich (keine Leerzeichen).'},400);
  if(!isValidEmail(email))return json({ok:false,code:'email_invalid',error:'Bitte eine gültige E-Mail-Adresse eingeben.'},400);
  if(displayName.length>50)return json({ok:false,code:'display_name_invalid',error:'Anzeigename: bitte höchstens 50 Zeichen.'},400);
  const city=serverCity(request);
  if(!city)return json({ok:false,error:CITY_UNDETECTED_ERROR,code:'city_not_detected'},503);
  if(boundDevice)return json({ok:false,code:'device_already_registered',error:'Auf diesem Gerät gibt es schon ein Flivanto-Konto. Nur ein Konto pro Gerät ist erlaubt. Bitte melde dich mit dem vorhandenen Konto an.'},409);
  const existingUser=await env.DB.prepare('SELECT id FROM users WHERE lower(username)=? OR lower(email)=?').bind(username,email).first();
  if(existingUser)return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich mit dem vorhandenen Konto an; eine Verknüpfung mit unverifizierter Netzwerk-E-Mail ist aus Sicherheitsgründen nicht möglich.'},409);
  const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS registration_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,email TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
  const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,email).first();
  if(attempts&&attempts.count>=5)return json({ok:false,error:'Zu viele Versuche. Bitte später erneut versuchen.'},429);
  if(!(await claimPending()))return json({ok:false,code:'social_pending_missing',error:'Die Social-Anmeldung ist abgelaufen. Bitte starte sie erneut.'},410);
  await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,email).run();
  const providerEmailVerified=!!pending.email_verified&&pending.email&&normalizeEmail(pending.email)===email;
  const result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,avatar_url,city,birthdate,email_verified_at) VALUES (?,?,?,?,?,?,?,CASE WHEN ? THEN CURRENT_TIMESTAMP ELSE NULL END)')
    .bind(username,displayName,email,null,pending.avatar_url,city,birthdateCheck.birthdate,providerEmailVerified?1:0).run();
  const userId=result.meta.last_row_id;
  await env.DB.batch([
    env.DB.prepare('INSERT INTO social_identities (user_id,provider,provider_user_id,email_at_link,last_login_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP)').bind(userId,pending.provider,pending.provider_user_id,pending.email),
    env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(userId),
    env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId),
    env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,userId)
  ]);
  const user=await env.DB.prepare('SELECT id,username,display_name,email,city,is_admin FROM users WHERE id=?').bind(userId).first();
  if(!providerEmailVerified){
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    const verificationValue=randomToken();
    await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,await sha256(verificationValue)).run();
    const sent=await sendVerificationEmail(env,email,displayName,`${url.origin}/api/verify-email?token=${verificationValue}`);
    return json({ok:true,created:true,email_verified:false,email_sent:sent,city,message:sent?'Konto erstellt. Bitte bestätige deine E-Mail-Adresse über den Link in deinem Postfach; danach kommst du direkt in die App.':'Konto erstellt, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte lasse sie dir im Anmeldebereich erneut senden.'},201,{'set-cookie':socialClearCookie(url,'pending')});
  }
  const sessionTokenValue=await createSession(env,userId);
  const headers=new Headers();
  headers.append('set-cookie',sessionSetCookie(url,sessionTokenValue));
  headers.append('set-cookie',socialClearCookie(url,'pending'));
  return json({ok:true,created:true,email_verified:true,user:publicUser(user),provider:pending.provider,city,session:{expires_in:SESSION_MAX_AGE}},201,headers);
}

async function paypalToken(env){const base=env.PAYPAL_ENV==='live'?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com';const r=await fetch(base+'/v1/oauth2/token',{method:'POST',headers:{authorization:'Basic '+btoa(env.PAYPAL_CLIENT_ID+':'+env.PAYPAL_CLIENT_SECRET),'content-type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});const d=await r.json();if(!r.ok)throw new Error('PayPal Anmeldung fehlgeschlagen');return {base,token:d.access_token}}
async function handleApiRequest(context){
 const {request,env}=context;const url=new URL(request.url);const path=url.pathname.replace(/^\/api\/?/,'');
 // Shop bleibt deaktiviert: Gate vor DB/Session/Zahlung. Erst nach bewusster
 // Freigabe UND Session-Umbau aller Shop-Routen (kein body.user_id) aendern.
 const SHOP_ENABLED=false;
 const SHOP_ROUTES=new Set(['create-paypal-order','paypal-return','create-checkout-session','stripe-webhook','send-gift','request-payout','admin/payouts']);
 if(!SHOP_ENABLED&&SHOP_ROUTES.has(path))return json({ok:false,error:'Der Shop ist deaktiviert'},410);
 if(request.method!=='GET'&&!(request.method==='POST'&&path==='auth/social/callback/apple')&&!csrfOk(request,url))return json({ok:false,error:'Ungültige Herkunft'},403);
 // location-info braucht keine DB: nur die eigene Cloudflare-Stadt des Aufrufers.
 if(request.method==='GET'&&path==='location-info'){const city=serverCity(request);return json(city?{ok:true,city,city_detected:true}:{ok:true,city:null,city_detected:false,message:CITY_UNDETECTED_ERROR})}
 if(request.method==='GET'&&path==='auth/social/config'){return json({ok:true,providers:socialConfig(env)})}
 if(request.method==='POST'&&path==='auth/social/start'&&!env.DB){const body=await safeBody(request);const provider=socialProvider(body.provider);if(!provider)return json({ok:false,code:'social_provider_unknown',error:'Dieses Netzwerk ist nicht vorgesehen.'},400);if(!socialEnabled(env,body.provider))return json({ok:false,code:'social_not_activated',error:`${provider.label}-Anmeldung ist noch nicht aktiviert. Es fehlen die echten OAuth-Zugangsdaten des Betreibers.`},503);return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503)}
 if((request.method==='GET'||request.method==='POST')&&path.startsWith('auth/social/callback/')&&!env.DB){const providerId=path.slice('auth/social/callback/'.length);if(!socialProvider(providerId)||!socialEnabled(env,providerId))return socialRedirect(url,'not-activated',providerId);return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503)}
 if(!env.DB)return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503);
 try{
  if(request.method==='GET'&&(path===''||path==='health')){return json({ok:true,app:'Flivanto',database:'connected',shop_enabled:false,upload_enabled:UPLOAD_ENABLED,media_storage:false,email_verification:!!((env.RESEND_API_KEY||env.BREVO_API_KEY)&&env.EMAIL_FROM),social_login:socialConfig(env).filter(p=>p.enabled).map(p=>p.id)})}
  if(request.method==='GET'&&path==='profiles'){return json({ok:false,error:'Bitte Dating-Entdecken verwenden'},410)}
  if(request.method==='GET'&&path==='me'){
    const auth=await requireUser(request,env);if(auth.error)return auth.error;
    return json({ok:true,user:publicUser(auth.user)});
  }
  if(request.method==='POST'&&path==='auth/social/start'){return handleSocialStart(request,env,url)}
  if((request.method==='GET'||request.method==='POST')&&path.startsWith('auth/social/callback/')){return handleSocialCallback(request,env,url,path.slice('auth/social/callback/'.length))}
  if(request.method==='GET'&&path==='auth/social/pending'){return handleSocialPending(request,env,url)}
  if(request.method==='POST'&&path==='auth/social/complete'){return handleSocialComplete(request,env,url)}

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
      dating_visible:!!loaded.p.dating_visible,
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
    const after=await loadOwnProfile(env,me);
    if(!after)return json({ok:false,error:'Profil konnte nicht erneut geladen werden'},500);
    return json({ok:true,profile:profileEditView(after.u,after.p),matches_dissolved:matchesDissolved});
  }
  if(request.method==='GET'&&path==='feed'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);
    const meId=auth.user.id;
    // Stadt nur bei ausdruecklichem show_city=1 des Creators; die eigene
    // Stadt sieht man beim eigenen Video. Kein Profil/NULL/0 = keine Stadt.
    // Sichtbarkeit wie Like/Kommentare (visibleVideoWhere), Like-Zaehler
    // nur von berechtigten Personen. DB-Fehler sind ehrlich 500 (aeusserer
    // Catch), kein Fake-"keine Videos". Antwort als Allowlist.
    const rows=await env.DB.prepare(`SELECT v.id,v.title,v.description,v.video_url,v.thumbnail_url,v.views,v.created_at,u.id AS user_id,u.username,u.display_name,CASE WHEN u.id=? OR COALESCE(p.show_city,0)=1 THEN u.city ELSE NULL END AS city,(SELECT COUNT(*) FROM video_likes vl JOIN users lu ON lu.id=vl.user_id WHERE vl.video_id=v.id AND ${eligibleTarget('lu')}) AS likes_count,(SELECT COUNT(*) FROM comments c JOIN users cu ON cu.id=c.user_id WHERE c.video_id=v.id AND ${eligibleTarget('cu')}) AS comments_count,EXISTS(SELECT 1 FROM video_likes mine WHERE mine.video_id=v.id AND mine.user_id=?) AS liked_by_me,EXISTS(SELECT 1 FROM follows f WHERE f.follower_id=? AND f.following_id=v.user_id) AS following_by_me FROM videos v JOIN users u ON u.id=v.user_id LEFT JOIN profiles p ON p.user_id=u.id WHERE ${visibleVideoWhere()} ORDER BY v.created_at DESC LIMIT 30`).bind(meId,meId,meId,meId,meId,meId,meId,meId,meId).all();
    const videos=(rows.results||[])
      .map(v=>({id:v.id,title:v.title,description:v.description,video_url:v.video_url,thumbnail_url:v.thumbnail_url,views:v.views,created_at:v.created_at,user_id:v.user_id,username:v.username,display_name:v.display_name,city:v.city||null,likes_count:v.likes_count,comments_count:v.comments_count,liked_by_me:v.liked_by_me,following_by_me:v.following_by_me}));
    return json({ok:true,videos,empty_reason:videos.length?null:'no_videos'});
  }
  if(request.method==='GET'&&path==='live'){const auth=await requireAdult(request,env);if(auth.error)return auth.error;return json({ok:true,live:[],empty_reason:'no_live'})}
  if(request.method==='GET'&&path==='search'){const auth=await requireAdult(request,env);if(auth.error)return auth.error;return json({ok:true,results:[],empty_reason:'no_results'})}
  if(request.method==='GET'&&path==='wallet'){
    const auth=await requireUser(request,env);if(auth.error)return auth.error;
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    await env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(auth.user.id).run();
    const w=await env.DB.prepare('SELECT coins,diamonds FROM wallets WHERE user_id=?').bind(auth.user.id).first();
    return json({ok:true,coins:w?.coins||0,diamonds:w?.diamonds||0,shop_enabled:false});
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
            await sendVerificationEmail(env,user.email,user.display_name,`${url.origin}/api/verify-email?token=${token}`);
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
    if(typeof body.device_id!=='string'||!body.device_id.trim())return json({ok:false,code:'device_id_missing',error:'Geräte-ID fehlt. Bitte lade die Seite neu und versuche es erneut.'},400);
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
    const deviceHash=await sha256(body.device_id.trim());
    const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();
    if(existingDevice)return json({ok:false,code:'device_already_registered',error:'Auf diesem Gerät gibt es schon ein Flivanto-Konto. Nur ein Konto pro Gerät ist erlaubt. Wenn du dich schon registriert hast, melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
    const existingUser=await env.DB.prepare('SELECT id FROM users WHERE lower(username)=? OR lower(email)=?').bind(username,email).first();
    if(existingUser)return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
    await ensureDatingTables(env); // Profil-Spalten mit show_city/show_distance Default 0
    const passwordHash=await hashPassword(body.password);
    const result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,bio,city,birthdate) VALUES (?,?,?,?,?,?,?)').bind(username,displayName,email,passwordHash,cleanText(body.bio,200)||null,city,birthdateCheck.birthdate).run();
    const userId=result.meta.last_row_id;await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(userId),env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId)]);await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,userId).run();const token=randomToken();const tokenHash=await sha256(token);
    await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,tokenHash).run();
    const link=`${url.origin}/api/verify-email?token=${token}`;
    const sent=await sendVerificationEmail(env,email,displayName,link);
    return json({ok:true,id:userId,city,email_sent:sent,message:sent?'Bitte prüfe dein E-Mail-Postfach und klicke auf den Bestätigungslink. Keine Mail bekommen? Im Anmeldebereich kannst du sie erneut senden lassen.':'Konto erstellt, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte lasse sie dir im Anmeldebereich erneut senden.'},201);
  }
  if(request.method==='GET'&&path==='verify-email'){
    // Nur Zwischenseite, NICHTS aendern, kein DB-Lookup (Scanner/Prefetch).
    // Die Seite bestaetigt automatisch per POST mit Geraete-ID.
    const token=url.searchParams.get('token')||'';
    if(!/^[a-f0-9]{64}$/.test(token))
      return html('<h1>Link ungültig oder abgelaufen</h1><p>Bitte melde dich an oder fordere im Anmeldebereich eine neue Bestätigungs-E-Mail an.</p>',400);
    return verifyEmailPage(token);
  }
  if(request.method==='POST'&&path==='verify-email'){
    // Auto-Login nur auf dem gebundenen (oder noch freien, ungebundenen)
    // Geraet. Fremdes Geraet: E-Mail gilt als bestaetigt (Mail-Besitz
    // bewiesen), aber KEINE Session und keine stille Umbindung - die
    // Anmeldung mit Passwort startet dann den Geraetewechsel per E-Mail
    // (Runde 14). Gesperrt/Alter ausserhalb 18-120 (Berlin): Token
    // verbraucht, keine Verifizierung, keine Session.
    const body=await safeBody(request);
    const token=typeof body.token==='string'?body.token:'';
    const invalid=()=>json({ok:false,code:'verify_invalid',error:'Dieser Link ist ungültig, abgelaufen oder wurde schon benutzt. Falls du dich schon registriert hast, melde dich einfach an – oder lasse dir im Anmeldebereich eine neue Bestätigungs-E-Mail senden.'},400);
    if(!/^[a-f0-9]{64}$/.test(token))return invalid();
    if(typeof body.device_id!=='string'||!body.device_id.trim()||body.device_id.trim().length>256)
      return json({ok:false,code:'device_id_missing',error:'Geräte-ID fehlt. Bitte lade die Seite neu und versuche es erneut.'},400);
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS device_accounts (device_hash TEXT PRIMARY KEY,user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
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
    const deviceHash=await sha256(body.device_id.trim());
    const boundDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();
    if(boundDevice&&boundDevice.user_id!==row.user_id)
      return json({ok:true,verified:true,session:false,code:'verified_device_other_account',redirect:'/?verified-other=1',message:'✅ E-Mail bestätigt. Aber dieses Gerät ist schon mit einem anderen Flivanto-Konto verbunden – pro Gerät ist nur ein Konto erlaubt, deshalb wurdest du hier nicht angemeldet. Bitte öffne Flivanto auf dem Gerät, mit dem du dich registriert hast, und melde dich dort an.'});
    const accountDevice=await env.DB.prepare('SELECT device_hash FROM device_accounts WHERE user_id=?').bind(row.user_id).first();
    if(accountDevice&&accountDevice.device_hash!==deviceHash)
      return json({ok:true,verified:true,session:false,code:'verified_device_change_needed',redirect:'/?verified-device=1',message:'✅ E-Mail bestätigt. Dieses Gerät ist aber nicht das Gerät, mit dem du dich registriert hast (oder der Link wurde in einer anderen App/einem anderen Browser geöffnet). Melde dich hier mit deinem Passwort an – dann senden wir dir einen Gerätewechsel-Link per E-Mail. Erst nach dessen Bestätigung ist dieses Gerät verbunden.'});
    if(!accountDevice){
      try{await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,row.user_id).run()}
      catch(e){if(e&&/unique|constraint/i.test(String(e.message||e)))return json({ok:true,verified:true,session:false,code:'verified_device_change_needed',redirect:'/?verified-device=1',message:'✅ E-Mail bestätigt. Die Gerätebindung hat sich gerade geändert – bitte melde dich an, dann startet ggf. der Gerätewechsel per E-Mail.'});throw e}
    }else{
      await env.DB.prepare('UPDATE device_accounts SET last_seen_at=CURRENT_TIMESTAMP WHERE device_hash=?').bind(deviceHash).run();
    }
    // Frische Session, alte Sessions widerrufen (keine Fixation/Alt-Session).
    await ensureSessionsTable(env);
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(row.user_id).run();
    const sessionTokenValue=await createSession(env,row.user_id);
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
      const found=await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned FROM users WHERE lower(username)=? OR lower(email)=?').bind(candidate,candidate).first();
      if(found&&await checkPassword(body.password||'',found.password_hash)){user=found;break}
      if(found&&!user)user=found;
    }
    if(!user||!(await checkPassword(body.password||'',user.password_hash)))return json({ok:false,error:'Login oder Passwort falsch'},401);
    if(user.is_banned)return json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt'},403);
    if(!user.email_verified_at)return json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse. Keine Mail bekommen? Lasse dir unten eine neue Bestätigungs-E-Mail senden.'},403);
    // Geraetewechsel (Runde 14): ein Konto = ein Geraet, device_id ist
    // auch beim Login Pflicht (sonst waere die Bindung umgehbar).
    // Reihenfolge wichtig: Passwort/Sperre/Verifizierung sind oben schon
    // geprueft, Geraete-Infos gehen also nur an den Passwort-Inhaber
    // (keine Enumeration fuer Unbekannt/falsches Passwort = weiter 401).
    if(typeof body.device_id!=='string'||!body.device_id.trim()||body.device_id.trim().length>256)
      return json({ok:false,code:'device_id_missing',error:'Geräte-ID fehlt. Bitte lade die Seite neu und versuche es erneut.'},400);
    {
      const deviceHash=await sha256(body.device_id.trim());
      const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();
      if(existingDevice&&existingDevice.user_id!==user.id)
        return json({ok:false,code:'device_bound_to_other_account',error:'Dieses Gerät ist schon mit einem anderen Flivanto-Konto verbunden. Pro Gerät ist nur ein Konto erlaubt, deshalb wurde keine Anmeldung erstellt. Ein Gerätewechsel auf ein Gerät, das schon einem anderen Konto gehört, ist nicht möglich – bitte nutze ein freies Gerät oder wende dich an den Support.'},409);
      if(!existingDevice){
        const accountDevice=await env.DB.prepare('SELECT device_hash FROM device_accounts WHERE user_id=?').bind(user.id).first();
        if(accountDevice){
          // Neues, freies Geraet + Konto am alten Geraet: keine Session,
          // keine stille Umbindung. Einmal-Link an die verifizierte
          // E-Mail; Token nur gehasht, 30 Min., alte Links entwertet,
          // max. 3 Links/Stunde pro Konto (Login-Limit 10/15 Min. gilt
          // zusaetzlich). Versandfehler wird ehrlich gemeldet.
          await ensureDeviceChangeTable(env);
          const recent=await env.DB.prepare("SELECT COUNT(*) AS count FROM device_change_tokens WHERE user_id=? AND created_at>datetime('now','-1 hour')").bind(user.id).first();
          if(recent&&recent.count>=DEVICE_CHANGE_MAX_PER_HOUR)
            return json({ok:false,code:'device_change_rate_limited',error:'Es wurden schon mehrere Gerätewechsel-E-Mails angefordert. Bitte prüfe dein Postfach (auch Spam) und versuche es später erneut. Es wurde keine Anmeldung erstellt.'},429,{'retry-after':'3600'});
          await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL').bind(user.id).run();
          const changeToken=randomToken();
          await env.DB.prepare("INSERT INTO device_change_tokens (user_id,new_device_hash,token_hash,expires_at) VALUES (?,?,?,datetime('now','+"+DEVICE_CHANGE_TOKEN_MINUTES+" minutes'))").bind(user.id,deviceHash,await sha256(changeToken)).run();
          const sent=await sendDeviceChangeEmail(env,user,`${url.origin}/api/confirm-device-change?token=${changeToken}`);
          if(!sent){
            await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE token_hash=?').bind(await sha256(changeToken)).run();
            return json({ok:false,code:'device_change_email_unavailable',error:'Gerätewechsel: Die Bestätigungs-E-Mail konnte gerade nicht gesendet werden. Es wurde nichts geändert und keine Anmeldung erstellt. Bitte versuche es später erneut oder wende dich an den Support.'},503);
          }
          return json({ok:false,code:'device_change_required',email_sent:true,expires_in_minutes:DEVICE_CHANGE_TOKEN_MINUTES,error:'Gerätewechsel: Dieses Konto ist schon mit einem anderen Gerät verbunden. Wir haben dir eine E-Mail mit einem Bestätigungslink gesendet (30 Minuten gültig, bitte auch Spam prüfen). Erst nach der Bestätigung ist dieses Gerät verbunden und alle bisherigen Anmeldungen werden widerrufen. Bis dahin wurde keine Anmeldung erstellt.'},409);
        }
      }
      try{
        await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?) ON CONFLICT(device_hash) DO UPDATE SET last_seen_at=CURRENT_TIMESTAMP').bind(deviceHash,user.id).run();
      }catch(e){
        if(e&&/unique|constraint/i.test(String(e.message||e)))
          return json({ok:false,code:'device_change_conflict',error:'Die Gerätebindung hat sich gerade geändert. Es wurde keine Anmeldung erstellt – bitte melde dich erneut an, dann startet der Gerätewechsel per E-Mail.'},409);
        throw e;
      }
    }
    const sessionTokenValue=await createSession(env,user.id);
    return json({ok:true,user:publicUser(user),session:{expires_in:SESSION_MAX_AGE}},200,{'set-cookie':sessionSetCookie(url,sessionTokenValue)});
  }
  if(request.method==='GET'&&path==='confirm-device-change'){
    // Nur Formular anzeigen, NICHTS aendern (Mail-Prefetch/Scanner).
    // Kein DB-Lookup: Seite verraet nicht, ob der Token existiert.
    const token=url.searchParams.get('token')||'';
    if(!/^[a-f0-9]{64}$/.test(token))
      return html('<h1>Link ungültig oder abgelaufen</h1><p>Bitte melde dich auf dem neuen Gerät erneut an, um einen neuen Gerätewechsel-Link zu bekommen.</p>',400);
    return deviceChangeConfirmPage(token);
  }
  if(request.method==='POST'&&path==='confirm-device-change'){
    const body=await safeBody(request);
    if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
    // Generisch fuer ungueltig/abgelaufen/verbraucht/falsches Passwort:
    // keine Auskunft, welcher Teil falsch war.
    const invalid=()=>json({ok:false,code:'device_change_invalid',error:'Dieser Link ist ungültig oder abgelaufen, oder das Passwort ist falsch. Bitte melde dich auf dem neuen Gerät erneut an, um einen neuen Link zu bekommen.'},400);
    const token=typeof body.token==='string'?body.token:'';
    if(!/^[a-f0-9]{64}$/.test(token))return invalid();
    await ensureDeviceChangeTable(env);
    const row=await env.DB.prepare("SELECT t.id,t.user_id,t.new_device_hash,t.attempts,u.username,u.display_name,u.email,u.email_verified_at,u.is_banned,u.password_hash FROM device_change_tokens t JOIN users u ON u.id=t.user_id WHERE t.token_hash=? AND t.used_at IS NULL AND t.expires_at>datetime('now')").bind(await sha256(token)).first();
    if(!row)return invalid();
    if(row.attempts>=DEVICE_CHANGE_MAX_ATTEMPTS||row.is_banned||!row.email_verified_at){
      await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=?').bind(row.id).run();
      return invalid();
    }
    if(row.password_hash&&!(await checkPassword(typeof body.password==='string'?body.password:'',row.password_hash))){
      await env.DB.prepare('UPDATE device_change_tokens SET attempts=attempts+1,used_at=CASE WHEN attempts+1>=? THEN CURRENT_TIMESTAMP ELSE used_at END WHERE id=?').bind(DEVICE_CHANGE_MAX_ATTEMPTS,row.id).run();
      return invalid();
    }
    // Zielgeraet koennte inzwischen einem anderen Konto gehoeren:
    // dann kein Wechsel, fremde Bindung bleibt unangetastet.
    const bound=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(row.new_device_hash).first();
    if(bound&&bound.user_id!==row.user_id){
      await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=?').bind(row.id).run();
      return json({ok:false,code:'device_bound_to_other_account',error:'Dieses Gerät ist inzwischen mit einem anderen Flivanto-Konto verbunden. Pro Gerät ist nur ein Konto erlaubt, der Gerätewechsel wurde nicht ausgeführt.'},409);
    }
    // Token atomar beanspruchen (genau ein Erfolg, kein Replay).
    const claim=await env.DB.prepare("UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=? AND used_at IS NULL AND expires_at>datetime('now')").bind(row.id).run();
    if(!claim.meta||!claim.meta.changes)return invalid();
    try{
      const upd=await env.DB.prepare('UPDATE device_accounts SET device_hash=?,last_seen_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(row.new_device_hash,row.user_id).run();
      if(!upd.meta||!upd.meta.changes)
        await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(row.new_device_hash,row.user_id).run();
    }catch(e){
      if(e&&/unique|constraint/i.test(String(e.message||e)))
        return json({ok:false,code:'device_change_conflict',error:'Der Gerätewechsel konnte nicht ausgeführt werden, weil sich die Gerätebindung gerade geändert hat. Bitte melde dich auf dem neuen Gerät erneut an.'},409);
      throw e;
    }
    // Alle alten Sessions widerrufen, keine neue Session automatisch:
    // Anmeldung danach normal auf dem neuen Geraet.
    await ensureSessionsTable(env);
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(row.user_id).run();
    await env.DB.prepare('UPDATE device_change_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL').bind(row.user_id).run();
    const notified=await sendDeviceChangedEmail(env,row);
    return json({ok:true,device_changed:true,sessions_revoked:true,notification_email_sent:notified,message:'Gerät gewechselt. Alle bisherigen Anmeldungen wurden widerrufen. Bitte melde dich jetzt auf diesem Gerät neu an.'});
  }
  if(request.method==='POST'&&path==='create-paypal-order'){
    if(!env.PAYPAL_CLIENT_ID||!env.PAYPAL_CLIENT_SECRET)return json({ok:false,error:'PayPal Business ist noch nicht verbunden'},503);
    const body=await request.json();const packages={100:149,500:699,1000:1299,5000:5999,10000:10999,50000:49999};if(packages[body.coins]!==body.amount_cents)return json({ok:false,error:'Ungültiges Coin-Paket'},400);
    const {base,token}=await paypalToken(env);const r=await fetch(base+'/v2/checkout/orders',{method:'POST',headers:{authorization:`Bearer ${token}`,'content-type':'application/json'},body:JSON.stringify({intent:'CAPTURE',purchase_units:[{amount:{currency_code:'EUR',value:(body.amount_cents/100).toFixed(2)},description:body.coins+' Flivanto Coins',custom_id:String(body.user_id||'')}],application_context:{return_url:url.origin+'/api/paypal-return',cancel_url:url.origin+'/?coins=cancel'}})});const d=await r.json();if(!r.ok)return json({ok:false,error:'PayPal Fehler'},502);
    await env.DB.prepare('INSERT INTO coin_purchases (user_id,stripe_session_id,coins,amount_cents) VALUES (?,?,?,?)').bind(body.user_id||null,d.id,body.coins,body.amount_cents).run();
    const approve=d.links.find(x=>x.rel==='approve');return json({ok:true,url:approve.href});
  }
  if(request.method==='GET'&&path==='paypal-return'){
    const orderId=url.searchParams.get('token');if(!orderId)return new Response('PayPal Bestellung fehlt',{status:400});
    const {base,token}=await paypalToken(env);const r=await fetch(base+'/v2/checkout/orders/'+orderId+'/capture',{method:'POST',headers:{authorization:`Bearer ${token}`,'content-type':'application/json'}});const d=await r.json();
    if(r.ok&&d.status==='COMPLETED'){const purchase=await env.DB.prepare('SELECT * FROM coin_purchases WHERE stripe_session_id=?').bind(orderId).first();if(purchase&&purchase.status!=='paid'){await env.DB.batch([env.DB.prepare("UPDATE coin_purchases SET status='paid',paid_at=CURRENT_TIMESTAMP WHERE id=?").bind(purchase.id),env.DB.prepare('INSERT INTO wallets (user_id,coins) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET coins=coins+excluded.coins').bind(purchase.user_id,purchase.coins),env.DB.prepare("INSERT INTO coin_transactions (user_id,amount,reason) VALUES (?,?, 'PayPal Kauf')").bind(purchase.user_id,purchase.coins)])}}
    return Response.redirect(url.origin+'/?coins='+(d.status==='COMPLETED'?'success':'failed'),302);
  }
  if(request.method==='POST'&&path==='create-checkout-session'){
    if(!env.STRIPE_SECRET_KEY)return json({ok:false,error:'Stripe ist noch nicht verbunden'},503);
    const body=await request.json();const packages={100:149,500:699,1000:1299,5000:5999,10000:10999,50000:49999};
    if(packages[body.coins]!==body.amount_cents)return json({ok:false,error:'Ungültiges Coin-Paket'},400);
    const form=new URLSearchParams();form.set('mode','payment');form.set('success_url',url.origin+'/?coins=success');form.set('cancel_url',url.origin+'/?coins=cancel');form.set('line_items[0][price_data][currency]','eur');form.set('line_items[0][price_data][product_data][name]',body.coins+' Flivanto Coins');form.set('line_items[0][price_data][unit_amount]',String(body.amount_cents));form.set('line_items[0][quantity]','1');form.set('metadata[coins]',String(body.coins));if(body.user_id)form.set('metadata[user_id]',String(body.user_id));
    const r=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{authorization:`Bearer ${env.STRIPE_SECRET_KEY}`,'content-type':'application/x-www-form-urlencoded'},body:form});const d=await r.json();if(!r.ok)return json({ok:false,error:d.error?.message||'Stripe Fehler'},502);
    await env.DB.prepare('INSERT INTO coin_purchases (user_id,stripe_session_id,coins,amount_cents) VALUES (?,?,?,?)').bind(body.user_id||null,d.id,body.coins,body.amount_cents).run();
    return json({ok:true,url:d.url});
  }
  if(request.method==='POST'&&path==='stripe-webhook'){
    if(!env.STRIPE_WEBHOOK_SECRET)return json({ok:false,error:'Webhook nicht verbunden'},503);
    const payload=await request.text();const sig=request.headers.get('stripe-signature')||'';const parts=Object.fromEntries(sig.split(',').map(x=>x.split('=')));const signed=parts.t+'.'+payload;const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.STRIPE_WEBHOOK_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);const mac=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(signed));const expected=[...new Uint8Array(mac)].map(x=>x.toString(16).padStart(2,'0')).join('');if(expected!==parts.v1)return json({ok:false,error:'Ungültige Signatur'},400);
    const event=JSON.parse(payload);if(event.type==='checkout.session.completed'){const session=event.data.object;const purchase=await env.DB.prepare('SELECT * FROM coin_purchases WHERE stripe_session_id=?').bind(session.id).first();if(purchase&&purchase.status!=='paid'){await env.DB.batch([env.DB.prepare("UPDATE coin_purchases SET status='paid',paid_at=CURRENT_TIMESTAMP WHERE id=?").bind(purchase.id),env.DB.prepare('INSERT INTO wallets (user_id,coins) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET coins=coins+excluded.coins').bind(purchase.user_id,purchase.coins),env.DB.prepare("INSERT INTO coin_transactions (user_id,amount,reason) VALUES (?,?, 'Stripe Kauf')").bind(purchase.user_id,purchase.coins)])}}
    return json({ok:true});
  }
  if(request.method==='POST'&&path==='send-gift'){
    const body=await request.json();const gift=await env.DB.prepare('SELECT * FROM gift_catalog WHERE name=? AND is_active=1').bind(body.gift_name).first();if(!gift)return json({ok:false,error:'Geschenk nicht gefunden'},404);
    const wallet=await env.DB.prepare('SELECT coins FROM wallets WHERE user_id=?').bind(body.sender_id).first();if(!wallet||wallet.coins<gift.coins)return json({ok:false,error:'Nicht genug Coins'},400);
    const diamonds=Math.floor(gift.coins/2);
    await env.DB.batch([
      env.DB.prepare('UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(gift.coins,body.sender_id),
      env.DB.prepare('INSERT INTO wallets (user_id,diamonds) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET diamonds=diamonds+excluded.diamonds').bind(body.creator_id,diamonds),
      env.DB.prepare('INSERT INTO gift_transactions (sender_id,creator_id,gift_name,coins,diamonds) VALUES (?,?,?,?,?)').bind(body.sender_id,body.creator_id,gift.name,gift.coins,diamonds),
      env.DB.prepare("INSERT INTO coin_transactions (user_id,amount,reason) VALUES (?,?,?)").bind(body.sender_id,-gift.coins,'Geschenk: '+gift.name)
    ]);
    return json({ok:true,gift:gift.name,coins:gift.coins,diamonds});
  }
  if(request.method==='POST'&&path==='request-payout'){
    const body=await request.json();const wallet=await env.DB.prepare('SELECT diamonds FROM wallets WHERE user_id=?').bind(body.user_id).first();
    if(!wallet||wallet.diamonds<2000)return json({ok:false,error:'Mindestens 2.000 Diamanten für eine Auszahlung nötig'},400);
    const diamonds=body.diamonds||wallet.diamonds;if(diamonds>wallet.diamonds)return json({ok:false,error:'Nicht genug Diamanten'},400);
    const amountCents=Math.floor(diamonds); // 100 Diamanten = 1 Euro
    await env.DB.batch([
      env.DB.prepare('UPDATE wallets SET diamonds=diamonds-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(diamonds,body.user_id),
      env.DB.prepare('INSERT INTO payout_requests (user_id,diamonds,amount_cents,method) VALUES (?,?,?,?)').bind(body.user_id,diamonds,amountCents,body.method||'paypal')
    ]);
    return json({ok:true,diamonds,amount_eur:(amountCents/100).toFixed(2),status:'pending'});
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
      await env.DB.prepare('DELETE FROM follows WHERE follower_id=? AND following_id=?')
        .bind(me.id,targetId).run();
      const visible=targetId!==me.id&&await followableUser(env,me.id,targetId);
      return json({ok:true,following:false,
        followers:visible?await eligibleFollowerCount(env,targetId):null});
    }
    if(!await followableUser(env,me.id,targetId))
      return json({ok:false,code:'target_not_found',error:'Nutzer nicht gefunden'},404);
    await env.DB.prepare(`INSERT OR IGNORE INTO follows (follower_id,following_id)
      SELECT ?,u.id FROM users u LEFT JOIN profiles p ON p.user_id=u.id
      WHERE u.id=? AND ${followableWhere()}`).bind(me.id,targetId,me.id,me.id).run();
    if(!await followableUser(env,me.id,targetId))
      return json({ok:false,code:'target_not_found',error:'Nutzer nicht gefunden'},404);
    return json({ok:true,following:true,followers:await eligibleFollowerCount(env,targetId)});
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
      .bind(me.id,videoId,me.id,me.id,me.id,me.id,me.id,me.id).run();
    if(!await visibleRealVideo(env,me.id,videoId))
      return json({ok:false,code:'video_not_found',error:'Video nicht gefunden'},404);
    return json({ok:true,liked:true,likes:await eligibleLikeCount(env,videoId)});
  }
  if(request.method==='GET'&&path==='comments'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    const rawVideoId=url.searchParams.get('video_id');const videoId=Number(rawVideoId);
    if(!rawVideoId||!Number.isInteger(videoId)||videoId<1)return json({ok:false,error:'Ungültiges Video'},400);
    if(!await visibleRealVideo(env,auth.user.id,videoId))return json({ok:false,error:'Video nicht gefunden'},404);
    const rows=await env.DB.prepare(`SELECT comments.id,comments.body,comments.created_at,users.username,users.display_name FROM comments JOIN users ON users.id=comments.user_id WHERE comments.video_id=? AND ${eligibleTarget('users')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=users.id) OR (bl.blocker_id=users.id AND bl.blocked_id=?)) ORDER BY comments.id DESC LIMIT 100`).bind(videoId,auth.user.id,auth.user.id).all();return json({ok:true,comments:rows.results});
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
    await ensureDatingTables(env);
    if(request.method==='GET'&&path==='dating/profile'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      const p=await myDatingProfile(env,auth.user.id);
      return json({ok:true,profile:{gender:p.gender||null,looking_for:p.looking_for||null,interests:p.interests||null,
        dating_visible:!!p.dating_visible,dating_suspended:!!p.dating_suspended,
        show_city:isOptIn(p.show_city),show_distance:isOptIn(p.show_distance),city:p.own_city||null,
        has_location:p.coarse_lat!==null&&p.coarse_lat!==undefined}});
    }
    if((request.method==='PUT'||request.method==='POST')&&path==='dating/profile'){
      // Gleiche strikte Pruefung wie PATCH /api/me/profile (Runde 15):
      // Booleans nur echt true/false, Interessen normalisiert mit Limits,
      // nichts still abschneiden. Stadt/Geburtstag sind hier keine Felder
      // und werden nie uebernommen (Stadt automatisch, nicht aenderbar).
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const parsed=await readProfileJson(request);if(parsed.error)return parsed.error;
      const body=parsed.body;
      if(!body||typeof body!=='object'||Array.isArray(body))
        return json({ok:false,code:'body_invalid',error:'Ungültige Daten. Es wurde nichts gespeichert.'},400);
      const p=await myDatingProfile(env,me.id);
          let gender=p.gender||null;
      if(body.gender!==undefined){gender=body.gender;
        if(gender!==null&&!['female','male','diverse'].includes(gender))
          return json({ok:false,code:'gender_invalid',error:'Bitte ein gültiges Geschlecht fürs Dating wählen oder leer lassen.'},400)}
      for(const field of ['dating_visible','show_city','show_distance']){
        if(body[field]!==undefined&&typeof body[field]!=='boolean')
          return json({ok:false,code:field+'_invalid',error:'Sichtbarkeit muss an oder aus sein.'},400);
      }
      const visible=body.dating_visible===undefined?!!p.dating_visible:body.dating_visible;
      if(visible&&!gender)return json({ok:false,code:'gender_required',error:'Bitte zuerst dein Geschlecht fürs Dating wählen oder Dating ausschalten.'},400);
      if(body.dating_visible===true&&p.dating_suspended)return json({ok:false,code:'dating_suspended',error:'Dein Dating ist gerade pausiert und kann nicht eingeschaltet werden. Bitte wende dich an den Support.'},403);
      let interests=p.interests||null;
      if(body.interests!==undefined){
        const r=normalizeInterests(body.interests);
        if(!r.ok)return json({ok:false,code:'interests_invalid',error:'Interessen: höchstens 10 Begriffe à 30 Zeichen, durch Komma getrennt (insgesamt 200 Zeichen).'},400);
        interests=r.value;
      }
      let lookingFor=p.looking_for||null;
      if(body.looking_for!==undefined){
        if(body.looking_for!==null&&(typeof body.looking_for!=='string'||codePoints(body.looking_for.trim())>60||BIDI_OR_INVISIBLE.test(body.looking_for)))
          return json({ok:false,code:'looking_for_invalid',error:'„Ich suche“: bitte höchstens 60 Zeichen ohne versteckte Sonderzeichen.'},400);
        lookingFor=body.looking_for===null?null:(cleanText(body.looking_for,60).replace(/\s+/g,' ')||null);
      }
      const batchResults=await env.DB.batch([
        env.DB.prepare(`UPDATE profiles SET gender=?,looking_for=?,interests=?,dating_visible=?,
          show_city=?,show_distance=?,last_active_at=CURRENT_TIMESTAMP WHERE user_id=?`)
        .bind(gender,lookingFor,interests,visible?1:0,
          (body.show_city===undefined?isOptIn(p.show_city):body.show_city)?1:0,
          (body.show_distance===undefined?isOptIn(p.show_distance):body.show_distance)?1:0,
          me.id),
        // Dating aus = Matches/Chats sofort aufloesen (Opt-out).
        ...(visible?[]:[dissolveMatchesStmt(env,me.id)]),
      ]);
      const matchesDissolved=visible?0:((batchResults[1]&&batchResults[1].meta&&batchResults[1].meta.changes)||0);
      return json({ok:true,dating_visible:visible,matches_dissolved:matchesDissolved});
    }
    if(request.method==='GET'&&path==='dating/preferences'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      const prefs=await getDatingPrefs(env,auth.user.id);
      return json({ok:true,preferences:{looking_for_gender:prefs.looking_for_gender,age_min:prefs.age_min,
        age_max:prefs.age_max,max_distance_km:prefs.max_distance_km,goal:prefs.goal,interests:prefs.interests,
        smoking:prefs.smoking,alcohol:prefs.alcohol,children:prefs.children}});
    }
    if((request.method==='PUT'||request.method==='POST')&&path==='dating/preferences'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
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
      await getDatingPrefs(env,auth.user.id);
      await env.DB.prepare(`UPDATE dating_preferences SET looking_for_gender=?,age_min=?,age_max=?,
          max_distance_km=?,goal=?,interests=?,smoking=?,alcohol=?,children=?,updated_at=CURRENT_TIMESTAMP
          WHERE user_id=?`).bind(gender,ageMin,ageMax,dist,
          cleanText(body.goal,60)||null,cleanText(body.interests,200)||null,
          cleanText(body.smoking,40)||null,cleanText(body.alcohol,40)||null,
          cleanText(body.children,40)||null,auth.user.id).run();
      return json({ok:true,preferences:{age_min:ageMin,age_max:ageMax}});
    }
    if(request.method==='GET'&&path==='dating/discover'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'discover',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      await env.DB.prepare('UPDATE profiles SET last_active_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(me.id).run();
      const prefs=await getDatingPrefs(env,me.id);
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,CASE WHEN COALESCE(p.show_city,0)=1 THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
          p.gender,p.looking_for,p.interests,p.show_city,p.show_distance,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lat ELSE NULL END AS coarse_lat,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lon ELSE NULL END AS coarse_lon,p.last_active_at
        FROM users u JOIN profiles p ON p.user_id=u.id
        WHERE u.id<>? AND ${eligibleTarget()}
          AND p.dating_visible=1 AND COALESCE(p.dating_suspended,0)=0
          AND (?='all' OR p.gender=?)
          AND NOT EXISTS (SELECT 1 FROM swipes sw WHERE sw.from_user_id=? AND sw.to_user_id=u.id)
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(p.last_active_at,'') DESC,u.id DESC LIMIT 200`)
        .bind(me.id,prefs.looking_for_gender,prefs.looking_for_gender,me.id,me.id,me.id).all();
      const bucketRank=km=>km===null?9:km<7?0:km<17?1:km<37?2:km<75?3:4;
      const cards=results.map(r=>datingCard(r,myProfile))
        .filter(c=>c.age!==null&&c.age>=prefs.age_min&&c.age<=prefs.age_max)
        .filter(c=>!(prefs.max_distance_km>0&&c._km!==null&&c._km>prefs.max_distance_km))
        .sort((a,b)=>bucketRank(a._km)-bucketRank(b._km))
        .slice(0,20).map(({_km,...c})=>c);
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
        if(superLike&&!await rateLimit(env,me.id,'super_like',1,'day'))
          return json({ok:false,error:'Super-Herz heute schon benutzt'},429);
        const ins=await env.DB.prepare(`INSERT INTO swipes (from_user_id,to_user_id,liked,super_like,updated_at)
          SELECT ?,u.id,?,?,CURRENT_TIMESTAMP FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND p.dating_visible=1 AND COALESCE(p.dating_suspended,0)=0
            AND ${eligibleTarget()} AND ${NO_BLOCK_WITH_ME}
          ON CONFLICT(from_user_id,to_user_id) DO NOTHING`)
          .bind(me.id,liked,superLike,toId,me.id,me.id).run();
        if(!ins.meta.changes)return json({ok:false,error:'Profil nicht verfügbar'},404);
      }
      let match=null;
      if(liked){
        const other=await env.DB.prepare(`SELECT u.id FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
            AND p.dating_visible=1`).bind(toId).first();
        if(other){
          const a=Math.min(me.id,toId),b=Math.max(me.id,toId);
          await env.DB.prepare(`INSERT INTO matches (user_a_id,user_b_id)
            SELECT ?,? WHERE EXISTS (SELECT 1 FROM swipes WHERE from_user_id=? AND to_user_id=? AND liked=1)
              AND EXISTS (SELECT 1 FROM profiles WHERE user_id=? AND dating_visible=1 AND COALESCE(dating_suspended,0)=0)
              AND EXISTS (SELECT 1 FROM profiles WHERE user_id=? AND dating_visible=1 AND COALESCE(dating_suspended,0)=0)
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
      await env.DB.prepare('UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL WHERE user_id=?').bind(auth.user.id).run();
      return json({ok:true});
    }
    if(request.method==='GET'&&path==='nearby'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      const radius=[5,10,25,50,100].includes(Number(url.searchParams.get('radius')))?Number(url.searchParams.get('radius')):50;
      if(myProfile.coarse_lat===null||myProfile.coarse_lat===undefined||myProfile.coarse_lon===null||myProfile.coarse_lon===undefined)
        return json({ok:true,people:[],needs_location:true,hint:'Teile zuerst grob deinen Standort, um Leute in deiner Nähe zu sehen.'});
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,CASE WHEN COALESCE(p.show_city,0)=1 THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
          p.gender,p.looking_for,p.interests,p.show_city,p.show_distance,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lat ELSE NULL END AS coarse_lat,CASE WHEN COALESCE(p.show_distance,0)=1 THEN p.coarse_lon ELSE NULL END AS coarse_lon,p.last_active_at
        FROM users u JOIN profiles p ON p.user_id=u.id
        WHERE u.id<>? AND ${eligibleTarget()}
          AND p.dating_visible=1 AND COALESCE(p.dating_suspended,0)=0
          AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(p.last_active_at,'') DESC,u.id DESC LIMIT 200`)
        .bind(me.id,me.id,me.id).all();
      const people=results.map(r=>datingCard(r,myProfile))
        .filter(c=>c._km!==null&&c._km<=radius)
        .sort((a,b)=>a._km-b._km).slice(0,50).map(({_km,...c})=>c);
      return json({ok:true,people});
    }
    if(request.method==='GET'&&path==='inbox'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const {results}=await env.DB.prepare(`SELECT m.id AS match_id,m.created_at AS matched_at,
          u.id,u.username,u.display_name,u.avatar_url,
          (SELECT body FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_body,
          (SELECT created_at FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_at,
          (SELECT COUNT(*) FROM messages WHERE match_id=m.id AND receiver_id=? AND read_at IS NULL) AS unread
        FROM matches m
        JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
        LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN profiles mp ON mp.user_id=?
        WHERE (m.user_a_id=? OR m.user_b_id=?) AND m.unmatched_at IS NULL
          AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
          AND COALESCE(p.dating_visible,0)=1 AND COALESCE(mp.dating_visible,0)=1
          AND COALESCE(mp.dating_suspended,0)=0
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(last_at,m.created_at) DESC LIMIT 100`)
        .bind(me.id,me.id,me.id,me.id,me.id,me.id,me.id).all();
      const conversations=results.map(r=>({match_id:r.match_id,matched_at:r.matched_at,
        user:{id:r.id,username:r.username,display_name:r.display_name,
          avatar_url:safeStoredAvatarUrl(r.avatar_url)},
        last_body:r.last_body,last_at:r.last_at,unread:r.unread}));
      return json({ok:true,conversations,unread_total:conversations.reduce((n,c)=>n+c.unread,0)});
    }
    if(request.method==='GET'&&path==='messages'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const matchId=Number(url.searchParams.get('match_id'));
      const match=await myActiveMatch(env,me.id,matchId);
      if(!match)return json({ok:false,error:'Chat nicht gefunden'},404);
      const beforeId=Number(url.searchParams.get('before_id'))||null;
      const {results}=await env.DB.prepare(`SELECT id,sender_id,body,created_at,read_at FROM messages
        WHERE match_id=? AND (? IS NULL OR id<?) ORDER BY id DESC LIMIT 50`)
        .bind(matchId,beforeId,beforeId).all();
      const messages=results.reverse().map(m=>({id:m.id,body:m.body,created_at:m.created_at,
        read_at:m.read_at,mine:m.sender_id===me.id}));
      return json({ok:true,messages,other_user_id:match.other_id});
    }
    if(request.method==='POST'&&path==='messages'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);
      const matchId=Number(body.match_id);
      if(!Number.isInteger(matchId)||matchId<1)return json({ok:false,error:'Match fehlt. Chat ist nur nach einem Match möglich.'},400);
      const raw=typeof body.body==='string'?body.body:'';
      const text=raw.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,'').trim();
      if(!text||text.length>1000)return json({ok:false,error:'Nachricht ungültig (1 bis 1000 Zeichen)'},400);
      const clientMsgId=cleanText(body.client_msg_id,64)||null;
      if(clientMsgId){
        const dup=await env.DB.prepare('SELECT id FROM messages WHERE sender_id=? AND client_msg_id=?').bind(me.id,clientMsgId).first();
        if(dup)return json({ok:true,id:dup.id,duplicate:true});
      }
      if(!await rateLimit(env,me.id,'message',30,'minute')||!await rateLimit(env,me.id,'message_day',500,'day'))
        return json({ok:false,error:'Bitte kurz warten'},429);
      const r=await env.DB.prepare(`INSERT OR IGNORE INTO messages (match_id,sender_id,receiver_id,body,client_msg_id)
        SELECT m.id,?,CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END,?,?
        FROM matches m
        JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
        LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN profiles mp ON mp.user_id=?
        WHERE m.id=? AND m.unmatched_at IS NULL AND (m.user_a_id=? OR m.user_b_id=?)
          AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
          AND COALESCE(p.dating_visible,0)=1 AND COALESCE(mp.dating_visible,0)=1
          AND COALESCE(mp.dating_suspended,0)=0
          AND ${NO_BLOCK_WITH_ME}`)
        .bind(me.id,me.id,text,clientMsgId,me.id,me.id,matchId,me.id,me.id,me.id,me.id).run();
      if(!r.meta.changes)return json({ok:false,error:'Ihr habt kein Match'},403);
      return json({ok:true,id:r.meta.last_row_id},201);
    }
    if(request.method==='POST'&&path==='messages/read'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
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
      if(!Number.isInteger(targetId)||targetId<1||targetId===me.id||!context||!reason)
        return json({ok:false,error:'Meldung ungültig'},400);
      const target=await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      let messageId=null;
      if(body.message_id!==undefined&&body.message_id!==null){
        messageId=Number(body.message_id);
        const msg=Number.isInteger(messageId)?await env.DB.prepare(`SELECT id FROM messages WHERE id=?
          AND ((sender_id=? AND receiver_id=?) OR (sender_id=? AND receiver_id=?))`)
          .bind(messageId,targetId,me.id,me.id,targetId).first():null;
        if(!msg)return json({ok:false,error:'Nachricht nicht gefunden'},400);
      }
      const dup=await env.DB.prepare(`SELECT id FROM reports WHERE reporter_id=? AND reported_id=?
        AND context=? AND status IN ('open','reviewing')`).bind(me.id,targetId,context).first();
      if(dup)return json({ok:false,error:'Du hast diese Person schon gemeldet'},409);
      if(!await rateLimit(env,me.id,'report',10,'day'))
        return json({ok:false,error:'Melde-Limit für heute erreicht'},429);
      const r=await env.DB.prepare(`INSERT INTO reports (reporter_id,reported_id,context,reason,details,message_id)
        VALUES (?,?,?,?,?,?)`).bind(me.id,targetId,context,reason,cleanText(body.details,500)||null,messageId).run();
      if(reason==='underage_suspected'){
        await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(targetId).run();
        await env.DB.prepare('UPDATE profiles SET dating_suspended=1 WHERE user_id=?').bind(targetId).run();
      }
      return json({ok:true,id:r.meta.last_row_id},201);
    }
    return json({ok:false,error:'Route nicht gefunden'},404);
  }
  if(path.startsWith('admin/')){
    const auth=await requireAdmin(request,env);if(auth.error)return auth.error;
    const admin=auth.user;
    const audit=async(action,targetId)=>{try{await env.DB.prepare('INSERT INTO admin_audit_log (admin_user_id,action,target_user_id) VALUES (?,?,?)').bind(admin.id,action,targetId).run()}catch(e){}};
    if(request.method==='GET'&&path==='admin/stats'){
      // Nur Aggregate, nur Admin-Rang (requireAdmin oben). Keine
      // E-Mails/Staedte/Personenlisten, keine Stadt-Aufschluesselung,
      // keine Bots-/Auszahlungs-Zahlen ohne echte Datenquelle.
      await ensureDatingTables(env);
      const row=await env.DB.prepare(`SELECT
        (SELECT COUNT(*) FROM users) AS users_total,
        (SELECT COUNT(*) FROM users WHERE email_verified_at IS NOT NULL) AS users_verified,
        (SELECT COUNT(*) FROM users WHERE COALESCE(is_banned,0)=1) AS users_banned,
        (SELECT COUNT(*) FROM reports WHERE status='open') AS reports_open,
        (SELECT COUNT(*) FROM reports WHERE status='reviewing') AS reports_reviewing,
        (SELECT COUNT(*) FROM videos) AS videos_total`).first();
      return json({ok:true,shop_enabled:false,upload_enabled:UPLOAD_ENABLED,stats:{
        users_total:row?.users_total||0,users_verified:row?.users_verified||0,
        users_banned:row?.users_banned||0,reports_open:row?.reports_open||0,
        reports_reviewing:row?.reports_reviewing||0,videos_total:row?.videos_total||0}});
    }
    if(request.method==='GET'&&path==='admin/users'){
      const limit=Math.min(200,Math.max(1,Number(url.searchParams.get('limit')||100)));
      const offset=Math.max(0,Number(url.searchParams.get('offset')||0));
      const rows=await env.DB.prepare('SELECT users.id,users.username,users.display_name,users.email,users.email_verified_at,users.is_admin,users.is_banned,users.created_at,COALESCE(wallets.coins,0) AS coins,COALESCE(wallets.diamonds,0) AS diamonds FROM users LEFT JOIN wallets ON wallets.user_id=users.id ORDER BY users.id DESC LIMIT ? OFFSET ?').bind(limit,offset).all();
      return json({ok:true,users:rows.results});
    }
    if(request.method==='POST'&&path==='admin/update-user'){
      const body=await request.json();const targetId=Number(body.target_user_id??body.user_id);
      const target=targetId?await env.DB.prepare('SELECT id,is_admin FROM users WHERE id=?').bind(targetId).first():null;
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      const isAdmin=body.is_admin===undefined?null:(body.is_admin?1:0);
      const isBanned=body.is_banned===undefined?null:(body.is_banned?1:0);
      const emailVerified=body.email_verified===undefined?null:(body.email_verified?1:0);
      const displayName=typeof body.display_name==='string'&&body.display_name.trim()?body.display_name.trim().slice(0,50):null;
      if(targetId===admin.id&&(isAdmin===0||isBanned===1))return json({ok:false,error:'Du kannst dich nicht selbst sperren oder degradieren'},400);
      if(target.is_admin&&isAdmin===0){const c=await env.DB.prepare('SELECT COUNT(*) AS count FROM users WHERE is_admin=1 AND COALESCE(is_banned,0)=0').first();if(c.count<=1)return json({ok:false,error:'Der letzte Admin kann nicht degradiert werden'},400)}
      // Kein city (automatisch, nicht aenderbar), keine Coins/Diamanten (Shop aus).
      const stmts=[env.DB.prepare('UPDATE users SET display_name=COALESCE(?,display_name),is_admin=COALESCE(?,is_admin),is_banned=COALESCE(?,is_banned),email_verified_at=CASE WHEN ?=1 THEN CURRENT_TIMESTAMP WHEN ?=0 THEN NULL ELSE email_verified_at END WHERE id=?').bind(displayName,isAdmin,isBanned,emailVerified,emailVerified,targetId)];
      if(isBanned===1)stmts.push(env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId));
      await env.DB.batch(stmts);await audit('update-user',targetId);return json({ok:true});
    }
    if(request.method==='POST'&&path==='admin/delete-user'){
      const body=await request.json();const targetId=Number(body.target_user_id??body.user_id);
      if(!targetId||targetId===admin.id)return json({ok:false,error:'Ungültiger Nutzer'},400);
      const target=await env.DB.prepare('SELECT id,is_admin FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      if(target.is_admin){const c=await env.DB.prepare('SELECT COUNT(*) AS count FROM users WHERE is_admin=1 AND COALESCE(is_banned,0)=0').first();if(c.count<=1)return json({ok:false,error:'Der letzte Admin kann nicht gelöscht werden'},400)}
      await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId),env.DB.prepare('DELETE FROM users WHERE id=?').bind(targetId)]);
      await audit('delete-user',targetId);return json({ok:true});
    }
    if(request.method==='GET'&&path==='admin/reports'){
      await ensureDatingTables(env);
      const status=['open','reviewing','actioned','dismissed'].includes(url.searchParams.get('status'))
        ?url.searchParams.get('status'):'open';
      const {results}=await env.DB.prepare(`SELECT r.id,r.context,r.reason,r.details,r.status,r.created_at,
          r.reporter_id,ru.username AS reporter_username,ru.display_name AS reporter_name,
          r.reported_id,tu.username AS reported_username,tu.display_name AS reported_name,
          msg.body AS reported_message
        FROM reports r
        JOIN users ru ON ru.id=r.reporter_id JOIN users tu ON tu.id=r.reported_id
        LEFT JOIN messages msg ON msg.id=r.message_id
        WHERE r.status=? ORDER BY r.created_at ASC LIMIT 100`).bind(status).all();
      return json({ok:true,reports:results});
    }
    if(request.method==='POST'&&path==='admin/reports/action'){
      await ensureDatingTables(env);
      const body=await safeBody(request);const reportId=Number(body.id);
      const action=['dismiss','reviewing','dating_suspend','dating_unsuspend','ban'].includes(body.action)?body.action:null;
      if(!Number.isInteger(reportId)||reportId<1||!action)return json({ok:false,error:'Ungültige Aktion'},400);
      const report=await env.DB.prepare('SELECT id,reported_id FROM reports WHERE id=?').bind(reportId).first();
      if(!report)return json({ok:false,error:'Meldung nicht gefunden'},404);
      const targetId=report.reported_id;
      if(action==='ban'){
        if(targetId===admin.id)return json({ok:false,error:'Du kannst dich nicht selbst sperren'},400);
        const target=await env.DB.prepare('SELECT is_admin FROM users WHERE id=?').bind(targetId).first();
        if(target&&target.is_admin){
          const c=await env.DB.prepare('SELECT COUNT(*) AS count FROM users WHERE is_admin=1 AND COALESCE(is_banned,0)=0').first();
          if(c.count<=1)return json({ok:false,error:'Der letzte Admin kann nicht gesperrt werden'},400);
        }
        await env.DB.batch([
          env.DB.prepare('UPDATE users SET is_banned=1 WHERE id=?').bind(targetId),
          env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId)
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
      await audit('report-'+action,targetId);
      return json({ok:true,status:newStatus});
    }
    return json({ok:false,error:'Route nicht gefunden'},404);
  }
  if(request.method==='POST'&&path==='users'){return json({ok:false,error:'Bitte /api/register verwenden'},400)}
  return json({ok:false,error:'Route nicht gefunden'},404);
 }catch(error){console.error(error);return json({ok:false,error:'Interner Fehler'},500)}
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
    console.error(error);
    return json({ok:false,code:'internal_error',error:'Interner Fehler. Bitte versuche es gleich erneut.'},500);
  }
}
