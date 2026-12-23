const C='appliscan-v1',F=['./','index.html','base.js','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* réseau d'abord (base à jour), copie locale si pas de réseau ou réseau lent */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{
 const c=await caches.open(C),h=await c.match(e.request,{ignoreSearch:true});
 const n=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
 if(!h)return n;
 return Promise.race([n.then(r=>r.ok?r:h).catch(()=>h),new Promise(ok=>setTimeout(()=>ok(h),2500))]);
})())});
