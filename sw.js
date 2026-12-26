/* Fresh version when online, saved copy when not. */
const C='my-money-v1',CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('my-money')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:r.mode==='navigate'})||(r.mode==='navigate'?await c.match('index.html'):null);
    if(font&&old)return old;
    const net=fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x});
    if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(y=>setTimeout(()=>y(old),4000))])})())});
