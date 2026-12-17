const version='azhou-shell-03';
const urls=['./','./index.html','./icon.png','./app.webmanifest'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(urls))));
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET'&&urls.includes(event.request.url))event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request))||fetch(event.request)));
});
