function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8'}})}
function html(body,status=200){return new Response(body,{status,headers:{'content-type':'text/html; charset=utf-8'}})}
async function sha256(text){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function randomToken(){const a=new Uint8Array(32);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function hashPassword(password,salt=randomToken().slice(0,32)){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);const hash=[...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('');return `${salt}:${hash}`}
async function checkPassword(password,stored){if(!stored||!stored.includes(':'))return false;const salt=stored.split(':')[0];return await hashPassword(password,salt)===stored}
async function sendVerificationEmail(env,email,name,link){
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
export async function onRequest(context){
 const {request,env}=context;const url=new URL(request.url);const path=url.pathname.replace(/^\/api\/?/,'');
 if(!env.DB)return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503);
 try{
  if(request.method==='GET'&&(path===''||path==='health')){const row=await env.DB.prepare('SELECT COUNT(*) AS users FROM users').first();return json({ok:true,app:'Flivanto',database:'connected',users:row.users,email_verification:!!((env.RESEND_API_KEY||env.BREVO_API_KEY)&&env.EMAIL_FROM)})}
  if(request.method==='GET'&&path==='profiles'){const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.city,p.looking_for,p.interests FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE COALESCE(p.is_visible,1)=1 ORDER BY u.id`).all();return json({ok:true,profiles:results})}
  if(request.method==='POST'&&path==='register'){
    const body=await request.json();
    if(!body.username||!body.display_name||!body.email||!body.password)return json({ok:false,error:'Benutzername, Name, E-Mail und Passwort sind Pflicht'},400);
    if(body.password.length<8)return json({ok:false,error:'Passwort muss mindestens 8 Zeichen haben'},400);
    if(body.website)return json({ok:false,error:'Registrierung abgelehnt'},400);
    if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
    if(env.TURNSTILE_SECRET){if(!body.turnstile_token)return json({ok:false,error:'Bitte Anti-Bot-Prüfung abschließen'},400);const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({secret:env.TURNSTILE_SECRET,response:body.turnstile_token,remoteip:request.headers.get('CF-Connecting-IP')||undefined})});const verified=await verify.json();if(!verified.success)return json({ok:false,error:'Anti-Bot-Prüfung fehlgeschlagen'},403)}
    const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
    const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,body.email).first();
    if(attempts.count>=5)return json({ok:false,error:'Zu viele Versuche. Bitte später erneut versuchen.'},429);
    await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,body.email).run();
    if(!body.device_id)return json({ok:false,error:'Geräte-ID fehlt'},400);const deviceHash=await sha256(body.device_id);const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();if(existingDevice)return json({ok:false,error:'Auf diesem Gerät gibt es schon ein Flivanto-Konto. Nur ein Konto pro Gerät ist erlaubt.'},409);const passwordHash=await hashPassword(body.password);
    const result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,bio,city) VALUES (?,?,?,?,?,?)').bind(body.username,body.display_name,body.email,passwordHash,body.bio||null,body.city||null).run();
    const userId=result.meta.last_row_id;await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,userId).run();const token=randomToken();const tokenHash=await sha256(token);
    await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,tokenHash).run();
    const link=`${url.origin}/api/verify-email?token=${token}`;
    const sent=await sendVerificationEmail(env,body.email,body.display_name,link);
    return json({ok:true,id:userId,email_sent:sent,message:sent?'Bitte prüfe dein E-Mail-Postfach und klicke auf den Bestätigungslink.':'Konto erstellt. Der E-Mail-Versand wird noch eingerichtet.'},201);
  }
  if(request.method==='GET'&&path==='verify-email'){
    const token=url.searchParams.get('token')||'';const tokenHash=await sha256(token);
    const row=await env.DB.prepare("SELECT id,user_id FROM email_verification_tokens WHERE token_hash=? AND used_at IS NULL AND expires_at>datetime('now')").bind(tokenHash).first();
    if(!row)return html('<h1>Link ungültig oder abgelaufen</h1><p>Bitte fordere eine neue Bestätigungs-E-Mail an.</p>',400);
    await env.DB.batch([env.DB.prepare("UPDATE users SET email_verified_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.user_id),env.DB.prepare("UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.id)]);
    return html('<meta http-equiv="refresh" content="3;url=/"><h1>✅ E-Mail bestätigt!</h1><p>Dein Flivanto-Konto ist jetzt aktiv. Du wirst weitergeleitet …</p>');
  }
  if(request.method==='POST'&&path==='login'){
    const body=await request.json();
    const user=await env.DB.prepare('SELECT id,username,display_name,email,password_hash,email_verified_at FROM users WHERE username=? OR email=?').bind(body.login||'',body.login||'').first();
    if(!user||!(await checkPassword(body.password||'',user.password_hash)))return json({ok:false,error:'Login oder Passwort falsch'},401);
    if(!user.email_verified_at)return json({ok:false,error:'Bitte bestätige zuerst deine E-Mail-Adresse'},403);if(body.device_id){const deviceHash=await sha256(body.device_id);const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();if(existingDevice&&existingDevice.user_id!==user.id)return json({ok:false,error:'Dieses Gerät ist schon mit einem anderen Konto verbunden.'},409);await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?) ON CONFLICT(device_hash) DO UPDATE SET last_seen_at=CURRENT_TIMESTAMP').bind(deviceHash,user.id).run()}
    return json({ok:true,user:{id:user.id,username:user.username,display_name:user.display_name,email:user.email}});
  }
  if(request.method==='POST'&&path==='users'){return json({ok:false,error:'Bitte /api/register verwenden'},400)}
  if(request.method==='POST'&&path==='messages'){const body=await request.json();if(!body.sender_id||!body.receiver_id||!body.body)return json({ok:false,error:'sender_id, receiver_id und body fehlen'},400);const result=await env.DB.prepare('INSERT INTO messages (match_id,sender_id,receiver_id,body) VALUES (?,?,?,?)').bind(body.match_id||null,body.sender_id,body.receiver_id,body.body).run();return json({ok:true,id:result.meta.last_row_id},201)}
  return json({ok:false,error:'Route nicht gefunden'},404);
 }catch(error){return json({ok:false,error:String(error.message||error)},500)}
}
