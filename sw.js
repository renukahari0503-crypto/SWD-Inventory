const C='swd-v16',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','logo.png','bg.jpg','bg-navy.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const keep=(q,r)=>{if(r&&(r.ok||r.type=='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
if(q.method!='GET'||u.hostname.endsWith('googleapis.com'))return; // Firebase data and sign-in calls are handled by the Firebase SDK
const same=u.origin==location.origin,cdn=u.hostname=='www.gstatic.com'||u.hostname=='cdnjs.cloudflare.com';if(!same&&!cdn)return;
if(same){ // our own files: newest version first, saved copy when offline or slow
e.respondWith(Promise.race([fetch(q),new Promise((_,no)=>setTimeout(no,5000))]).then(r=>keep(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||(q.mode=='navigate'?caches.match('index.html'):Response.error()))))}
else{ // libraries from CDNs: saved copy first
e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(q,r))))}});
