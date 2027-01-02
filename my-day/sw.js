const V='myday-1',FILES=['./','index.html','store.js','onest.woff2','manifest.webmanifest','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('myday-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 // newest version when online, saved copy when offline or slow
 e.respondWith((async()=>{const c=await caches.open(V),saved=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('index.html'):null);
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request.url.split(/[?#]/)[0],r.clone());return r});
  if(!saved)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>saved),new Promise(r=>setTimeout(()=>r(saved),2500))])})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});
