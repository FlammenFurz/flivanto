// Snapshot 146: Version 2027.01.02-142,
// Logo/Icon/Fehlerdatei ?v=142. Shell netz-zuerst nur
// beim Start/Neustart, Bereiche+Version-Assets cache-
// zuerst: kein Versions-Mix/Banner/Pause waehrend Nutzung.
// Web-Update nur bei App-Neustart automatisch ohne
// Bestaetigung: kein skipWaiting/claim, kein Broadcast/
// Banner/Pause/Reload waehrend Nutzung (nur get-version-
// Antwort an den Fragenden). APK selten/unveraendert
// 5.7/50, kein Zwang (app-version.json). /api/ nie Cache.
const VERSION='2027.01.02-142';
const CACHE='flivanto-'+VERSION;
const CORE=['/','/index.html','/manifest.webmanifest?v=142','/fehler.js?v=142','/ui146.js?v=142','/ui146.css?v=142','/recht.html','/logo.svg?v=142','/icon.svg?v=142','/icon-maskable.svg?v=142','/icon-192.png?v=142','/icon-512.png?v=142','/icon-maskable-512.png?v=142','/icon-180.png?v=142','/chat/index.html','/chat/chat.css?v=142','/chat/chat.js?v=142','/profile/index.html','/profile/profile.css?v=142','/profile/profile.js?v=142','/profile/assistant.js?v=142']; /*146 Offline: Shell+ui146/Recht+Chat/Dating+Profil precached, /api nie*/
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
          if(u==='/'||u==='/index.html')shell=true}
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
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  /* 113 (6707): API, Versionsdateien und der Worker selbst gehen
     IMMER ans Netz und werden nie gecacht – sonst zeigte die App
     alte Live-Zaehler bzw. saehe ein Update nie. */
  if(e.request.method!=='GET'||u.origin!==self.location.origin||
     u.pathname==='/api'||u.pathname.startsWith('/api/')||
     u.pathname==='/sw.js'||
     u.pathname.endsWith('.apk')||u.pathname==='/app-version.json')return;
  /* 143/KI10: Bereiche + ?v=-Assets cache-zuerst (alter
     Stand bleibt waehrend Nutzung komplett alt, kein Mix
     nach Deploy). Nur Shell (/ + /index.html) netz-zuerst,
     damit der App-Neustart die neue Version laedt. */
  const area=/^\/(chat|live|games|profile)\//.test(u.pathname)
    ||/[?&]v=\d+/.test(u.search);
  if(area){
    e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
      const cc=r.headers.get('cache-control')||'';
      const ct=r.headers.get('content-type')||'';
      if(r.ok&&r.status===200&&!/no-store|private/i.test(cc)
        &&!(/\.(svg|png|css|js|webmanifest|json)$/.test(u.pathname)
          &&/text\/html/i.test(ct))
        &&!/[?&](token|code|password|secret|auth|session|confirm|reset)=/i.test(u.search)
        &&!r.headers.has('set-cookie')&&!e.request.headers.has('range')){
        const copy=r.clone();
        e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{}));
      }
      return r;
    }).catch(async()=>{
      const hit=await caches.match(e.request,{ignoreSearch:true});
      if(hit)return hit;
      return new Response('Offline – diese Seite ist noch nicht gespeichert.',
        {status:503,headers:{'content-type':'text/plain; charset=utf-8'}});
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
      return caches.open(CACHE)
        .then(cache=>cache.put(e.request,copy)).catch(()=>{});
    }
  }).catch(()=>{}));
  e.respondWith(net.then(async r=>{
    /* 75 (2905): Serverfehler bei einer Navigation: gecachte
       Seite zeigen statt Fehler-Seite, wenn es eine gibt. */
    if(!r.ok&&e.request.mode==='navigate'
       &&u.origin===self.location.origin){
      const hit=await caches.match(e.request,{ignoreSearch:true})
        ||((u.pathname==='/'||u.pathname==='/index.html')
          ?await caches.match('/index.html')||await caches.match('/')
          :null);
      if(hit)return hit;
    }
    return r;
  }).catch(async()=>{
    const hit=await caches.match(e.request,{ignoreSearch:true});
    if(hit)return hit;
    // Offline ohne Cache: nur die Shell selbst aus dem Cache, keine
    // Shell in einem Unterbereich verschachteln; sonst ehrlich 503.
    if(e.request.mode==='navigate'&&(u.pathname==='/'||u.pathname==='/index.html')){
      const shell=await caches.match('/index.html')||await caches.match('/');
      if(shell)return shell;
    }
    return new Response('Offline – diese Seite ist noch nicht gespeichert.',
      {status:503,headers:{'content-type':'text/plain; charset=utf-8'}});
  }));
});
