const C='auftraege-3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||u.startsWith('https://www.gstatic.com/firebasejs/')))return;e.respondWith(fetch(e.request).then(a=>{const k=a.clone();caches.open(C).then(c=>c.put(e.request,k));return a}).catch(()=>caches.match(e.request)))});
