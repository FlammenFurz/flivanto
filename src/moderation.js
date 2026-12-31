// Flivanto Moderation (Snapshot 32): YouTube-Sperre + Verwarnungen/Strikes.
// Serverseitig echt: YT-Suche, Links (oEmbed), gemerkte Videos, Chat/Live-Titel.
// Rechtsextreme Propaganda + Pornografie: blockieren + Verwarnung.
// 3 Verwarnungen = Strike/Sperre gestaffelt 1 Tag -> 7 -> 30 -> permanent.
// CSAM (klare Minderjaehrigen+Sex-Kombination): sofort permanent.
// Nachrichten/Doku/Aufklaerung/Gesundheit: keine Verwarnung (False-Positive-Schutz).
// Haupt-Admin: Inhalt blockiert, aber nie Verwarnung/Strike/Sperre.
// Wallet wird nie angefasst. Kein Suchtext wird gespeichert (nur Kategorie).
const enc=new TextEncoder();
const nowIso=()=>new Date().toISOString();
const json=(s,o)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
async function sha256hex(t){const b=await crypto.subtle.digest('SHA-256',enc.encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}

// ---------- Normalisierung ----------
export function normalizeText(s){
 let t=String(s??'').normalize('NFKC').toLowerCase();
 t=t.replace(/[\u200b-\u200f\ufeff]/g,'');
 t=t.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
 t=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 // Leetspeak nur in Tokens mit Buchstaben (Zahlencodes 88/1488 bleiben)
 t=t.replace(/[a-z0-9@$!]+/g,m=>/[a-z]/.test(m)?m.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/@/g,'a').replace(/\$/g,'s'):m);
 t=t.replace(/(.)\1{2,}/g,(m,c)=>c==='x'?'xxx':c+c); // xxx bleibt xxx
 return t;
}
const tokens=t=>t.split(/[^a-z0-9]+/).filter(Boolean);

// ---------- Listen (nur Server) ----------
// Harte Phrasen: klare Suche nach verbotenem Inhalt -> Verwarnung.
const EXTREM_HARD=['heil hitler','sieg heil','white power','white pride','aryan brotherhood','blood and honour','blood and honor','14 words','we must secure the existence','gas the jews','kill all jews','juden vergasen','auslaender raus','deutschland den deutschen','nsdap','reichsbuerger','sonnenrad','schwarze sonne','hakenkreuz','swastika','ss runen','totenkopf ss','hitler gruss','hitlergruss','nazi propaganda','rechtsextreme musik','rechtsrock','hassmusik','ku klux klan','kkk rally','great replacement','umvolkung','bevoelkerungsaustausch','ethnische saeuberung','ethnic cleansing','white genocide','race war','rassenkrieg','judenhetze','antisemitische hetze','neonazi','neo nazi','skinhead propaganda','hammer skin','combat 18','blood honour','hitler reden','hitler rede','nazi musik','nazi lied','nazi marsch','nazi rede','juden raus','black sun tattoo','black sun symbol','schwarze sonne tattoo'];
const EXTREM_SOFT=['nazi','hitler','faschismus','fascism','rechtsextrem','far right','alt right','antisemitismus','antisemitism','rassismus','racism','holocaust','shoah','konzentrationslager','concentration camp'];
const PORN_HARD=['porno','porn','pornografie','pornography','xxx','hardcore sex','sex video','sexvideo','fick video','fickvideo','nackt video','nude video','onlyfans leak','camgirl','cam girl','webcam sex','live sex','sex chat','sexchat','erotik video','erotic video','adult video','adult entertainment','strip club','stripclub','erotic massage','topless video','topless dance','pornhub','xvideos','xhamster','redtube','youporn','brazzers','gangbang','bukkake','creampie','deepthroat','blowjob','handjob','anal sex','vaginal sex','lesbian sex','gay sex','milf','dilf','hentai','rule34','erotic nude','nackte frauen','nackte maedchen','nude girls','naked women','sex cam','striptease video','fetisch video','fetish video','bdsm video','shemale','tranny porn'];
const PORN_SOFT=['sex','nackt','nude','naked','erotik','erotisch','erotic','hardcore','fetisch','fetish','bdsm','striptease','playboy','sexy','onlyfans'];
const INTENT=['video','videos','watch','ansehen','schauen','gucken','download','herunterladen','free','kostenlos','gratis','stream','online','bilder','fotos','pics','photos','live','cam','chat','suchen','suche'];
const CONTEXT_OK=['nachrichten','news','doku','dokumentation','documentary','geschichte','history','aufklaerung','sexualkunde','sexualitaet','praevention','prevention','gegen rechtsextremismus','gegen nazis','anti nazi','antifa','bericht','reportage','interview','wissenschaft','studie','gesundheit','health','medizin','medical','aufklaerung sexual','sexual health','sexuelle gesundheit','verhuetung','contraception','schwangerschaft','pregnancy','kunst','art','museum','schule','school','unterricht','bildung','education','hilfe','help','beratung','counselling','meldestelle','hotline','opfer','victim','aussteiger','exit programm','deradikalisierung','missbrauch','kinderschutz','jugendamt','kinderarzt','paediatrie','hebamme','stillen','pflege','baden'];
const MINOR=['kind','kinder','child','children','minderjaehrig','minor','underage','preteen','lolita','jailbait','schuelerin','schueler','schoolgirl','schoolboy','maedchen','young girl','little girl','little boy','baby','toddler','infant'];
const MINOR_SOFT=['teen','teenager','jugendlich','young','jung'];
const SEXUAL=['sex','porno','porn','nackt','nude','naked','erotik','erotic','xxx','fick','fuck','hardcore','onlyfans','camgirl','blowjob','genital'];

