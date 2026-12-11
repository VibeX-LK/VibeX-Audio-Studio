const CACHE_PREFIX='vibex-audio-studio-pwa:'+self.registration.scope+':';
const CACHE=CACHE_PREFIX+'3.4.2';
const ASSETS=['./index.html','./studio-33.html','./studio-34.html','./mobile-update.html','./dj.html','./manifest.webmanifest','./manifest-audio.webmanifest','./icon-192.png','./icon-512.png','./favicon.ico','./share-preview.png','./version.json'];
const absolute=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(p=>new Request(absolute(p),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(CACHE_PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 const rel=u.pathname.slice(new URL(self.registration.scope).pathname.length),key=rel||'index.html';
 const known=ASSETS.includes('./'+key);
 if(req.mode==='navigate'||known){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req,{cache:'no-store'});if(r.ok){if(known)await c.put(absolute('./'+key),r.clone());return r}if(r.status<500)return r;throw Error('Server unavailable')}catch(err){return (known&&await c.match(absolute('./'+key)))||Response.error()}})());return}
 e.respondWith(fetch(req));
});
