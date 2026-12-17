const version='azhou-shell-04';
const root=self.registration.scope;
const urls=['./','./index.html','./icon.png','./app.webmanifest'].map(p=>new URL(p,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await caches.delete('azhou-shell-03');
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);u.search='';
 if(!urls.includes(u.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  if(req.mode==='navigate'){
   try{
    const res=await fetch(req);
    if(res.ok)return res
   }catch{}
  }
  return (await cache.match(u.href))||fetch(req)
 })())
});
