function json(data,status=200,extraHeaders={}){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...extraHeaders}})}
function html(body,status=200){return new Response(body,{status,headers:{'content-type':'text/html; charset=utf-8'}})}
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
  if(user.is_banned||!user.email_verified_at)return {error:json({ok:false,error:'Dieses Konto ist gesperrt'},403)};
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
    'CREATE TABLE IF NOT EXISTS profiles (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,looking_for TEXT,interests TEXT,is_visible INTEGER NOT NULL DEFAULT 1)',
    'CREATE TABLE IF NOT EXISTS swipes (from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,liked INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY (from_user_id,to_user_id))',
    'CREATE TABLE IF NOT EXISTS matches (id INTEGER PRIMARY KEY AUTOINCREMENT,user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE (user_a_id,user_b_id))',
    'CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,read_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    `CREATE TABLE IF NOT EXISTS blocks (blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY (blocker_id,blocked_id),CHECK (blocker_id<>blocked_id))`,
    `CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT,reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,reported_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,context TEXT NOT NULL,reason TEXT NOT NULL,details TEXT,message_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,resolved_at TEXT,resolved_by INTEGER)`,
    'CREATE TABLE IF NOT EXISTS rate_limit_counters (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,action TEXT NOT NULL,window_start TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY (user_id,action,window_start))',
    `CREATE TABLE IF NOT EXISTS dating_preferences (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,looking_for_gender TEXT NOT NULL DEFAULT 'all',age_min INTEGER NOT NULL DEFAULT 18,age_max INTEGER NOT NULL DEFAULT 99,max_distance_km INTEGER NOT NULL DEFAULT 50,goal TEXT,interests TEXT,smoking TEXT,alcohol TEXT,children TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`
  ];
  for(const sql of creates)await env.DB.prepare(sql).run();
  const wanted={
    profiles:[['gender','TEXT'],['dating_visible','INTEGER NOT NULL DEFAULT 0'],['dating_suspended','INTEGER NOT NULL DEFAULT 0'],['show_city','INTEGER NOT NULL DEFAULT 1'],['show_distance','INTEGER NOT NULL DEFAULT 1'],['coarse_lat','REAL'],['coarse_lon','REAL'],['last_active_at','TEXT'],['location_updated_at','TEXT']],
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
  if(alias!=='u'&&alias!=='users')throw new Error('eligibleTarget: unbekannter Alias');
  const {earliest,latest}=birthdateRangeBerlin(now);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(earliest)||!/^\d{4}-\d{2}-\d{2}$/.test(latest))
    throw new Error('eligibleTarget: ungueltiges Datumsfenster');
  return `${alias}.email_verified_at IS NOT NULL AND COALESCE(${alias}.is_banned,0)=0
  AND ${alias}.birthdate IS NOT NULL AND date(${alias}.birthdate)=${alias}.birthdate
  AND ${alias}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
}
async function myDatingProfile(env,meId){
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id) VALUES (?)').bind(meId).run();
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
  if(km<7)return 'In deiner Stadt';
  if(km<17)return 'ca. 10 km';
  if(km<37)return 'ca. 25 km';
  if(km<75)return 'ca. 50 km';
  return 'über 50 km';
}
function datingCard(row,myProfile){
  const km=(row.show_distance&&myProfile)?distanceKm(myProfile.coarse_lat,myProfile.coarse_lon,row.coarse_lat,row.coarse_lon):null;
  return {id:row.id,username:row.username,display_name:row.display_name,age:ageFromBirthdate(row.birthdate),
    avatar_url:(typeof row.avatar_url==='string'&&row.avatar_url.startsWith('https://'))?row.avatar_url:null,
    bio:row.bio||null,city:row.show_city?(row.city||null):null,gender:row.gender||null,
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
    WHERE m.id=? AND m.unmatched_at IS NULL AND (m.user_a_id=? OR m.user_b_id=?)
      AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
      AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE
        (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`)
    .bind(meId,meId,matchId,meId,meId,meId,meId).first();
}
// Kommentarbares Video (Runde 9): existiert wirklich, hat eine abspielbare
// URL und waere fuer mich im Feed sichtbar (verifizierter Erwachsener als
// Ersteller, nicht gesperrt/pausiert, keine Blockade in beide Richtungen).
async function visibleRealVideo(env,meId,videoId){
  if(!Number.isInteger(videoId)||videoId<1)return null;
  await ensureDatingTables(env);
  const v=await env.DB.prepare(`SELECT v.id,v.video_url FROM videos v JOIN users u ON u.id=v.user_id LEFT JOIN profiles p ON p.user_id=u.id WHERE v.id=? AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME}`).bind(videoId,meId,meId).first();
  return v&&typeof v.video_url==='string'&&(v.video_url.startsWith('https://')||v.video_url.startsWith('/api/media/'))?v:null;
}
async function getDatingPrefs(env,meId){
  await env.DB.prepare('INSERT OR IGNORE INTO dating_preferences (user_id) VALUES (?)').bind(meId).run();
  return env.DB.prepare('SELECT * FROM dating_preferences WHERE user_id=?').bind(meId).first();
}

