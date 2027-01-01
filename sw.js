// Flivanto Selbst-Aktualisierung: Version bei jedem Release erhöhen.
// Snapshot 126 (KI6 8051-8060): Version 2027.01.01-125,
// neues Logo/Icon (?v=125), Auto-Live Update-Check,
// sanfter Neustart nie Eingabe/Live/Spiel/Anruf/Aufnahme/
// offline (Shell), YouTube/Filter/Feed/Create/Beitraege/
// Videochat/Social bleiben geloescht: keine CORE-/Cache-
// Eintraege dafuer, alte Caches loescht Activate.
// Snapshot 125 (KI10 7991-8000): Version 2027.01.01-121,
// neues Logo/Icon (?v=121), Auto-Live Update-Check,
// create/feed bleiben geloescht: keine CORE-/Cache-
// Eintraege dafuer, alte Caches loescht Activate.
// Snapshot 124 (KI10 7891-7900): Version 2027.01.01-120,
// neues Logo/Icon (?v=120), Auto-Live Update-Check,
// create/feed komplett geloescht: keine CORE-/Cache-
// Eintraege dafuer, alte Caches loescht Activate.
// /api/ nie gecacht, kein Reload-Loop (SW laedt nie selbst
// neu, nur skipWaiting/activate-Message an Shell).
// Snapshot 123 (KI6 7751-7760): Version 2027.01.01-119,
// Logo/Icon (?v=120), Auto-Live quasi live, sanfter Neustart
// nie Eingabe/Live/Spiel/Anruf/Aufnahme (API/Version/Worker
// immer frisch, Offline nur echte Shell/Assets, kein Fake).
// Snapshot 122 (KI10 7691-7700): Version 2027.01.01-118,
// neues Logo/Icon (?v=118, F/Chat/Herz/Live-Puls/Mikro/Wuerfel),
// Auto-Live quasi live, sanfter Neustart nie Eingabe/Live/
// Spiel/Anruf/Aufnahme (API/Version/Worker immer frisch).
const VERSION='2027.01.01-125';
const CACHE='flivanto-'+VERSION;
const CORE=['/','/index.html','/manifest.webmanifest','/logo.svg?v=125','/icon.svg?v=125','/icon-maskable.svg?v=125','/icon-192.png?v=125','/icon-512.png?v=125','/icon-maskable-512.png?v=125','/icon-180.png?v=125'];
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
        if(r.ok&&!(/\.(svg|png|webmanifest)(\?|$)/.test(u)
          &&/text\/html/i.test(ct))){await c.put(u,r);
          if(u==='/'||u==='/index.html')shell=true}
      }).catch(()=>{})));
    if(shell)await self.skipWaiting();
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
    await self.clients.claim();
    /* 113 (6701): Alle offenen Tabs ehrlich informieren, dass eine
       neue Version aktiv ist – die Shell zeigt dann Hinweis bzw.
       laedt im sicheren Moment neu, statt still alt zu bleiben. */
    const cs=await self.clients.matchAll(
      {type:'window',includeUncontrolled:true});
    cs.forEach(c=>{try{c.postMessage(
      {type:'flivanto:sw-activated',version:VERSION})}catch(e){}});
  })());
});
/* Snapshot 81 (3507): Wartete die Installation ohne Shell (kein
   skipWaiting oben), stoesst die Shell die Aktivierung beim
   Start/Update-Check an – sonst bliebe die neue Version fuer
   immer wartend. Activate behaelt alte Caches ohne neue Shell,
   Offline bleibt dann ehrlich die alte Version. */
self.addEventListener('message',e=>{
  if(e.data==='flivanto:skip-waiting')self.skipWaiting();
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
       !(/\.(svg|png|css|js|webmanifest)$/.test(u.pathname)
         &&/text\/html/i.test(ct))&&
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
