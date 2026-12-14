/* TPW report, TEST AREA (14 Dec 2026): always try to load the newest copy of the form.
   Opening or refreshing the page skips the phone's saved copy and asks GitHub for the latest one.
   If there's no network after 4 seconds, the last copy that loaded is used instead. */
const CACHE='tpw-test-page';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.mode!=='navigate')return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const net=fetch(req.url,{cache:'no-store'}).then(r=>{if(r.ok)cache.put('page',r.clone());return r});
    const timeout=new Promise(res=>setTimeout(res,4000));
    try{const r=await Promise.race([net,timeout]);if(r)return r}catch(err){}
    const saved=await cache.match('page');
    return saved||net;
  })());
});
