const CACHE_NAME = "cosmova-shell-v24";
const CORE_ASSETS = ["./","./index.html","./logo.svg","./manifest.webmanifest","./assets/cosmova-nativity-cover.svg","./assets/cosmova-nativity-card.svg","./assets/cosmova-nativity-cover.webp","./assets/cosmova-studio-elements.svg","./assets/cosmova-christmas-scene.svg","./assets/cosmova-newyear-2027.svg","./assets/cosmova-2027-card.svg","./assets/cosmova-kids-card.svg","./assets/cosmova-birthday-card.svg","./assets/cosmova-africa-card.svg","./assets/cosmova-nature-card.svg","./assets/cosmova-image-1.png","./assets/cosmova-image-2.png","./assets/cosmova-image-3.png","./assets/cosmova-image-4.png","./assets/cosmova-image-5.png","./assets/cosmova-image-6.png"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE_ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const request=event.request;if(request.method!=="GET")return;
 const url=new URL(request.url);if(url.origin!==self.location.origin)return;
 if(request.mode==="navigate"){
  event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put("./index.html",copy))}return response}).catch(()=>caches.match("./index.html")));return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy))}return response})));
});
