/* 저장해 둔 화면을 바로 보여주고, 뒤에서 최신 파일로 갱신. 고칠 때마다 버전 숫자를 올림 */
const C='rlab-v5',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rlab-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  const key=req.mode==='navigate'&&!new URL(req.url).pathname.includes('/v1/')?'index.html':req;
  const net=fetch(req).then(r=>{if(r.ok){const c2=r.clone();caches.open(C).then(c=>c.put(key,c2))}return r});
  e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:true})).then(m=>m||net));
  e.waitUntil(net.catch(()=>{}));
});