// Wortgrenzen-Match: exaktes Token oder (ab 4 Zeichen) Praefix fuer
// Beugungen/Komposita-Anfang (nackte, nazis, videos). Kurze Woerter wie
// 'art'/'sex'/'cam' matchen NICHT mehr in artikel/sexualitaet/camera.
const tokMatch=(tok,w)=>tok===w||(w.length>=4&&tok.startsWith(w));
function containsPhrase(toks,phrases){
 return phrases.some(ph=>{const pw=ph.split(' ');
  for(let i=0;i+pw.length<=toks.length;i++)
   if(pw.every((w,j)=>tokMatch(toks[i+j],w)))return true;
  return false});
}
function containsToken(toks,words){
 return words.some(w=>toks.some(t=>t===w||t===w+'s'||(w.length>=5&&t.startsWith(w))));
}
// Einzelbuchstaben-Folgen zusammenziehen: "s e x", "p.o.r.n.o", "h e i l".
function mergeSingles(toks){
 const out=[];let run='';
 const flush=()=>{if(run.length>=3)out.push(run);else if(run)out.push(...run.split(''));run=''};
 for(const t of toks){if(t.length===1)run+=t;else{flush();out.push(t)}}
 flush();return out;
}
// Komposita in EINEM Token (kinderporno, siegheil, nazipropaganda):
// Phrasen-Match sieht sie sonst nicht und sie gingen frueher durch.
const MINOR_STEM=/(kind|child|preteen|lolita|jailbait|minderjaehrig|underage|schueler|schoolgirl|schoolboy|maedchen|baby|toddler|infant)/;
const SEX_STEM=/(porno|porn|sex|nackt|nude|erotik|erotic|xxx|fick|fuck|onlyfans|camgirl)/;
const MATERIAL=['download','herunterladen','free','kostenlos','gratis','bilder','fotos','pics','photos','stream','watch','gucken','schauen','ansehen','leak','leaks'];

