/* 한 번 연 뒤에는 인터넷이 없어도 열린다. 새 파일은 뒤에서 받아 두었다가 다음에 열 때 쓴다. 파일을 고치면 V를 올린다. 한능검 페이지의 파일만 다룬다. 같은 주소 아래 다른 폴더의 페이지(toeic/, workout/ 등)와 그 저장 공간은 건드리지 않는다. */
const V='manbok-7',CORE=['./','questions.json','pretendard.woff2','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('manbok-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),home=new URL(self.registration.scope).pathname,mine=u.origin===location.origin&&u.pathname.startsWith(home)&&!u.pathname.slice(home.length).includes('/');if(q.method!=='GET'||!(mine||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(q,{ignoreSearch:mine}),net=fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r});if(!hit)return net;e.waitUntil(net.catch(()=>{}));return hit}))});
