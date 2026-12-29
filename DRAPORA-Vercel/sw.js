const CACHE='drapora-326170092af0';
const FILES=["./","app.css","app.js","app.webmanifest","bold.woff2","dm.woff2","drapora-compact.svg","drapora.svg","favicon.png","icon-180.png","icon-192.png","icon-512.png","index.html","licenses.txt","mark.svg","maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.all(FILES.map(async file=>{
    const target=new URL(file,self.location.href);
    const res=await fetch(target,{cache:'reload',credentials:'same-origin'});
    if(!res.ok || res.redirected && new URL(res.url).origin!==self.location.origin)throw Error(file);
    await cache.put(target,res);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(c=>/^(drapora|boskaos)-[a-f0-9]{12}$/.test(c)&&c!==CACHE).map(c=>caches.delete(c)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  let req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  if(!FILES.includes('.'+url.pathname)&&!FILES.includes(url.pathname.slice(1)))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    return (await cache.match(req,{ignoreSearch:true})) || fetch(req);
  })());
});
