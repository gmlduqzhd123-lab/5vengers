// Cached artwork is content-addressed. Each app on this host owns its own caches.
const PREFIX='ovengers-v'
const CACHE=PREFIX+'2-397c1dfc9e'
const IMAGES='ovengers-art-v2'
const CORE=["./","./manifest.webmanifest","./ys-install.js","./ys-qr.js","./ys-kit.css","./qr.svg","./icons/icon-192.png","./assets/arcade-KgEhATcX.js","./assets/awards-kkka6Gzm.js","./assets/black-han-sans-korean-400-normal-BRSjNtUw.woff2","./assets/black-han-sans-latin-400-normal-D0-AjncF.woff2","./assets/exporter-cUCAeHlQ.js","./assets/index-CgREVNsX.css","./assets/index-DEnrGrY9.js"]
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  await cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'})))
  await self.skipWaiting()
 })())
})
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const artwork=await caches.open(IMAGES)
  for(const key of await caches.keys()){
   if(key!==CACHE&&key.startsWith(PREFIX)){
    const old=await caches.open(key)
    if(key===PREFIX+'1'){
      for(const req of await old.keys()){
        if(req.url.startsWith(self.registration.scope+'art/')){
          const response=await old.match(req)
          if(response)await artwork.put(req,response).catch(()=>{})
        }
      }
    }
    await caches.delete(key)
   }
  }
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const art=req.url.startsWith(self.registration.scope+'art/')
 const cached=caches.open(art?IMAGES:CACHE)
 const result=(async()=>{
  const cache=await cached
  const local=await cache.match(req)
  if(art&&local)return {response:local}
  try{
    const response=await fetch(req)
    if(response.ok)return {response,write:cache.put(req,response.clone()).catch(()=>{})}
    if(local)return {response:local}
    return {response}
  }catch{
    return {response:local||(req.mode==='navigate'&&await cache.match('./'))||Response.error()}
  }
 })()
 e.respondWith(result.then(o=>o.response))
 e.waitUntil(result.then(o=>o.write))
})
