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
async function paypalToken(env){const base=env.PAYPAL_ENV==='live'?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com';const r=await fetch(base+'/v1/oauth2/token',{method:'POST',headers:{authorization:'Basic '+btoa(env.PAYPAL_CLIENT_ID+':'+env.PAYPAL_CLIENT_SECRET),'content-type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});const d=await r.json();if(!r.ok)throw new Error('PayPal Anmeldung fehlgeschlagen');return {base,token:d.access_token}}
export async function onRequest(context){
 const {request,env}=context;const url=new URL(request.url);const path=url.pathname.replace(/^\/api\/?/,'');
 if(!env.DB)return json({ok:false,error:'Datenbank DB ist noch nicht verbunden'},503);
 try{
  if(request.method==='GET'&&(path===''||path==='health')){const row=await env.DB.prepare('SELECT COUNT(*) AS users FROM users').first();return json({ok:true,app:'Flivanto',database:'connected',users:row.users,email_verification:!!((env.RESEND_API_KEY||env.BREVO_API_KEY)&&env.EMAIL_FROM)})}
  if(request.method==='GET'&&path==='profiles'){const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.city,p.looking_for,p.interests FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE COALESCE(p.is_visible,1)=1 AND u.email_verified_at IS NOT NULL ORDER BY u.id`).all();return json({ok:true,profiles:results})}
  if(request.method==='GET'&&path==='location-info'){const cf=request.cf||{};return json({ok:true,city:cf.city||null,latitude:cf.latitude?Number(cf.latitude):null,longitude:cf.longitude?Number(cf.longitude):null})}
  if(request.method==='POST'&&path==='register'){
    const body=await request.json();
    if(!body.username||!body.display_name||!body.email||!body.password||!body.birthdate||!body.city)return json({ok:false,error:'Benutzername, Name, E-Mail, Geburtstag, Stadt und Passwort sind Pflicht'},400);const birth=new Date(body.birthdate+'T00:00:00Z');const now=new Date();let age=now.getUTCFullYear()-birth.getUTCFullYear();if(now.getUTCMonth()<birth.getUTCMonth()||(now.getUTCMonth()===birth.getUTCMonth()&&now.getUTCDate()<birth.getUTCDate()))age--;if(!birth.getTime()||age<18||age>120)return json({ok:false,error:'Flivanto ist nur ab 18 Jahren'},403);body.city=request.cf?.city||body.city;
    if(body.password.length<8)return json({ok:false,error:'Passwort muss mindestens 8 Zeichen haben'},400);
    if(body.website)return json({ok:false,error:'Registrierung abgelehnt'},400);
    if(!body.form_started_at||Date.now()-body.form_started_at<3000)return json({ok:false,error:'Bitte kurz warten und erneut versuchen'},429);
    if(!body.human_check)return json({ok:false,error:'Bitte bestätige, dass du ein Mensch bist'},403);
    const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
    const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,body.email).first();
    if(attempts.count>=5)return json({ok:false,error:'Zu viele Versuche. Bitte später erneut versuchen.'},429);
    await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,body.email).run();
    if(!body.device_id)return json({ok:false,error:'Geräte-ID fehlt'},400);const deviceHash=await sha256(body.device_id);const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();if(existingDevice)return json({ok:false,error:'Auf diesem Gerät gibt es schon ein Flivanto-Konto. Nur ein Konto pro Gerät ist erlaubt.'},409);const existingUser=await env.DB.prepare('SELECT id FROM users WHERE username=? OR email=?').bind(body.username,body.email).first();if(existingUser)return json({ok:false,error:'Benutzername oder E-Mail ist schon registriert'},409);const passwordHash=await hashPassword(body.password);
    const result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,bio,city,birthdate) VALUES (?,?,?,?,?,?,?)').bind(body.username,body.display_name,body.email,passwordHash,body.bio||null,body.city,body.birthdate).run();
    const userId=result.meta.last_row_id;await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id) VALUES (?)').bind(userId),env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId)]);await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?)').bind(deviceHash,userId).run();const token=randomToken();const tokenHash=await sha256(token);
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
    const user=await env.DB.prepare('SELECT id,username,display_name,email,password_hash,email_verified_at,is_admin,is_banned FROM users WHERE username=? OR email=?').bind(body.login||'',body.login||'').first();
    if(!user||!(await checkPassword(body.password||'',user.password_hash)))return json({ok:false,error:'Login oder Passwort falsch'},401);
    if(user.is_banned)return json({ok:false,error:'Dieses Konto ist gesperrt'},403);if(!user.email_verified_at)return json({ok:false,error:'Bitte bestätige zuerst deine E-Mail-Adresse'},403);if(body.device_id){const deviceHash=await sha256(body.device_id);const existingDevice=await env.DB.prepare('SELECT user_id FROM device_accounts WHERE device_hash=?').bind(deviceHash).first();if(existingDevice&&existingDevice.user_id!==user.id)return json({ok:false,error:'Dieses Gerät ist schon mit einem anderen Konto verbunden.'},409);await env.DB.prepare('INSERT INTO device_accounts (device_hash,user_id) VALUES (?,?) ON CONFLICT(device_hash) DO UPDATE SET last_seen_at=CURRENT_TIMESTAMP').bind(deviceHash,user.id).run()}
    return json({ok:true,user:{id:user.id,username:user.username,display_name:user.display_name,email:user.email,email_verified:true,is_admin:!!user.is_admin}});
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
  if(request.method==='GET'&&path==='stats'){
    const creatorId=Number(url.searchParams.get('creator_id')||0);const videoId=Number(url.searchParams.get('video_id')||0);
    const followers=creatorId?await env.DB.prepare('SELECT COUNT(*) AS count FROM follows WHERE following_id=?').bind(creatorId).first():{count:0};
    const following=creatorId?await env.DB.prepare('SELECT COUNT(*) AS count FROM follows WHERE follower_id=?').bind(creatorId).first():{count:0};
    const likes=videoId?await env.DB.prepare('SELECT COUNT(*) AS count FROM video_likes WHERE video_id=?').bind(videoId).first():{count:0};
    const comments=videoId?await env.DB.prepare('SELECT COUNT(*) AS count FROM comments WHERE video_id=?').bind(videoId).first():{count:0};return json({ok:true,followers:followers.count,following:following.count,likes:likes.count,comments:comments.count,updated_at:new Date().toISOString()});
  }
  if(request.method==='POST'&&path==='follow'){
    const body=await request.json();if(body.follower_id===body.following_id)return json({ok:false,error:'Du kannst dir nicht selbst folgen'},400);
    if(body.action==='unfollow')await env.DB.prepare('DELETE FROM follows WHERE follower_id=? AND following_id=?').bind(body.follower_id,body.following_id).run();
    else await env.DB.prepare('INSERT OR IGNORE INTO follows (follower_id,following_id) VALUES (?,?)').bind(body.follower_id,body.following_id).run();
    const count=await env.DB.prepare('SELECT COUNT(*) AS count FROM follows WHERE following_id=?').bind(body.following_id).first();return json({ok:true,followers:count.count});
  }
  if(request.method==='POST'&&path==='like'){
    const body=await request.json();
    if(body.action==='unlike')await env.DB.prepare('DELETE FROM video_likes WHERE user_id=? AND video_id=?').bind(body.user_id,body.video_id).run();
    else await env.DB.prepare('INSERT OR IGNORE INTO video_likes (user_id,video_id) VALUES (?,?)').bind(body.user_id,body.video_id).run();
    const count=await env.DB.prepare('SELECT COUNT(*) AS count FROM video_likes WHERE video_id=?').bind(body.video_id).first();return json({ok:true,likes:count.count});
  }
  if(request.method==='GET'&&path==='comments'){
    const videoId=Number(url.searchParams.get('video_id')||1);const rows=await env.DB.prepare('SELECT comments.id,comments.body,comments.created_at,users.username,users.display_name FROM comments JOIN users ON users.id=comments.user_id LEFT JOIN profiles ON profiles.user_id=users.id WHERE comments.video_id=? ORDER BY comments.id DESC LIMIT 100').bind(videoId).all();return json({ok:true,comments:rows.results});
  }
  if(request.method==='POST'&&path==='comments'){
    const body=await request.json();if(!body.user_id)return json({ok:false,error:'Bitte zuerst anmelden'},401);if(!body.body?.trim())return json({ok:false,error:'Kommentar fehlt'},400);
    const result=await env.DB.prepare('INSERT INTO comments (video_id,user_id,body) VALUES (?,?,?)').bind(body.video_id||1,body.user_id,body.body.trim().slice(0,500)).run();return json({ok:true,id:result.meta.last_row_id});
  }
  if(request.method==='POST'&&path==='location'){
    const body=await request.json();if(!body.user_id)return json({ok:false,error:'Bitte zuerst anmelden'},401);
    await env.DB.prepare('UPDATE profiles SET latitude=?,longitude=?,location_updated_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(body.latitude,body.longitude,body.user_id).run();return json({ok:true});
  }
  if(request.method==='GET'&&path==='nearby'){
    const lat=Number(url.searchParams.get('lat')),lon=Number(url.searchParams.get('lon')),radius=Number(url.searchParams.get('radius')||50);
    if(!lat||!lon)return json({ok:false,error:'Standort fehlt'},400);
    const rows=await env.DB.prepare(`SELECT users.id,users.username,users.display_name,users.city,users.bio,profiles.latitude,profiles.longitude,
      (6371*acos(min(1,max(-1,cos(radians(?))*cos(radians(profiles.latitude))*cos(radians(profiles.longitude)-radians(?))+sin(radians(?))*sin(radians(profiles.latitude)))))) AS distance_km
      FROM profiles JOIN users ON users.id=profiles.user_id WHERE profiles.latitude IS NOT NULL AND profiles.longitude IS NOT NULL AND distance_km<=? ORDER BY distance_km ASC LIMIT 100`).bind(lat,lon,lat,radius).all();
    return json({ok:true,people:rows.results});
  }
  if(path.startsWith('admin/')){
    const adminId=Number(request.headers.get('x-admin-id')||url.searchParams.get('admin_id')||0);
    const admin=adminId?await env.DB.prepare('SELECT id,is_admin FROM users WHERE id=?').bind(adminId).first():null;
    if(!admin?.is_admin && request.headers.get('x-admin-secret')!==env.ADMIN_SECRET)return json({ok:false,error:'Kein Admin-Zugriff'},403);
    if(request.method==='GET'&&path==='admin/users'){const rows=await env.DB.prepare('SELECT users.id,users.username,users.display_name,users.email,users.city,users.email_verified_at,users.is_admin,users.is_banned,COALESCE(wallets.coins,0) AS coins,COALESCE(wallets.diamonds,0) AS diamonds FROM users LEFT JOIN wallets ON wallets.user_id=users.id ORDER BY users.id DESC LIMIT 200').all();return json({ok:true,users:rows.results})}
    if(request.method==='POST'&&path==='admin/update-user'){
      const body=await request.json();
      await env.DB.batch([
        env.DB.prepare('UPDATE users SET display_name=COALESCE(?,display_name),city=COALESCE(?,city),is_admin=COALESCE(?,is_admin),is_banned=COALESCE(?,is_banned),email_verified_at=CASE WHEN ?=1 THEN CURRENT_TIMESTAMP WHEN ?=0 THEN NULL ELSE email_verified_at END WHERE id=?').bind(body.display_name||null,body.city||'Eisenach',body.is_admin??null,body.is_banned??null,body.email_verified??null,body.email_verified??null,body.user_id),
        env.DB.prepare('INSERT INTO wallets (user_id,coins,diamonds) VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET coins=COALESCE(?,coins),diamonds=COALESCE(?,diamonds)').bind(body.user_id,body.coins||0,body.diamonds||0,body.coins??null,body.diamonds??null)
      ]);return json({ok:true});
    }
    if(request.method==='POST'&&path==='admin/delete-user'){const body=await request.json();await env.DB.prepare('DELETE FROM users WHERE id=?').bind(body.user_id).run();return json({ok:true})}
    if(request.method==='GET'&&path==='admin/payouts'){const rows=await env.DB.prepare('SELECT * FROM payout_requests ORDER BY id DESC LIMIT 100').all();return json({ok:true,payouts:rows.results})}
  }
  if(request.method==='POST'&&path==='users'){return json({ok:false,error:'Bitte /api/register verwenden'},400)}
  if(request.method==='POST'&&path==='messages'){const body=await request.json();if(!body.sender_id||!body.receiver_id||!body.body)return json({ok:false,error:'sender_id, receiver_id und body fehlen'},400);const result=await env.DB.prepare('INSERT INTO messages (match_id,sender_id,receiver_id,body) VALUES (?,?,?,?)').bind(body.match_id||null,body.sender_id,body.receiver_id,body.body).run();return json({ok:true,id:result.meta.last_row_id},201)}
  return json({ok:false,error:'Route nicht gefunden'},404);
 }catch(error){return json({ok:false,error:String(error.message||error)},500)}
}
