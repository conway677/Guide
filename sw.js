const C='casino-guide-v3';
const FILES=['./','index.html','app.json','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.searchParams.has('fresh')){const k=u.pathname.split('/').pop();
  e.respondWith(fetch(new Request(u.origin+u.pathname,{cache:'no-store'})).then(async res=>{if(res.ok){const c=await caches.open(C);await c.put(k,res.clone())}return res}));return}
 const key=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(key,{ignoreSearch:true});
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(key,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||new Response('Offline and not saved yet',{status:503})}))});
