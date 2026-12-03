const CACHE='guesthub-v1';
const CORE=['./','index.html','manifest.webmanifest','modules/welcome.html','modules/namedesk.html','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const LIBS=['https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);
  await Promise.all(LIBS.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const cdn=/(^|\.)(jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)$/.test(u.hostname);
  if(u.origin!==location.origin&&!cdn)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    if(hit){ if(u.origin===location.origin) fetch(r).then(n=>{if(n&&n.ok)c.put(r,n)}).catch(()=>{}); return hit; }
    try{const n=await fetch(r);if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}
    catch(err){if(r.mode==='navigate')return (await c.match('index.html'))||Response.error();return Response.error()}
  })());
});
