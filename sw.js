// network first, cached copy when there is no signal
const C='lk-v27';
// berkas model besar dan tidak berubah: simpan terpisah, ambil dari simpanan dulu
const MODEL='lk-model-mp150';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./tour.js','./coach.js','./mascot.js','./home.js','./ui.js','./jaga.js','./angkat.js','./rep.js','./latih.js','./diet.js','./gaya.js'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(new URL(r.url).pathname.includes('/vendor/')){e.respondWith(caches.open(MODEL).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&!(res.headers.get('content-type')||'').includes('text/html'))c.put(r,res.clone());return res}))));return}
 e.respondWith(Promise.race([fetch(r),new Promise((_,no)=>setTimeout(no,4000))]).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});
