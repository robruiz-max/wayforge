/* Wayforge Field App service worker: keeps the app and saved map tiles available offline. */
const SHELL='wf-shell-v2',TILES='wf-tiles',FONTS='wf-fonts';
const FILES=['./','index.html','leaflet.js','leaflet.css','au.json','logo.webp','manifest.webmanifest','icon-192.png','icon-512.png'];
const TILE_HOSTS=['services.ga.gov.au','maps.six.nsw.gov.au','tile.openstreetmap.org','tile.opentopomap.org'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wf-shell')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(TILE_HOSTS.includes(u.hostname)){
    e.respondWith(caches.open(TILES).then(async c=>{
      const hit=await c.match(req.url,{ignoreVary:true});if(hit)return hit;
      try{const r=await fetch(req.url,{mode:'cors'});if(r.ok)c.put(req.url,r.clone());return r}
      catch(err){return new Response('',{status:504,statusText:'Offline'})}
    }));return}
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(req);if(hit)return hit;try{const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req,r.clone());return r}catch(err){return new Response('',{status:504})}}));return}
  if(u.origin===location.origin){
    e.respondWith(caches.open(SHELL).then(async c=>{
      const hit=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('index.html'):null);
      const net=fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r}).catch(()=>null);
      return hit||await net||new Response('Offline',{status:503})
    }))}
});
