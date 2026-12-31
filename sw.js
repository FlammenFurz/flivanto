// Flivanto Selbst-Aktualisierung: Version bei jedem Release erhöhen.
const VERSION='2026.12.31-32';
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
    if(r.ok&&r.status===200){const c=r.clone();
      caches.open(CACHE).then(cache=>cache.put(e.request,c)).catch(()=>{});}
    return r;
  }).catch(()=>caches.match(e.request)));
});
