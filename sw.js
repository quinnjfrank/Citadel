/* network-first: always fetch the newest page when online, fall back to the saved copy offline */
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{ const cp=res.clone(); caches.open('citadel').then(c=>c.put(r,cp)); return res; }).catch(()=>caches.match(r)));
});
