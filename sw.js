// Flivanto Selbst-Aktualisierung: Version bei jedem Release erhöhen.
const VERSION='2027.01.01-92';
const CACHE='flivanto-'+VERSION;
const CORE=['/','/index.html','/manifest.webmanifest','/logo.svg?v=92','/icon.svg?v=92','/icon-maskable.svg?v=92'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(async c=>{
    /* Snapshot 75 (2906): Nur aktivieren, wenn die Shell wirklich
       im neuen Cache liegt. Sonst wuerde Activate den alten
       Cache loeschen und Offline stuende ohne App da – die alte
       Version bleibt dann ehrlich aktiv, bis es klappt. */
    let shell=false;
    await Promise.all(CORE.map(u=>
      fetch(u,{cache:'reload'}).then(async r=>{
        if(r.ok){await c.put(u,r);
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
  })());
});
/* Snapshot 81 (3507): Wartete die Installation ohne Shell (kein
   skipWaiting oben), stoesst die Shell die Aktivierung beim
   Start/Update-Check an – sonst bliebe die neue Version fuer
   immer wartend. Activate behaelt alte Caches ohne neue Shell,
   Offline bleibt dann ehrlich die alte Version. */
self.addEventListener('message',e=>{
  if(e.data==='flivanto:skip-waiting')self.skipWaiting();
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin||
     u.pathname.startsWith('/api/')||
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
    if(r.ok&&r.status===200&&u.origin===self.location.origin&&
       !/no-store|private/i.test(cc)&&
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
