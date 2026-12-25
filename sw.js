/* Zikr-i Furkan service worker: uygulama kabuğu, ziyaret edilen içerik ve indirilen sesler çevrimdışı açılır. */
const V='zf-v17',SHELL=['./','index.html','icerik.js','tefsir.js','tarih2.js','icerik2.js','esma2.js','ek.js','ozel.js','ek.css','mobil.css','mobil.js','manifest.json','icon.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^zf-v\d+$/.test(k)&&k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!='GET')return;
  const u=new URL(r.url);
  if(u.hostname=='everyayah.com'){e.respondWith(audio(r));return}
  if(u.hostname=='api.alquran.cloud'||u.hostname=='api.aladhan.com'){e.respondWith(netFirst(r,'zf-data'));return}
  if(u.hostname.endsWith('googleapis.com')||u.hostname.endsWith('gstatic.com')){e.respondWith(swr(r,'zf-font'));return}
  if(u.origin==location.origin)e.respondWith(netFirst(r,V));
});
async function netFirst(r,name){
  const c=await caches.open(name);
  try{const n=await fetch(r);if(n&&n.ok)c.put(r,n.clone());return n}
  catch(err){
    const m=await c.match(r);if(m)return m;
    if(r.mode=='navigate'){const i=await caches.match('index.html');if(i)return i}
    throw err;
  }
}
async function swr(r,name){
  const c=await caches.open(name),m=await c.match(r);
  const n=fetch(r).then(x=>{if(x&&(x.ok||x.type=='opaque'))c.put(r,x.clone());return x}).catch(()=>m);
  return m||n;
}
async function audio(r){
  const c=await caches.open('zf-audio'),m=await c.match(r.url);
  if(!m)return fetch(r);
  const rg=r.headers.get('range');if(!rg)return m;
  const b=await m.arrayBuffer(),x=/bytes=(\d*)-(\d*)/.exec(rg);
  const s=+x[1]||0;let en=x[2]?+x[2]:b.byteLength-1;en=Math.min(en,b.byteLength-1);
  return new Response(b.slice(s,en+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${s}-${en}/${b.byteLength}`,'Content-Length':String(en-s+1)}});
}
