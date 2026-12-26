/* 한 번 연 뒤에는 인터넷이 없어도 열리게 함. 노래나 그림을 고치면 숫자를 올리세요 */
const CACHE='monster-baccarat-ecc75a46';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','logo.jpg','music/lobby.mp3','img/vq1.webp','img/bga.webp','img/bgb.webp','img/bge.webp','img/bgf.webp','img/bgh.webp','img/bgj.webp','img/bgk.webp','img/bgs.webp','img/bgz.webp','img/bla.webp','img/blb.webp','img/blh.webp','img/blj.webp','img/blp.webp','img/blva.webp','img/blvb.webp','img/blvp.webp','img/blz.webp','img/bob.webp','img/boc.webp','img/boh.webp','img/boj.webp','img/bor.webp','img/box.webp','img/boz.webp','img/brb.webp','img/brc.webp','img/brh.webp','img/brj.webp','img/brt.webp','img/brx.webp','img/brz.webp','img/bsa.webp','img/bsb.webp','img/bsh.webp','img/bsq.webp','img/bsv.webp','img/bsw.webp','img/bsx.webp','img/bsz.webp','img/hab.webp','img/haf.webp','img/hah.webp','img/hcb.webp','img/hcf.webp','img/hch.webp','img/hcw.webp','img/hgb.webp','img/hgf.webp','img/hgh.webp','img/hgw.webp','img/hlb.webp','img/hlh.webp','img/hlw.webp','img/hmb.webp','img/hmf.webp','img/hmh.webp','img/hmp.webp','img/hmw.webp','img/hwb.webp','img/hwh.webp','img/hww.webp','img/i_ach.webp','img/i_dex.webp','img/i_easy.webp','img/i_shop.webp','img/lan.webp','img/lba.webp','img/lfi.webp','img/lsky.webp','img/lt1.webp','img/lt2.webp','img/vq2.webp','img/vq3.webp','img/vq4.webp','img/vq5.webp','img/vqs.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monster-baccarat-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  /* 게임 화면은 새 버전을 먼저 찾고, 안 되면 저장해 둔 것을 씀 */
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put('./',c)))}return r}).catch(()=>caches.match('./')));return;
  }
  if(new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.status===200){const c=n.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return n})));
});
