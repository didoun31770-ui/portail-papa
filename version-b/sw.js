/* Portail Papa — mise à jour cohérente des pages ; cache uniquement des ressources statiques. */
const CACHE="portail-papa-shell-v3";
const SHELL=["./assets/css/style.css","./assets/js/bottom-nav.js","./assets/js/theme-install.js","./assets/icons/portail-sauge.svg"];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>Promise.allSettled(SHELL.map(url=>cache.add(new Request(url,{cache:"reload"}))))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("portail-papa-shell-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
  const url=new URL(request.url);
  if(!url.pathname.startsWith(new URL("./",self.registration.scope).pathname))return;
  // Les documents HTML doivent toujours être récupérés en ligne : pas de mélange entre versions.
  if(request.mode==="navigate"||request.destination==="document"){
    event.respondWith(fetch(new Request(request,{cache:"no-store"})));
    return;
  }
  if(!["style","script","image"].includes(request.destination))return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok&&response.type==="basic"){
      const copy=response.clone();
      event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)).catch(()=>{}));
    }
    return response;
  }).catch(()=>caches.match(request).then(cached=>cached||Response.error())));
});
