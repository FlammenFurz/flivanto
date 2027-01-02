// Snapshot 149 (KI10 10391-10400): Version 2027.01.02-145,
// Update nur App-Neustart, APK 5.7/50 selten kein Zwang,
// PWA Offline-Queue Sync-Anstoss, alte Caches weg.
// Snapshot 147: Version 2027.01.02-145,
// Logo/Icon/Fehlerdatei ?v=151. Shell netz-zuerst nur
// Snapshot 147 (KI9 10181-10190): Version 2027.01.02-145,
// Snapshot 148 (KI2 10211-10220): Version 2027.01.02-145,
// Dating/Lupe, Refs ?v=151 (Integrator: Live/Spiele/Backend).
// Snapshot 147: Version 2027.01.02-143,
// Logo/Icon/Fehlerdatei ?v=151. Shell netz-zuerst nur
// Snapshot 147 (KI9 10181-10190): Version 2027.01.02-143,
// Snapshot 148 (KI9 10281-10290): Version 2027.01.02-145,
// Logo/Icon/Fehlerdatei ?v=151, ehrliche Offline-Seite.
// Logo/Icon/Fehlerdatei ?v=151, neues Logo. Shell netz-zuerst nur
// beim Start/Neustart, Bereiche+Version-Assets cache-
// zuerst: kein Versions-Mix/Banner/Pause waehrend Nutzung.
// Web-Update nur bei App-Neustart automatisch ohne
// Bestaetigung: kein skipWaiting/claim, kein Broadcast/
// Banner/Pause/Reload waehrend Nutzung (nur get-version-
// Antwort an den Fragenden). APK selten/unveraendert
// 5.7/50, kein Zwang (app-version.json). /api/ nie Cache.
const VERSION='2027.01.02-151';
const CACHE='flivanto-'+VERSION;
/*155/KI46 13351: '/' nicht doppelt precachen (=/index.html,
   ~525KB je Update), icon-180/maskable nicht offline-kritisch
   (Browser holt sie bei Installation; 192/512 bleiben).
   Offline-'/' faellt unten auf /index.html zurueck. */
const CORE=['/index.html','/manifest.webmanifest?v=151','/fehler.js?v=151','/ui155.js?v=151','/ui155.css?v=151','/recht.html','/logo.svg?v=151','/icon.svg?v=151','/icon-192.png?v=151','/icon-512.png?v=151','/chat/index.html','/chat/chat.css?v=151','/chat/chat.js?v=151','/profile/index.html','/profile/profile.css?v=151','/profile/profile.js?v=151']; /*149 Offline: Shell+ui149/Recht+Chat/Profil precached, /api nie*/
/*148/KI9: Offline-Navigation ehrlich mit Rueckweg statt
   nacktem Text; Nicht-Navigation bleibt schlicht 503. */
const offlineResp=req=>req.mode==='navigate'
 ?new Response('<!doctype html><html lang="de"><head><meta charset="utf-8">'
  +'<meta name="viewport" content="width=device-width,initial-scale=1">'
  +'<title>Flivanto offline</title></head>'
  +'<body style="margin:0;background:#07031a;color:#fff;font-family:system-ui,sans-serif;padding:24px">'
  +'<h1>Offline</h1><p>Diese Seite ist noch nicht gespeichert und braucht Internet. '
  +'Gespeicherte Seiten (Start, Chat, Profil, Recht) gehen auch offline, geparkte Textnachrichten werden bei Verbindung gesendet.</p>'
  +'<p><a href="/" style="color:#00F5D4;font-weight:800">Zur Startseite</a></p></body></html>',
  {status:503,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}})
 :new Response('Offline – diese Seite ist noch nicht gespeichert.',
  {status:503,headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}});
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(async c=>{
    /* Snapshot 75 (2906): Nur aktivieren, wenn die Shell wirklich
       im neuen Cache liegt. Sonst wuerde Activate den alten
       Cache loeschen und Offline stuende ohne App da – die alte
       Version bleibt dann ehrlich aktiv, bis es klappt. */
    let shell=false;
    await Promise.all(CORE.map(u=>
      fetch(u,{cache:'reload'}).then(async r=>{
        /* 100 (5409): HTML-Fallback (SPA-Routing) nie als
           Logo/Manifest cachen – sonst steht offline ein
           kaputtes Logo, obwohl der Server gesund ist. */
        const ct=r.headers.get('content-type')||'';
        if(r.ok&&!(/\.(svg|png|webmanifest|js|css|json)(\?|$)/.test(u)
          &&/text\/html/i.test(ct))){await c.put(u,r);
          if(u==='/index.html')shell=true}
      }).catch(()=>{})));
    /*141/KI9 9582: Ohne Shell im neuen Cache Install ehrlich
       scheitern lassen - alter SW/Offline bleibt aktiv, neuer
       Versuch beim naechsten App-Neustart. Kein skipWaiting. */
    if(!shell)throw new Error('shell missing');
  }));
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    /* 75 (2906): Alte Caches nur loeschen, wenn der neue die
       Shell hat – sonst bleibt Offline ueber den alten Cache. */
    const c=await caches.open(CACHE);
    const shell=await c.match('/index.html')||await c.match('/');
    if(shell){
      const ks=await caches.keys();
      await Promise.all(ks.filter(k=>k!==CACHE)
        .map(k=>caches.delete(k)));
    }
    /*131 kein claim*/
    /* 132: bewusst KEIN postMessage an offene Tabs - eine
       noch laufende alte Shell darf keinen Update-Hinweis
       zeigen; neue Version gilt erst ab App-Neustart. */
  })());
});
/* 132: 'flivanto:skip-waiting' bleibt bewusster No-op (alte
   Shells duerfen ihn senden, er aktiviert nie waehrend der
   Nutzung). Aktivierung erst, wenn alle Clients zu sind
   (= App-Neustart), dann automatisch ohne Bestaetigung.
   Activate behaelt alte Caches ohne neue Shell, Offline
   bleibt dann ehrlich die alte Version. */
