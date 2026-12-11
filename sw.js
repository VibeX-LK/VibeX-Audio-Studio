const CACHE='vibex-audio-3.2.0';
const ASSETS=['./index.html','./mobile-update.html','./manifest.webmanifest','./manifest.webmanifest?v=3.2','./icon-192.png','./icon-512.png','./favicon.ico','./share-preview.png','./version.json'];
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('vibex-audio-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;let u=new URL(e.request.url);if(!u.href.startsWith(self.registration.scope))return;
const fresh=e.request.mode==='navigate'||/\/(?:index\.html|mobile-update\.html|manifest\.webmanifest|version\.json)$/.test(u.pathname);
if(fresh){e.respondWith((async()=>{let c=await caches.open(CACHE);try{let r=await fetch(e.request,{cache:'no-store'});if(r.ok)await c.put(e.request,r.clone());return r}catch(err){let key=u.pathname.endsWith('mobile-update.html')?'./mobile-update.html':u.pathname.endsWith('manifest.webmanifest')?'./manifest.webmanifest':u.pathname.endsWith('version.json')?'./version.json':'./index.html';return await c.match(e.request)||await c.match(key)||Response.error()}})());return;}
e.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match(e.request)||await fetch(e.request)})());});
