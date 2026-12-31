// newest page when there is internet, the saved one when there is not
const C='lirios-7113184431',F=['./','icon-180.png','icon-512.png','manifest.webmanifest'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lirios-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const kept=()=>caches.match(q.mode==='navigate'?'./':q,{ignoreSearch:true});
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q.mode==='navigate'?'./':q,k)))}return r});
  // a weak signal: after four seconds open the saved page instead of waiting
  const slow=new Promise(r=>setTimeout(async()=>{const k=await kept();if(k)r(k)},4000));
  e.respondWith(Promise.race([net,slow]).catch(async()=>await kept()||Response.error()))});
