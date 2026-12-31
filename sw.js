// Flivanto Selbst-Aktualisierung: Version bei jedem Release erhöhen.
const VERSION='2026.12.31-65';
const CACHE='flivanto-'+VERSION;
const CORE=['/','/index.html','/manifest.webmanifest'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>
    fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})
  ))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))
  )).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.pathname.startsWith('/api/')||
     u.pathname.endsWith('.apk')||u.pathname==='/app-version.json')return;
  e.respondWith(fetch(e.request).then(r=>{
    // Nur eigene, vollstaendige Antworten cachen (keine fremden Seiten,
    // keine Teilantworten bei Range-Anfragen). Snapshot 53: Antworten
    // mit no-store/private nie cachen; /api/ (inkl. Profilbild unter
    // /api/media/) geht oben schon immer ans Netz, bleibt also frisch.
    const cc=r.headers.get('cache-control')||'';
    if(r.ok&&r.status===200&&u.origin===self.location.origin&&
       !/no-store|private/i.test(cc)&&
       !e.request.headers.has('range')){const c=r.clone();
      caches.open(CACHE).then(cache=>cache.put(e.request,c)).catch(()=>{});}
    return r;
  }).catch(async()=>{
    const hit=await caches.match(e.request);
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
