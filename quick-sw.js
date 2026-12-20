const C='ql-v1';
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['quick.html']))));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});