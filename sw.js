
const tag="eternity-1797190446224",shell=["app.webmanifest","icon192.png","icon512.png","index.html","x.svg","art/0.webp","art/1.webp","art/2.webp","art/3.webp","art/4.webp","art/5.webp","art/6.webp","art/7.webp","art/8.webp","assets/archivo-latin-ext-wght-normal-C4zznr8T.woff2","assets/archivo-latin-wght-normal-E0tuGl4L.woff2","assets/archivo-vietnamese-wght-normal-XAtsl5Q_.woff2","assets/barlow-condensed-latin-800-italic-B5BpsPSY.woff","assets/barlow-condensed-latin-800-italic-Cnej2eWp.woff2","assets/cherry-blossom-DqiPLpEX.webp","assets/darling-DZKcBanU.svg","assets/eternity-CsJGxBxY.svg","assets/index-DosKwQ0w.js","assets/index-Du6VcuvM.css","assets/ListeningRoom-9XZmk2B4.js","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","assets/mistilteinn-6V-o8Elb.svg","assets/mount-iwate-DV4maipC.webp","assets/Pages-DiDSGerC.js","assets/promise-MbVdx-cF.svg","assets/sculpture-CDod3Ukf.js","assets/space-grotesk-latin-700-normal-CwsQ-cCU.woff","assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2","assets/strelizia-CXfJUJXg.svg","assets/style-CxeuC44q.js","assets/style-DqTnYXy7.css","assets/three.module-RJ0udve0.js"]
self.addEventListener("install",e=>e.waitUntil(caches.open(tag).then(c=>c.addAll(shell))))
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eternity-')&&k!==tag).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url),base=self.registration.scope
 if(e.request.method!=='GET'||!u.href.startsWith(base)||u.search||e.request.headers.has('authorization'))return
 const item=u.href.slice(base.length)||'index.html'
 if(shell.includes(item))e.respondWith(caches.open(tag).then(c=>c.match(item)).then(r=>r||fetch(e.request)))
})
