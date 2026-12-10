const C='swd-v13',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','logo.png','bg.jpg','bg-navy.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
if(q.method!='GET'||u.hostname.endsWith('googleapis.com'))return; // Firebase data and sign-in calls are handled by the Firebase SDK
const ok=u.origin==location.origin||u.hostname=='www.gstatic.com'||u.hostname=='cdnjs.cloudflare.com';if(!ok)return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(hit=>{const net=fetch(q).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>hit||(q.mode=='navigate'?caches.match('index.html'):undefined));return hit||net}))});
