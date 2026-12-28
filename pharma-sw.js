const V='pharma-v1',SDK='https://www.gstatic.com/firebasejs/12.19.0/';
const FICHIERS=['./','index.html','pharma.webmanifest','pharma-192.png','pharma-512.png',SDK+'firebase-app.js',SDK+'firebase-auth.js',SDK+'firebase-firestore.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
// ne touche qu'à ses propres caches : l'autre application partage la même adresse
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pharma-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||u.startsWith(SDK)))return;
const cache=caches.open(V),reseau=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await cache).put(e.request,r.clone());return r});
e.waitUntil(reseau.catch(()=>{}));
e.respondWith(cache.then(c=>c.match(e.request,{ignoreSearch:true})).then(h=>h||reseau))});
