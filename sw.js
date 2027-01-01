const C="grimoire-v3";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","grimoire-192.png","grimoire-512.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.open(C).then(async c=>{try{const r=await fetch(e.request,{cache:"no-cache"});if(r.ok||r.type==="opaque")c.put(e.request,r.clone());return r}catch(x){const h=await c.match(e.request);if(h)return h;throw x}}))});