async function hashPassword(password,salt=randomToken().slice(0,32)){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);const hash=[...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('');return `${salt}:${hash}`}
async function checkPassword(password,stored){if(!stored||!stored.includes(':'))return false;const salt=stored.split(':')[0];return await hashPassword(password,salt)===stored}
function escapeHtml(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function sendVerificationEmail(env,email,name,link){name=escapeHtml(name);
  if(env.RESEND_API_KEY&&env.EMAIL_FROM){
    const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:`Bearer ${env.RESEND_API_KEY}`,'content-type':'application/json'},body:JSON.stringify({from:env.EMAIL_FROM,to:[email],subject:'Bitte bestätige deine Flivanto-Registrierung',html:`<h1>Willkommen bei Flivanto, ${name}!</h1><p>Bitte bestätige deine E-Mail-Adresse:</p><p><a href="${link}">E-Mail bestätigen</a></p><p>Der Link ist 24 Stunden gültig.</p>`})});
    return r.ok;
  }
  if(env.BREVO_API_KEY&&env.EMAIL_FROM){
    const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':env.BREVO_API_KEY,'content-type':'application/json'},body:JSON.stringify({sender:{name:'Flivanto',email:env.EMAIL_FROM},to:[{email,name}],subject:'Bitte bestätige deine Flivanto-Registrierung',htmlContent:`<h1>Willkommen bei Flivanto, ${name}!</h1><p>Bitte bestätige deine E-Mail-Adresse:</p><p><a href="${link}">E-Mail bestätigen</a></p><p>Der Link ist 24 Stunden gültig.</p>`})});
    return r.ok;
  }
  return false;
}
async function paypalToken(env){const base=env.PAYPAL_ENV==='live'?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com';const r=await fetch(base+'/v1/oauth2/token',{method:'POST',headers:{authorization:'Basic '+btoa(env.PAYPAL_CLIENT_ID+':'+env.PAYPAL_CLIENT_SECRET),'content-type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});const d=await r.json();if(!r.ok)throw new Error('PayPal Anmeldung fehlgeschlagen');return {base,token:d.access_token}}
export async function onRequest(context){
 const {request,env}=context;const url=new URL(request.url);const path=url.pathname.replace(/^\/api\/?/,'');
 // Shop bleibt deaktiviert: Gate vor DB/Session/Zahlung. Erst nach bewusster
 // Freigabe UND Session-Umbau aller Shop-Routen (kein body.user_id) aendern.
 const SHOP_ENABLED=false;
 const SHOP_ROUTES=new Set(['create-paypal-order','paypal-return','create-checkout-session','stripe-webhook','send-gift','request-payout','admin/payouts']);
 if(!SHOP_ENABLED&&SHOP_ROUTES.has(path))return json({ok:false,error:'Der Shop ist deaktiviert'},410);
 if(request.method!=='GET'&&!csrfOk(request,url))return json({ok:false,error:'Ungültige Herkunft'},403);
 // location-info braucht keine DB: nur die eigene Cloudflare-Stadt des Aufrufers.
 if(request.method==='GET'&&path==='location-info'){const city=serverCity(request);return json(city?{ok:true,city,city_detected:true}:{ok:true,city:null,city_detected:false,message:CITY_UNDETECTED_ERROR})}
 if(!env.DB)return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503);
 try{
  if(request.method==='GET'&&(path===''||path==='health')){return json({ok:true,app:'Flivanto',database:'connected',shop_enabled:false,upload_enabled:UPLOAD_ENABLED,media_storage:false,email_verification:!!((env.RESEND_API_KEY||env.BREVO_API_KEY)&&env.EMAIL_FROM)})}
  if(request.method==='GET'&&path==='profiles'){return json({ok:false,error:'Bitte Dating-Entdecken verwenden'},410)}
  if(request.method==='GET'&&path==='me'){
    const auth=await requireUser(request,env);if(auth.error)return auth.error;
    return json({ok:true,user:publicUser(auth.user)});
  }
  if(request.method==='GET'&&path==='feed'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureDatingTables(env);
    let rows={results:[]};
    try{rows=await env.DB.prepare(`SELECT v.id,v.title,v.description,v.video_url,v.thumbnail_url,v.views,v.created_at,u.id AS user_id,u.username,u.display_name,u.city,(SELECT COUNT(*) FROM video_likes vl WHERE vl.video_id=v.id) AS likes_count,(SELECT COUNT(*) FROM comments c WHERE c.video_id=v.id) AS comments_count,EXISTS(SELECT 1 FROM video_likes mine WHERE mine.video_id=v.id AND mine.user_id=?) AS liked_by_me,EXISTS(SELECT 1 FROM follows f WHERE f.follower_id=? AND f.following_id=v.user_id) AS following_by_me FROM videos v JOIN users u ON u.id=v.user_id LEFT JOIN profiles p ON p.user_id=u.id WHERE ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0 AND ${NO_BLOCK_WITH_ME} ORDER BY v.created_at DESC LIMIT 30`).bind(auth.user.id,auth.user.id,auth.user.id,auth.user.id).all()}catch(e){rows={results:[]}}
    const videos=(rows.results||[]).filter(v=>typeof v.video_url==='string'&&(v.video_url.startsWith('https://')||v.video_url.startsWith('/api/media/')));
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
    const me=auth.user.id;
    const row=await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM follows WHERE follower_id=?) AS following,
      (SELECT COUNT(*) FROM follows WHERE following_id=?) AS followers,
      (SELECT COUNT(*) FROM video_likes vl JOIN videos v ON v.id=vl.video_id WHERE v.user_id=?) AS likes_received,
      (SELECT COUNT(*) FROM comments c JOIN videos v ON v.id=c.video_id WHERE v.user_id=?) AS comments_received,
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
    const deviceHash=await sha256(body.device_id);
    const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();
    if(existingDevice)return json({ok:false,code:'device_already_registered',error:'Auf diesem Gerät gibt es schon ein Flivanto-Konto. Nur ein Konto pro Gerät ist erlaubt. Wenn du dich schon registriert hast, melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
    const existingUser=await env.DB.prepare('SELECT id FROM users WHERE lower(username)=? OR lower(email)=?').bind(username,email).first();
    if(existingUser)return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
    const passwordHash=await hashPassword(body.password);
    const result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,bio,city,birthdate) VALUES (?,?,?,?,?,?,?)').bind(username,displayName,email,passwordHash,cleanText(body.bio,200)||null,city,birthdateCheck.birthdate).run();
    const userId=result.meta.last_row_id;await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id) VALUES (?)').bind(userId),env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId)]);await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,userId).run();const token=randomToken();const tokenHash=await sha256(token);
    await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,tokenHash).run();
    const link=`${url.origin}/api/verify-email?token=${token}`;
    const sent=await sendVerificationEmail(env,email,displayName,link);
    return json({ok:true,id:userId,city,email_sent:sent,message:sent?'Bitte prüfe dein E-Mail-Postfach und klicke auf den Bestätigungslink. Keine Mail bekommen? Im Anmeldebereich kannst du sie erneut senden lassen.':'Konto erstellt, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte lasse sie dir im Anmeldebereich erneut senden.'},201);
  }
  if(request.method==='GET'&&path==='verify-email'){
    const token=url.searchParams.get('token')||'';const tokenHash=await sha256(token);
    const row=await env.DB.prepare("SELECT id,user_id FROM email_verification_tokens WHERE token_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(tokenHash).first();
    if(!row)return html('<h1>Link ungültig oder abgelaufen</h1><p>Bitte fordere eine neue Bestätigungs-E-Mail an.</p>',400);
    await env.DB.batch([env.DB.prepare("UPDATE users SET email_verified_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.user_id),env.DB.prepare("UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.id)]);
    return html('<meta http-equiv="refresh" content="3;url=/"><h1>✅ E-Mail bestätigt!</h1><p>Dein Flivanto-Konto ist jetzt aktiv. Du wirst weitergeleitet …</p>');
  }
  if(request.method==='POST'&&path==='login'){
    const body=await safeBody(request);
    if(!body.human_check)return json({ok:false,error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    const loginIpHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');const login=typeof body.login==='string'?body.login.trim().toLowerCase():'';const loginHash=await sha256(login);
    const loginAttempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM login_attempts WHERE (ip_hash=? OR login_hash=?) AND created_at>datetime('now','-15 minutes')").bind(loginIpHash,loginHash).first();
    if(loginAttempts&&loginAttempts.count>=10)return json({ok:false,error:'Zu viele Login-Versuche. Bitte später erneut versuchen.'},429,{'retry-after':'900'});
    await env.DB.prepare('INSERT INTO login_attempts (ip_hash,login_hash) VALUES (?,?)').bind(loginIpHash,loginHash).run();
    const user=login?await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned FROM users WHERE lower(username)=? OR lower(email)=?').bind(login,login).first():null;
    if(!user||!(await checkPassword(body.password||'',user.password_hash)))return json({ok:false,error:'Login oder Passwort falsch'},401);
    if(user.is_banned)return json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt'},403);
    if(!user.email_verified_at)return json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse. Keine Mail bekommen? Lasse dir unten eine neue Bestätigungs-E-Mail senden.'},403);
    if(typeof body.device_id==='string'&&body.device_id.trim()){
      // Geraetewechsel (Runde 13): ein Konto = ein Geraet. Frueher lief
      // ein Login auf einem neuen Geraet in den UNIQUE-Konflikt auf
      // device_accounts.user_id und endete als 500. Jetzt klare Meldung,
      // keine Session, keine stille Umbindung des Kontos.
      const deviceHash=await sha256(body.device_id);
      const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();
      if(existingDevice&&existingDevice.user_id!==user.id)
        return json({ok:false,code:'device_bound_to_other_account',error:'Dieses Gerät ist schon mit einem anderen Flivanto-Konto verbunden. Pro Gerät ist nur ein Konto erlaubt, deshalb wurde keine Anmeldung erstellt.'},409);
      if(!existingDevice){
        const accountDevice=await env.DB.prepare('SELECT device_hash FROM device_accounts WHERE user_id=?').bind(user.id).first();
        if(accountDevice)
          return json({ok:false,code:'device_change_not_supported',error:'Gerätewechsel: Dieses Konto ist schon mit einem anderen Gerät verbunden. Ein Gerätewechsel ist in Flivanto noch nicht möglich, deshalb wurde keine Anmeldung erstellt. Bitte melde dich auf deinem bisherigen Gerät an oder wende dich an den Support.'},409);
      }
      try{
        await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?) ON CONFLICT(device_hash) DO UPDATE SET last_seen_at=CURRENT_TIMESTAMP').bind(deviceHash,user.id).run();
      }catch(e){
        if(e&&/unique|constraint/i.test(String(e.message||e)))
          return json({ok:false,code:'device_change_not_supported',error:'Gerätewechsel: Dieses Konto ist schon mit einem anderen Gerät verbunden. Ein Gerätewechsel ist in Flivanto noch nicht möglich, deshalb wurde keine Anmeldung erstellt. Bitte melde dich auf deinem bisherigen Gerät an oder wende dich an den Support.'},409);
        throw e;
      }
    }
    const sessionTokenValue=await createSession(env,user.id);
    return json({ok:true,user:publicUser(user),session:{expires_in:SESSION_MAX_AGE}},200,{'set-cookie':sessionSetCookie(url,sessionTokenValue)});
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
    const auth=await requireUser(request,env);if(auth.error)return auth.error;const me=auth.user;
    const body=await request.json();const followingId=Number(body.following_id);
    if(!Number.isInteger(followingId)||followingId<1)return json({ok:false,error:'Ungültiger Nutzer'},400);
    if(followingId===me.id)return json({ok:false,error:'Du kannst dir nicht selbst folgen'},400);
    const target=await env.DB.prepare('SELECT id FROM users WHERE id=? AND email_verified_at IS NOT NULL AND COALESCE(is_banned,0)=0').bind(followingId).first();
    if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
    await ensureDatingTables(env);
    const blocked=await env.DB.prepare('SELECT 1 AS x FROM blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?)').bind(me.id,followingId,followingId,me.id).first();
    if(blocked)return json({ok:false,error:'Nutzer nicht gefunden'},404);
    if(body.action==='unfollow')await env.DB.prepare('DELETE FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,followingId).run();
    else await env.DB.prepare('INSERT OR IGNORE INTO follows (follower_id,following_id) VALUES (?,?)').bind(me.id,followingId).run();
    const count=await env.DB.prepare('SELECT COUNT(*) AS count FROM follows WHERE following_id=?').bind(followingId).first();return json({ok:true,followers:count.count});
  }
  if(request.method==='POST'&&path==='like'){
    const auth=await requireUser(request,env);if(auth.error)return auth.error;const me=auth.user;
    const body=await request.json();const videoId=Number(body.video_id);
    if(!Number.isInteger(videoId)||videoId<1)return json({ok:false,error:'Ungültiges Video'},400);
    if(body.action==='unlike')await env.DB.prepare('DELETE FROM video_likes WHERE user_id=? AND video_id=?').bind(me.id,videoId).run();
    else await env.DB.prepare('INSERT OR IGNORE INTO video_likes (user_id,video_id) VALUES (?,?)').bind(me.id,videoId).run();
    const count=await env.DB.prepare('SELECT COUNT(*) AS count FROM video_likes WHERE video_id=?').bind(videoId).first();return json({ok:true,likes:count.count});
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
        show_city:!!p.show_city,show_distance:!!p.show_distance,city:p.own_city||null,
        has_location:p.coarse_lat!==null&&p.coarse_lat!==undefined}});
    }
    if((request.method==='PUT'||request.method==='POST')&&path==='dating/profile'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);const p=await myDatingProfile(env,me.id);
      let gender=p.gender||null;
      if(body.gender!==undefined){gender=body.gender===null?null:String(body.gender);
        if(gender!==null&&!['female','male','diverse'].includes(gender))return json({ok:false,error:'Ungültiges Geschlecht'},400)}
      const visible=body.dating_visible===undefined?!!p.dating_visible:!!body.dating_visible;
      if(visible&&!gender)return json({ok:false,error:'Bitte zuerst dein Geschlecht fürs Dating wählen'},400);
      if(visible&&p.dating_suspended)return json({ok:false,error:'Dein Dating ist gerade pausiert. Bitte wende dich an den Support.'},403);
      // Stadt wird ignoriert: automatisch ermittelt und nicht änderbar.
      await env.DB.prepare(`UPDATE profiles SET gender=?,looking_for=?,interests=?,dating_visible=?,
          show_city=?,show_distance=?,last_active_at=CURRENT_TIMESTAMP WHERE user_id=?`)
        .bind(gender,
          body.looking_for===undefined?p.looking_for:cleanText(body.looking_for,60)||null,
          body.interests===undefined?p.interests:cleanText(body.interests,200)||null,
          visible?1:0,
          body.show_city===undefined?p.show_city:(body.show_city?1:0),
          body.show_distance===undefined?p.show_distance:(body.show_distance?1:0),
          me.id).run();
      return json({ok:true,dating_visible:visible});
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
      let ageMin=Math.min(99,Math.max(18,Number(body.age_min)||18));
      let ageMax=Math.min(99,Math.max(ageMin,Number(body.age_max)||99));
      const dist=[0,5,10,25,50,100].includes(Number(body.max_distance_km))?Number(body.max_distance_km):50;
      await getDatingPrefs(env,auth.user.id);
      await env.DB.prepare(`UPDATE dating_preferences SET looking_for_gender=?,age_min=?,age_max=?,
          max_distance_km=?,goal=?,interests=?,smoking=?,alcohol=?,children=?,updated_at=CURRENT_TIMESTAMP
          WHERE user_id=?`).bind(gender,ageMin,ageMax,dist,
          cleanText(body.goal,60)||null,cleanText(body.interests,200)||null,
          cleanText(body.smoking,40)||null,cleanText(body.alcohol,40)||null,
          cleanText(body.children,40)||null,auth.user.id).run();
      return json({ok:true});
    }
    if(request.method==='GET'&&path==='dating/discover'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'discover',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      await env.DB.prepare('UPDATE profiles SET last_active_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(me.id).run();
      const prefs=await getDatingPrefs(env,me.id);
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.city,u.birthdate,u.avatar_url,
          p.gender,p.looking_for,p.interests,p.show_city,p.show_distance,p.coarse_lat,p.coarse_lon,p.last_active_at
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
        const other=await env.DB.prepare(`SELECT u.id FROM users u LEFT JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0`).bind(toId).first();
        if(other){
          const a=Math.min(me.id,toId),b=Math.max(me.id,toId);
          await env.DB.prepare(`INSERT INTO matches (user_a_id,user_b_id)
            SELECT ?,? WHERE EXISTS (SELECT 1 FROM swipes WHERE from_user_id=? AND to_user_id=? AND liked=1)
              AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE
                (bl.blocker_id=? AND bl.blocked_id=?) OR (bl.blocker_id=? AND bl.blocked_id=?))
            ON CONFLICT(user_a_id,user_b_id) DO NOTHING`)
            .bind(a,b,toId,me.id,me.id,toId,toId,me.id).run();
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
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.city,u.birthdate,u.avatar_url,
          p.gender,p.looking_for,p.interests,p.show_city,p.show_distance,p.coarse_lat,p.coarse_lon,p.last_active_at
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
        WHERE (m.user_a_id=? OR m.user_b_id=?) AND m.unmatched_at IS NULL
          AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY COALESCE(last_at,m.created_at) DESC LIMIT 100`)
        .bind(me.id,me.id,me.id,me.id,me.id,me.id).all();
      const conversations=results.map(r=>({match_id:r.match_id,matched_at:r.matched_at,
        user:{id:r.id,username:r.username,display_name:r.display_name,
          avatar_url:(typeof r.avatar_url==='string'&&r.avatar_url.startsWith('https://'))?r.avatar_url:null},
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
        WHERE m.id=? AND m.unmatched_at IS NULL AND (m.user_a_id=? OR m.user_b_id=?)
          AND ${eligibleTarget()} AND COALESCE(p.dating_suspended,0)=0
          AND ${NO_BLOCK_WITH_ME}`)
        .bind(me.id,me.id,text,clientMsgId,me.id,matchId,me.id,me.id,me.id,me.id).run();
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
      await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)').bind(me.id,targetId),
        env.DB.prepare('UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=? WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(me.id,a,b)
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
        await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id) VALUES (?)').bind(targetId).run();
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
      const rows=await env.DB.prepare('SELECT users.id,users.username,users.display_name,users.email,users.city,users.email_verified_at,users.is_admin,users.is_banned,users.created_at,COALESCE(wallets.coins,0) AS coins,COALESCE(wallets.diamonds,0) AS diamonds FROM users LEFT JOIN wallets ON wallets.user_id=users.id ORDER BY users.id DESC LIMIT ? OFFSET ?').bind(limit,offset).all();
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
        await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id) VALUES (?)').bind(targetId).run();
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
