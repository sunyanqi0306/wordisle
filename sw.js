/* 離線快取（版本 346a4eb0dc） */
const CACHE='wordisle-346a4eb0dc',SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","data.js?v=346a4eb0dc","phrases.js?v=346a4eb0dc","toefl26.js?v=346a4eb0dc","killer.js?v=346a4eb0dc","pics.js?v=346a4eb0dc","svgs.js?v=346a4eb0dc","app.js?v=346a4eb0dc"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wordisle-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match('index.html'))));return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('wordisle-fonts').then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>m);return m||f})));
});
