// Flivanto Selbst-Aktualisierung: Version bei jedem Release erhöhen.
// /api/ und /examples/ nie cachen (Beispiel-Videos nur hinter Login,
// nach Logout nicht offline abspielbar), nur GET + 200 cachen
// (keine 206-Range-Antworten).
const VERSION='2026.12.31-4';
const CACHE='flivanto-'+VERSION;
const CORE=['/','/index.html','/manifest.webmanifest'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>
    fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})
  ))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>clients.claim())
    .then(()=>clients.matchAll({type:'window'}))
    .then(list=>list.forEach(c=>c.postMessage({type:'FLIVANTO_UPDATED',version:VERSION})))
));
self.addEventListener('message',e=>{
  if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();
  if(e.data&&e.data.type==='GET_VERSION'&&e.ports&&e.ports[0])e.ports[0].postMessage({type:'FLIVANTO_VERSION',version:VERSION});
});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.pathname.startsWith('/api/')||url.pathname.startsWith('/examples/'))return;
  // App-Shell immer frisch prüfen, Cache nur als Offline-Ersatz
  e.respondWith(fetch(e.request).then(r=>{
    if(r.status===200){const x=r.clone();caches.open(CACHE).then(c=>c.put(e.request,x))}
    return r;
  }).catch(()=>caches.match(e.request).then(m=>m||caches.match('/index.html'))));
});
