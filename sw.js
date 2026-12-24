const C='jeux-3';
const FILES=['./','manifest.json','icon-192.png','icon-512.png','qrcode.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jeux-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const old=()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'});
  const net=fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}
    return r;
  });
  const slow=new Promise(ok=>setTimeout(ok,2500)).then(old).then(r=>r||net);
  e.respondWith(Promise.race([net,slow]).catch(()=>old().then(r=>r||Response.error())));
});