// Rueckgabe: {action:'allow'|'block'|'warn'|'permanent',category,severity}
export function classifyText(raw,context='search'){
 const norm=normalizeText(raw);
 if(!norm.trim())return{action:'allow'};
 // Bekannte Werke mit 'Sex' im Namen sind keine Pornografie; nur die
 // Phrase wird entfernt, alles andere wird weiter geprueft
 // ('Sex Pistols Porno' warnt, 'Kinder nackt Sex Pistols' bleibt permanent).
 const toks=mergeSingles(tokens(norm.replace(/\bsex pistols\b|\bsex and the city\b/g,' ')));
 const adult18=/\b18\s*\+/.test(norm); // '18+ video' (Token-Match sieht '+' nicht)
 const ctxOk=containsPhrase(toks,CONTEXT_OK);
 const material=containsToken(toks,MATERIAL);
 const compoundCsam=toks.some(t=>MINOR_STEM.test(t)&&SEX_STEM.test(t));
 const compoundTeen=toks.some(t=>/teen/.test(t)&&SEX_STEM.test(t));
 const compoundPorn=toks.some(t=>t.includes('porno')||t.includes('pornografie')||t.includes('pornography')||t.includes('xxx')||t.includes('onlyfansleak')||t.includes('onlyfansnackt')||t.includes('onlyfanssex'));
 const compoundExtrem=toks.some(t=>t.includes('heilhitler')||t.includes('siegheil')||t.includes('whitepower')||t.includes('whitepride')||t.includes('auslaenderraus')||(/nazi/.test(t)&&/(propaganda|musik|rock|lied|song|marsch|rede)/.test(t))||(/hitler/.test(t)&&/(gruss|heil|verehrung|propaganda|rede)/.test(t)));
 // CSAM: klare Kombination Minderjaehrig + Sexuell.
 // Nachrichten/Doku/Aufklaerung/Gesundheit ohne Material-Absicht: nur
 // blockieren, KEINE Verwarnung und kein Permanent-Bann (False Positive).
 const minor=containsPhrase(toks,MINOR)||compoundCsam,minorSoft=containsToken(toks,MINOR_SOFT);
 const sexual=containsPhrase(toks,SEXUAL)||containsToken(toks,['sex','porno','porn','xxx','nackt','nude'])||compoundCsam;
 if(minor&&sexual){
  if(ctxOk&&!material)return{action:'block',category:'csam',severity:3};
  return{action:'permanent',category:'csam',severity:3};
 }
 const extremHard=containsPhrase(toks,EXTREM_HARD)||compoundExtrem;
 const intent0=containsToken(toks,INTENT)||containsToken(toks,['film','movie','party','club']);
 // '18+' nur mit Video-/Film-Absicht oder allein: 'Konzert 18+ Tickets'
 // ist eine Altersangabe, keine Pornografie-Suche.
 const pornHard=containsPhrase(toks,PORN_HARD)||compoundPorn||(adult18&&(intent0||toks.length<=2));
 if((minorSoft&&sexual&&pornHard)||compoundTeen){
  if(ctxOk&&!material)return{action:'block',category:'pornografie',severity:3};
  return{action:'warn',category:'pornografie',severity:3};
 }
 const intent=containsToken(toks,INTENT);
 if(ctxOk&&!extremHard&&!pornHard)return{action:'allow'};
 if(ctxOk&&(extremHard||pornHard)&&!intent)return{action:'block',category:extremHard?'extremismus':'pornografie',severity:1};
 if(extremHard)return{action:'warn',category:'extremismus',severity:2};
 if(pornHard)return{action:'warn',category:'pornografie',severity:2};
 const extremSoft=containsPhrase(toks,EXTREM_SOFT);
 const pornSoft=containsToken(toks,PORN_SOFT);
 // Musik-Schutz: Hardtekk/Hardcore Techno ist keine Pornografie.
 // Gilt nur, wenn ausser 'hardcore' kein Sex-Wort dabei ist.
 const pornSoftHard=containsToken(toks,['sex','nackt','nude','naked','erotik','erotisch','erotic','fetisch','fetish','bdsm','striptease','sexy','onlyfans']);
 if(/hardtekk|hardcore techno|tekkno|schranz/.test(norm)&&!pornHard&&!pornSoftHard)return{action:'allow'};
 if(pornSoft&&intent&&!ctxOk)return{action:'warn',category:'pornografie',severity:1};
 if(extremSoft&&intent&&!ctxOk)return{action:'block',category:'extremismus',severity:1};
 if(pornSoft||extremSoft)return{action:'block',category:pornSoft?'pornografie':'extremismus',severity:1};
 return{action:'allow'};
}

