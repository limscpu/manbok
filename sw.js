/* 한 번 연 뒤에는 인터넷이 없어도 열린다. 새 파일은 뒤에서 받아 두었다가 다음에 열 때 쓴다. 파일을 고치면 V를 올린다. */
const V='manbok-2',CORE=['./','questions.json','pretendard.woff2','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),mine=u.origin===location.origin;if(q.method!=='GET'||!(mine||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(q,{ignoreSearch:mine}),net=fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r});if(!hit)return net;e.waitUntil(net.catch(()=>{}));return hit}))});
