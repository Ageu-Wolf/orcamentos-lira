// Busca sempre a versão nova; sem internet, abre a última guardada.
const C='lira-v1',BASE=['./','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!='GET')return;
  const fonte=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!fonte&&u.origin!=location.origin)return;
  const guarda=x=>{if(x.ok||x.type=='opaque'){const k=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return x};
  if(fonte)e.respondWith(caches.match(r).then(m=>m||fetch(r).then(guarda)));
  else e.respondWith(fetch(r,r.mode=='navigate'?{cache:'no-cache'}:undefined).then(guarda).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode=='navigate'?caches.match('./'):Response.error())));
});