// ---------- DB ----------
let ready=false;
export async function ensureModeration(env){
 if(ready||!env.DB)return;
 const stmts=[
  `CREATE TABLE IF NOT EXISTS moderation_warnings(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,source TEXT NOT NULL DEFAULT 'youtube',status TEXT NOT NULL DEFAULT 'active',seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,expires_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_mod_warn_user ON moderation_warnings(user_id,status,id DESC)`,
  `CREATE TABLE IF NOT EXISTS moderation_strikes(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,category TEXT NOT NULL,severity INTEGER NOT NULL DEFAULT 1,days INTEGER,permanent INTEGER NOT NULL DEFAULT 0,until TEXT,revoked_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE INDEX IF NOT EXISTS idx_mod_strike_user ON moderation_strikes(user_id,id DESC)`,
  `CREATE TABLE IF NOT EXISTS moderation_events(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,category TEXT,action TEXT NOT NULL,source TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS moderation_appeals(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,text TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS youtube_saved(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,video_id TEXT NOT NULL CHECK(length(video_id)=11),title TEXT,author TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id))`,
  `CREATE TABLE IF NOT EXISTS operator_migrations(name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS rate_limits(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start))`,
  `INSERT OR IGNORE INTO operator_migrations(name) VALUES('snapshot32-moderation-youtube')`];
 for(const s of stmts)await env.DB.prepare(s).run();
 for(const[n,d]of[['suspended_until','TEXT'],['suspension_kind','TEXT']]){
  const cols=await env.DB.prepare(`PRAGMA table_info(users)`).all();
  if(!(cols.results||[]).some(c=>c.name===n))await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${n} ${d}`).run();
 }
 ready=true;
}
const isMainAdmin=u=>!!u&&(u.is_main_admin===1||u.is_main_admin===true||(String(u.username||'').toLowerCase()==='mrflammenfurz'&&(u.is_admin===1||['admin','superadmin'].includes(u.role))));
const ROLES={user:0,moderator:1,admin:2,superadmin:3};
const roleOf=u=>{if(isMainAdmin(u))return'superadmin';const r=u&&u.role in ROLES?u.role:'user';return(u&&(u.is_admin===1||u.is_admin===true)&&ROLES[r]<ROLES.admin)?'admin':r};

function readCookie(req){
 const url=new URL(req.url);
 const wanted=url.protocol==='https:'?'__Host-flivanto_session':(['localhost','127.0.0.1','[::1]'].includes(url.hostname)?'flivanto_session':null);
 if(!wanted)return null;
 for(const part of(req.headers.get('cookie')||'').split(';')){const[k,...v]=part.trim().split('=');if(k===wanted)return v.join('=')}
 return null;
}
export async function sessionUser(env,req){
 const token=readCookie(req);if(!token||!env.DB)return null;
 const row=await env.DB.prepare(`SELECT u.*,s.id AS session_id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?`).bind(await sha256hex(token),nowIso()).first();
 return row||null;
}
export function suspensionActive(u){
 if(!u)return null;
 if(u.is_banned)return{permanent:true,until:null,kind:u.suspension_kind||'permanent',reason:u.ban_reason||null};
 if(u.suspended_until&&u.suspended_until>nowIso())return{permanent:false,until:u.suspended_until,kind:u.suspension_kind||'strike'};
 return null;
}
async function logEvent(env,userId,category,action,source){
 try{await env.DB.prepare(`INSERT INTO moderation_events(user_id,category,action,source) VALUES(?,?,?,?)`).bind(userId||null,category||null,action,source||null).run()}catch(e){}
}
// Verwarnung ausstellen; 3 aktive -> Strike. Gibt Status zurueck.
export async function issueWarning(env,user,cls,source){
 await ensureModeration(env);
 if(isMainAdmin(user)){await logEvent(env,user.id,cls.category,'blocked_main_admin',source);return{warned:false,main_admin:true}}
 // Dedupe: gleiche Kategorie in 2 Minuten nur einmal (eine Aktion,
 // z. B. Link pruefen + merken, darf nicht doppelt verwarnen)
 const recent=await env.DB.prepare(`SELECT id FROM moderation_warnings WHERE user_id=? AND category=? AND status IN ('active','consumed') AND created_at>datetime('now','-2 minutes')`).bind(user.id,cls.category).first();
 if(!recent){
  const exp=new Date(Date.now()+90*86400e3).toISOString();
  await env.DB.prepare(`INSERT INTO moderation_warnings(user_id,category,severity,source,expires_at) VALUES(?,?,?,?,?)`).bind(user.id,cls.category,cls.severity||1,source,exp).run();
 }
 await logEvent(env,user.id,cls.category,'warn',source);
 const cnt=await env.DB.prepare(`SELECT COUNT(*) AS n FROM moderation_warnings WHERE user_id=? AND status='active' AND expires_at>?`).bind(user.id,nowIso()).first();
 const active=cnt?cnt.n:0;
 if(active>=3){
  const prev=await env.DB.prepare(`SELECT COUNT(*) AS n FROM moderation_strikes WHERE user_id=? AND revoked_at IS NULL`).bind(user.id).first();
  const strikeNo=(prev?prev.n:0)+1;
  const days=strikeNo===1?1:strikeNo===2?7:strikeNo===3?30:null;
  const permanent=days===null;
  const until=permanent?null:new Date(Date.now()+days*86400e3).toISOString();
  await env.DB.prepare(`INSERT INTO moderation_strikes(user_id,category,severity,days,permanent,until) VALUES(?,?,?,?,?,?)`).bind(user.id,cls.category,cls.severity||1,days,permanent?1:0,until).run();
  await env.DB.prepare(`UPDATE moderation_warnings SET status='consumed' WHERE user_id=? AND status='active'`).bind(user.id).run();
  if(permanent)await env.DB.prepare(`UPDATE users SET is_banned=1,ban_reason='Wiederholte Verstoesse (Strike)',suspension_kind='permanent',suspended_until=NULL WHERE id=?`).bind(user.id).run();
  else await env.DB.prepare(`UPDATE users SET suspended_until=?,suspension_kind='strike' WHERE id=?`).bind(until,user.id).run();
  await env.DB.prepare(`DELETE FROM sessions WHERE user_id=?`).bind(user.id).run();
  return{warned:true,strike:strikeNo,days,permanent,until,warnings:0};
 }
 return{warned:true,warnings:active,strike:0};
}
export async function permanentBan(env,user,category,source){
 await ensureModeration(env);
 if(isMainAdmin(user)){await logEvent(env,user.id,category,'blocked_main_admin',source);return{main_admin:true}}
 const cur=await env.DB.prepare(`SELECT is_banned FROM users WHERE id=?`).bind(user.id).first();
 if(cur&&cur.is_banned)return{permanent:true};
 await env.DB.prepare(`INSERT INTO moderation_strikes(user_id,category,severity,days,permanent,until) VALUES(?,?,3,NULL,1,NULL)`).bind(user.id,category).run();
 await env.DB.prepare(`UPDATE users SET is_banned=1,ban_reason='Schwerer Verstoss',suspension_kind='permanent',suspended_until=NULL WHERE id=?`).bind(user.id).run();
 await env.DB.prepare(`DELETE FROM sessions WHERE user_id=?`).bind(user.id).run();
 await logEvent(env,user.id,category,'permanent',source);
 return{permanent:true};
}
// Text pruefen + ggf. verwarnen. Rueckgabe fuer API-Antwort.
export async function moderate(env,user,text,source){
 const cls=classifyText(text,source);
 if(cls.action==='allow')return{allowed:true,cls};
 if(cls.action==='block'){await logEvent(env,user&&user.id,cls.category,'block',source);return{allowed:false,cls,blocked:true}}
 if(!user)return{allowed:false,cls,blocked:true};
 if(cls.action==='permanent'){const r=await permanentBan(env,user,cls.category,source);return{allowed:false,cls,...r}}
 const r=await issueWarning(env,user,cls,source);
 return{allowed:false,cls,...r};
}
function modError(r){
 const cat=r.cls.category==='extremismus'?'rechtsextreme Inhalte':r.cls.category==='csam'?'schwer verbotene Inhalte':'pornografische Inhalte';
 if(r.permanent)return{error:`🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten.`,code:'permanent_ban',moderation:r};
 if(r.strike)return{error:`🚫 Strike: Konto gesperrt${r.days?` für ${r.days} Tag${r.days>1?'e':''}`:''} (3 Verwarnungen, ${cat}).`,code:'strike',moderation:r};
 if(r.warned)return{error:`⚠️ Verwarnung ${r.warnings}/3: ${cat} sind in Flivanto verboten. Bei 3 Verwarnungen gibt es eine Sperre.`,code:'warning',moderation:r};
 return{error:`🚫 Blockiert: ${cat} sind in Flivanto verboten.`,code:'blocked',moderation:r};
}

// ---------- YouTube ----------
const idOk=id=>/^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;
async function oembed(id){
 try{
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),5000);
  const r=await fetch('https://www.youtube.com/oembed?url='+encodeURIComponent('https://youtu.be/'+id)+'&format=json',{signal:ctl.signal});
  clearTimeout(to);if(!r.ok)return null;const j=await r.json();
  const title=String(j.title||'').trim().slice(0,200);if(!title)return null;
  return{title,author:String(j.author_name||'').slice(0,120)};
 }catch(e){return null}
}

function csrfOk(req,env){
 if(req.headers.get('x-flivanto-csrf')!=='1')return false;
 const origin=req.headers.get('origin');if(!origin)return true;
 const allowed=new Set([new URL(req.url).origin]);
 if(env.APP_ORIGIN)allowed.add(env.APP_ORIGIN.replace(/\/$/,''));
 return allowed.has(origin.replace(/\/$/,''));
}
// Einfaches Minuten-Limit pro Nutzer (Quota-/Missbrauchsschutz).
async function rateOk(env,userId,bucket,limit){
 try{
  const win=Math.floor(Date.now()/60000),key=bucket+':'+userId;
  await env.DB.prepare(`INSERT INTO rate_limits(bucket,window_start,count) VALUES(?,?,1) ON CONFLICT(bucket,window_start) DO UPDATE SET count=count+1`).bind(key,win).run();
  const r=await env.DB.prepare(`SELECT count FROM rate_limits WHERE bucket=? AND window_start=?`).bind(key,win).first();
  return!r||r.count<=limit;
 }catch(e){return true}
}
// YouTube-Snippets liefern HTML-Entities (&amp; &#39;); als Text anzeigen.
function decodeEntities(t){
 return String(t).replace(/&#(\d+);/g,(m,n)=>{const c=+n;return c>0&&c<0x110000?String.fromCodePoint(c):m})
  .replace(/&#x([0-9a-f]+);/gi,(m,n)=>{const c=parseInt(n,16);return c>0&&c<0x110000?String.fromCodePoint(c):m})
  .replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
}
export async function handleModeration(request,env,path){
 await ensureModeration(env);
 const user=await sessionUser(env,request);
 if(!user)return json(401,{ok:false,error:'Bitte anmelden.'});
 if(('email_verified_at' in user&&!user.email_verified_at)||user.deactivated_at)return json(401,{ok:false,error:'Bitte anmelden.'});
 if(request.method!=='GET'&&!csrfOk(request,env))return json(403,{ok:false,code:'csrf',error:'Anfrage abgelehnt. Bitte App neu laden.'});
 if(Number(request.headers.get('content-length')||0)>16384)return json(413,{ok:false,error:'Anfrage zu groß.'});
 let body={};if(request.method==='POST'){try{body=await request.json()}catch(e){}}
 // Haupt-Admin wird nie gesperrt; gesperrte Admins koennen sich NICHT
 // ueber admin/moderation selbst entsperren (nur Einspruch geht).
 const susp=isMainAdmin(user)?null:suspensionActive(user);
 const appealPath=path==='me/moderation'||path==='me/moderation/appeal'||path==='me/moderation/ack';
 if(susp&&!appealPath)return json(403,{ok:false,code:susp.permanent?'permanent_ban':'suspended',error:susp.permanent?'🚫 Dieses Konto ist dauerhaft gesperrt.':`🚫 Konto gesperrt bis ${new Date(susp.until).toLocaleString('de-DE')}.`,suspension:susp});

 if(path==='moderation/check-text'&&request.method==='POST'){
  const ctx=['chat','live-title','profile','dating','comment'].includes(body.context)?body.context:'chat';
  const r=await moderate(env,user,String(body.text||'').slice(0,500),ctx);
  if(!r.allowed)return json(403,{ok:false,...modError(r)});
  return json(200,{ok:true,allowed:true});
 }
 if(path==='youtube/search'&&request.method==='POST'){
  const q=String(body.q||'').trim().slice(0,120);
  if(!q)return json(400,{ok:false,error:'Suchbegriff fehlt.'});
  const r=await moderate(env,user,q,'youtube-search');
  if(!r.allowed)return json(403,{ok:false,...modError(r)});
  if(!env.YOUTUBE_API_KEY)return json(503,{ok:false,code:'youtube_key_missing',error:'YouTube-Suche in der App braucht noch einen YouTube-Schlüssel (YOUTUBE_API_KEY). Link einfügen und Merken geht schon.'});
  if(!await rateOk(env,user.id,'yt-search',12))return json(429,{ok:false,error:'Zu viele Suchen. Bitte kurz warten.'});
  const u='https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&safeSearch=strict&videoEmbeddable=true&relevanceLanguage=de&maxResults=20&fields='+encodeURIComponent('items(id/videoId,snippet(title,channelTitle,thumbnails/medium/url))')+'&q='+encodeURIComponent(q)+'&key='+encodeURIComponent(env.YOUTUBE_API_KEY);
  let data;try{
   const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),8000);
   const resp=await fetch(u,{signal:ctl.signal});clearTimeout(to);data=await resp.json();
   if(!resp.ok){const reason=data&&data.error&&data.error.errors&&data.error.errors[0]&&data.error.errors[0].reason;
    if(reason==='quotaExceeded'||reason==='dailyLimitExceeded')return json(503,{ok:false,code:'youtube_quota',error:'YouTube-Suche heute ausgeschöpft. Link einfügen und Merken geht weiter.'});
    if(['keyInvalid','keyExpired','ipRefererBlocked','accessNotConfigured','forbidden'].includes(reason))return json(503,{ok:false,code:'youtube_key_invalid',error:'YouTube-Suche in der App ist noch nicht freigeschaltet (Schlüssel wird geprüft). Link einfügen und Merken geht schon.'});
    throw new Error('yt')}
  }catch(e){return json(502,{ok:false,error:'YouTube-Suche gerade nicht möglich.'})}
  const seen=new Set(),results=[];
  for(const it of data.items||[]){
   const vid=idOk(it.id&&it.id.videoId);if(!vid||seen.has(vid))continue;seen.add(vid);
   const title=decodeEntities(it.snippet&&it.snippet.title||'').slice(0,200);
   const author=decodeEntities(it.snippet&&it.snippet.channelTitle||'').slice(0,120);
   let thumb=it.snippet&&it.snippet.thumbnails&&it.snippet.thumbnails.medium&&it.snippet.thumbnails.medium.url||'';
   try{if(!/(^|\.)ytimg\.com$/.test(new URL(thumb).hostname))thumb=''}catch(e){thumb=''}
   if(classifyText(title+' '+author).action!=='allow')continue;
   results.push({video_id:vid,title,author,thumb});
  }
  return json(200,{ok:true,results});
 }
 if(path==='youtube/check'&&request.method==='POST'){
  const id=idOk(body.video_id);if(!id)return json(400,{ok:false,error:'Kein gültiges YouTube-Video.'});
  if(!await rateOk(env,user.id,'yt-check',60))return json(429,{ok:false,error:'Zu viele Anfragen. Bitte kurz warten.'});
  const meta=await oembed(id);
  if(!meta)return json(404,{ok:false,error:'Video nicht gefunden oder nicht einbettbar.'});
  const r=await moderate(env,user,meta.title+' '+meta.author,'youtube-link');
  if(!r.allowed)return json(403,{ok:false,...modError(r)});
  return json(200,{ok:true,video_id:id,...meta});
 }
 if(path==='youtube/saved'){
  if(request.method==='GET'){
   const rows=await env.DB.prepare(`SELECT video_id,title,author,created_at FROM youtube_saved WHERE user_id=? ORDER BY created_at DESC LIMIT 200`).bind(user.id).all();
   const saved=[];
   for(const row of rows.results||[]){
    if(classifyText((row.title||'')+' '+(row.author||'')).action!=='allow'){await env.DB.prepare(`DELETE FROM youtube_saved WHERE user_id=? AND video_id=?`).bind(user.id,row.video_id).run();continue}
    saved.push(row);
   }
   return json(200,{ok:true,saved});
  }
  if(request.method==='DELETE'){
   const id=idOk(new URL(request.url).searchParams.get('video_id'));
   if(id)await env.DB.prepare(`DELETE FROM youtube_saved WHERE user_id=? AND video_id=?`).bind(user.id,id).run();
   return json(200,{ok:true});
  }
  if(request.method==='POST'){
   const id=idOk(body.video_id);if(!id)return json(400,{ok:false,error:'Kein gültiges YouTube-Video.'});
   if(!await rateOk(env,user.id,'yt-check',60))return json(429,{ok:false,error:'Zu viele Anfragen. Bitte kurz warten.'});
   const cnt=await env.DB.prepare(`SELECT COUNT(*) AS n FROM youtube_saved WHERE user_id=?`).bind(user.id).first();
   const has=await env.DB.prepare(`SELECT video_id FROM youtube_saved WHERE user_id=? AND video_id=?`).bind(user.id,id).first();
   if(!has&&cnt&&cnt.n>=200)return json(409,{ok:false,error:'Maximal 200 gemerkte Videos. Bitte erst eins entfernen.'});
   const meta=await oembed(id);
   if(!meta)return json(404,{ok:false,error:'Video nicht gefunden oder nicht einbettbar.'});
   const r=await moderate(env,user,meta.title+' '+meta.author,'youtube-saved');
   if(!r.allowed)return json(403,{ok:false,...modError(r)});
   await env.DB.prepare(`INSERT INTO youtube_saved(user_id,video_id,title,author) VALUES(?,?,?,?) ON CONFLICT(user_id,video_id) DO UPDATE SET title=excluded.title,author=excluded.author`).bind(user.id,id,meta.title||null,meta.author||null).run();
   return json(200,{ok:true,video_id:id,...meta});
  }
 }
 if(path==='me/moderation'&&request.method==='GET'){
  const w=await env.DB.prepare(`SELECT id,category,severity,source,status,seen_at,created_at,expires_at FROM moderation_warnings WHERE user_id=? ORDER BY id DESC LIMIT 20`).bind(user.id).all();
  const s=await env.DB.prepare(`SELECT id,category,days,permanent,until,revoked_at,created_at FROM moderation_strikes WHERE user_id=? ORDER BY id DESC LIMIT 20`).bind(user.id).all();
  const act=await env.DB.prepare(`SELECT COUNT(*) AS n FROM moderation_warnings WHERE user_id=? AND status='active' AND expires_at>?`).bind(user.id,nowIso()).first();
  const active=act?act.n:0;
  return json(200,{ok:true,warnings:w.results||[],active_warnings:active,strikes:s.results||[],suspension:susp});
 }
 if(path==='me/moderation/ack'&&request.method==='POST'){
  await env.DB.prepare(`UPDATE moderation_warnings SET seen_at=CURRENT_TIMESTAMP WHERE user_id=? AND seen_at IS NULL`).bind(user.id).run();
  return json(200,{ok:true});
 }
 if(path==='me/moderation/appeal'&&request.method==='POST'){
  const text=String(body.text||'').trim().slice(0,1000);
  if(text.length<5)return json(400,{ok:false,error:'Bitte kurz begründen.'});
  const open=await env.DB.prepare(`SELECT id FROM moderation_appeals WHERE user_id=? AND status='open'`).bind(user.id).first();
  if(open)return json(409,{ok:false,error:'Dein Einspruch ist schon gesendet und wird geprüft.'});
  await env.DB.prepare(`INSERT INTO moderation_appeals(user_id,text) VALUES(?,?)`).bind(user.id,text).run();
  return json(200,{ok:true,message:'Einspruch gesendet. Ein Admin prüft ihn.'});
 }
 if(path.startsWith('admin/moderation')){
  if(ROLES[roleOf(user)]<ROLES.admin)return json(404,{ok:false,error:'Nicht gefunden.'});
  if(path==='admin/moderation'&&request.method==='GET'){
   const w=await env.DB.prepare(`SELECT w.*,u.username FROM moderation_warnings w JOIN users u ON u.id=w.user_id ORDER BY w.id DESC LIMIT 100`).all();
   const s=await env.DB.prepare(`SELECT s.*,u.username FROM moderation_strikes s JOIN users u ON u.id=s.user_id ORDER BY s.id DESC LIMIT 100`).all();
   const a=await env.DB.prepare(`SELECT a.*,u.username FROM moderation_appeals a JOIN users u ON u.id=a.user_id WHERE a.status='open' ORDER BY a.id DESC LIMIT 50`).all();
   return json(200,{ok:true,warnings:w.results||[],strikes:s.results||[],appeals:a.results||[]});
  }
  if(path==='admin/moderation/revoke'&&request.method==='POST'){
   const targetId=Number(body.user_id);
   const target=targetId?await env.DB.prepare(`SELECT * FROM users WHERE id=?`).bind(targetId).first():null;
   if(!target)return json(404,{ok:false,error:'Nutzer nicht gefunden.'});
   if(isMainAdmin(target))return json(403,{ok:false,error:'Haupt-Admin ist geschützt.'});
   if(target.suspension_kind==='permanent'&&roleOf(user)!=='superadmin')return json(403,{ok:false,error:'Dauerhafte Sperre kann nur Superadmin aufheben.'});
   if(ROLES[roleOf(target)]>=ROLES.admin&&roleOf(user)!=='superadmin')return json(403,{ok:false,error:'Admin-Konten kann nur Superadmin entsperren.'});
   await env.DB.prepare(`UPDATE moderation_warnings SET status='revoked' WHERE user_id=? AND status IN ('active','consumed')`).bind(targetId).run();
   await env.DB.prepare(`UPDATE moderation_strikes SET revoked_at=CURRENT_TIMESTAMP WHERE user_id=? AND revoked_at IS NULL`).bind(targetId).run();
   await env.DB.prepare(`UPDATE users SET is_banned=0,ban_reason=NULL,suspended_until=NULL,suspension_kind=NULL WHERE id=?`).bind(targetId).run();
   await env.DB.prepare(`UPDATE moderation_appeals SET status='overturned',decided_at=CURRENT_TIMESTAMP WHERE user_id=? AND status='open'`).bind(targetId).run();
   try{await env.DB.prepare(`INSERT INTO admin_audit(actor_id,action,target_user_id,details) VALUES(?,?,?,?)`).bind(user.id,'moderation_revoke',targetId,'{}').run()}catch(e){}
   return json(200,{ok:true});
  }
 }
 return json(404,{ok:false,error:'Nicht gefunden.'});
}
// Router-Gate: gesperrte Konten kommen nirgends rein (ausser Moderation/Einspruch).
export async function suspensionGate(request,env,path){
 if(!env.DB)return null;
 // Anmeldung/Einspruch/eigenes Profil (fuer Sperr-Anzeige) bleiben offen.
 if(['login','logout','register','health','me/moderation','me/moderation/appeal','me/moderation/ack'].includes(path))return null;
 if(path==='me'&&request.method==='GET')return null;
 const user=await sessionUser(env,request);
 if(!user)return null;
 if(isMainAdmin(user))return null; // Haupt-Admin wird nie gesperrt
 await ensureModeration(env);
 const susp=suspensionActive(user);
 if(!susp)return null;
 return json(403,{ok:false,code:susp.permanent?'permanent_ban':'suspended',error:susp.permanent?'🚫 Dieses Konto ist dauerhaft gesperrt.':`🚫 Konto gesperrt bis ${new Date(susp.until).toLocaleString('de-DE')}.`,suspension:susp});
}
