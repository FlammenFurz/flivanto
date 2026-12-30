// Runde 27: /api/ und /examples/ nie cachen (Beispiel-Videos nur hinter
// Login, nach Logout nicht offline abspielbar), nur GET + 200 cachen
// (keine 206-Range-Antworten). Cache-Version erhoeht, damit alte
// Beispiel-Kopien beim Aktivieren geloescht werden.
const CACHE='flivanto-v5';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/index.html','/manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.pathname.startsWith('/api/')||url.pathname.startsWith('/examples/'))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.status===200){const x=r.clone();caches.open(CACHE).then(c=>c.put(e.request,x))}
    return r;
  }).catch(()=>caches.match(e.request)));
});
