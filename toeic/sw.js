/* 한 번 연 뒤에는 인터넷이 없어도 열린다. 소리는 한 번 들은 구간만 저장된다. 저장 공간이 지워졌으면 다시 받을 때 채운다.
무엇이든 고치면 V를 올린다. 소리를 고치면 AUDIO와 index.html의 AV도 올린다. 같은 주소를 쓰는 한능검 페이지의 저장 공간은 건드리지 않는다. */
const V='toeic-1',AUDIO='toeic-audio-1',CORE=['./','words.json','ears.json','audio.json','pretendard.woff2','overpass.woff2','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('toeic-')&&x!==V&&x!==AUDIO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
const audio=u.pathname.includes('/audio/');
e.respondWith((async()=>{const c=await caches.open(audio?AUDIO:V),hit=q.mode==='navigate'?await c.match('./'):await c.match(q,{ignoreSearch:!audio});if(hit)return hit;
const r=await fetch(q);if(r.status===200&&u.pathname.startsWith(new URL(self.registration.scope).pathname))e.waitUntil(c.put(q.mode==='navigate'?'./':q,r.clone()).catch(()=>{}));return r})())});