self.addEventListener('message',e=>{
  if(e.data==='flivanto:skip-waiting')/*131 update nur Neustart: kein skipWaiting*/;
  /* 113 (6701): Shell darf die aktive Version abfragen. */
  if(e.data&&e.data.type==='flivanto:get-version'
     &&e.ports&&e.ports[0])
    e.ports[0].postMessage({type:'flivanto:version',version:VERSION});
});
/*149/KI10 PWA Offline-Queue: Background-Sync stoesst nur
   offene Fenster zum echten Senden an (Queue liegt konto-
   gebunden im Chat, SW sendet selbst nichts und erfindet
   keinen Erfolg). Kein Fenster = bleibt ehrlich geparkt,
   naechster Start/online sendet. Kein Update-Banner. */
self.addEventListener('sync',e=>{
  if(e.tag!=='flivanto-msg-queue149')return;
  e.waitUntil(self.clients.matchAll({type:'window',
    includeUncontrolled:true}).then(cs=>Promise.all(
    cs.map(c=>{try{c.postMessage(
      {type:'flivanto:queue-flush149'})}catch(_){}}))));
});
let ownCacheP155=null;
const ownCache155=()=>ownCacheP155||(ownCacheP155=
  caches.open(CACHE).catch(e=>{ownCacheP155=null;throw e}));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  /* 113 (6707): API, Versionsdateien und der Worker selbst gehen
     IMMER ans Netz und werden nie gecacht – sonst zeigte die App
     alte Live-Zaehler bzw. saehe ein Update nie. */
  /*153/11959: Profilbild/Banner auch ohne /api-Praefix
    (/profile/avatar/<name> aus Altbestand) nie cache-zuerst -
    private Bilder gehoeren nicht in den SW-Cache, sonst
    steht nach Wechsel/Entfernen das alte Bild da. */
  if(e.request.method!=='GET'||u.origin!==self.location.origin||
     u.pathname==='/api'||u.pathname.startsWith('/api/')||
     /^\/(api\/)?profile\/(avatar|banner)\//.test(u.pathname)||
     u.pathname==='/sw.js'||
     u.pathname.endsWith('.apk')||u.pathname==='/app-version.json')return;
  /* 143/KI10: Bereiche + ?v=-Assets cache-zuerst (alter
     Stand bleibt waehrend Nutzung komplett alt, kein Mix
     nach Deploy). Nur Shell (/ + /index.html) netz-zuerst,
     damit der App-Neustart die neue Version laedt. */
  /*153/12339: statische Bilder (Icons/Logo) cache-zuerst
     im Versions-Cache statt Netz-Revalidierung je Start;
     neue Version = neuer Cache-Name beim App-Neustart,
     /api/-Profilbilder bleiben oben immer Netz+HTTP-Cache.*/
  const area=/^\/(chat|live|games|profile)\//.test(u.pathname)
    ||/[?&]v=\d+/.test(u.search)
    ||/\.(png|svg|webp|jpe?g|gif|avif)$/i.test(u.pathname);
  /*147/KI9: nur eigener Versions-Cache, nie global (s. oben).
    155/KI46 13352: caches.open je Request (Match+Put) war
    doppelte Storage-Arbeit je Asset; ein Promise je
    SW-Lebensdauer, bei Fehler zurueckgesetzt. */
  const own=async(req,opts)=>{
    const c=await ownCache155();
    return c.match(req,opts)};
  if(area){
    e.respondWith(own(e.request).then(hit=>hit||fetch(e.request).then(r=>{
      const cc=r.headers.get('cache-control')||'';
      const ct=r.headers.get('content-type')||'';
      if(r.ok&&r.status===200&&!/no-store|private/i.test(cc)
        &&!(/\.(svg|png|css|js|webmanifest|json)$/.test(u.pathname)
          &&/text\/html/i.test(ct))
        &&!/[?&](token|code|password|secret|auth|session|confirm|reset)=/i.test(u.search)
        &&!r.headers.has('set-cookie')&&!e.request.headers.has('range')){
        const copy=r.clone();
        e.waitUntil(ownCache155().then(c=>c.put(e.request,copy)).catch(()=>{}));
      }
      return r;
    }).catch(async()=>{
      const hit=await own(e.request,{ignoreSearch:true});
      if(hit)return hit;
      /*147/KI9: /chat/ bzw. /profile/ (ohne index.html, z. B.
         PWA-Shortcut/Direktstart) offline auf die precachte
         Bereichs-Shell - vorher ehrlich, aber nutzlos 503,
         obwohl Chat/Profil im Cache lagen. Daten (/api/)
         bleiben Netz, die Shell sagt das selbst ehrlich. */
      if(e.request.mode==='navigate'){
        const m=/^\/(chat|profile|live|games)\/?$/.exec(u.pathname);
        if(m){const shell=await own('/'+m[1]+'/index.html');
          if(shell)return shell}
      }
      return offlineResp(e.request);
    })));
    return;
  }
  const net=fetch(e.request);
  /* 75 (2905): Cache-Put per waitUntil absichern – sonst kann
     der Browser den Worker nach der Antwort stoppen, bevor
     der Eintrag gespeichert ist. Nur eigene, vollstaendige
     Antworten cachen (keine fremden Seiten, keine Teilantworten
     bei Range-Anfragen, nie no-store/private; /api/ geht oben
     schon immer ans Netz, bleibt also frisch). */
  e.waitUntil(net.then(r=>{
    const cc=r.headers.get('cache-control')||'';
    const ct=r.headers.get('content-type')||'';
    if(r.ok&&r.status===200&&u.origin===self.location.origin&&
       !/no-store|private/i.test(cc)&&
       /* 100 (5409): wie Install – kein HTML als Asset cachen. */
       !(/\.(svg|png|css|js|webmanifest|json)$/.test(u.pathname)
         &&/text\/html/i.test(ct))&&
       /*141/KI9 9583: Bestaetigungs-/Reset-Links (?token=...)
          und Antworten mit Set-Cookie nie in den Cache - sonst
          laege der Token als Cache-Schluessel auf dem Geraet. */
       !/[?&](token|code|password|secret|auth|session|confirm|reset)=/i
         .test(u.search)&&!r.headers.has('set-cookie')&&
       !e.request.headers.has('range')){
      const copy=r.clone();
      return ownCache155()
        .then(cache=>cache.put(e.request,copy)).catch(()=>{});
    }
  }).catch(()=>{}));
  e.respondWith(net.then(async r=>{
    /* 75 (2905): Serverfehler bei einer Navigation: gecachte
       Seite zeigen statt Fehler-Seite, wenn es eine gibt. */
    if(!r.ok&&e.request.mode==='navigate'
       &&u.origin===self.location.origin){
      const hit=await own(e.request,{ignoreSearch:true})
        ||((u.pathname==='/'||u.pathname==='/index.html')
          ?await own('/index.html')||await own('/')
          :null);
      if(hit)return hit;
    }
    return r;
  }).catch(async()=>{
    const hit=await own(e.request,{ignoreSearch:true});
    if(hit)return hit;
    // Offline ohne Cache: nur die Shell selbst aus dem Cache, keine
    // Shell in einem Unterbereich verschachteln; sonst ehrlich 503.
    if(e.request.mode==='navigate'&&(u.pathname==='/'||u.pathname==='/index.html')){
      const shell=await own('/index.html')||await own('/');
      if(shell)return shell;
    }
    return offlineResp(e.request);
  }));
});
