
const tag="eternity-1797264594699",shell=["app.webmanifest","atlas.html","demo.html","icon192.png","icon512.png","index.html","x.svg","art/0.webp","art/1.webp","art/2.webp","art/3.webp","art/4.webp","art/5.webp","art/6.webp","art/7.webp","art/8.webp","assets/archivo-latin-ext-wght-normal-C4zznr8T.woff2","assets/archivo-latin-wght-normal-E0tuGl4L.woff2","assets/archivo-vietnamese-wght-normal-XAtsl5Q_.woff2","assets/Atlas-BtQ-zKLc.css","assets/Atlas-UbDtBWFQ.js","assets/barlow-condensed-latin-800-italic-B5BpsPSY.woff","assets/barlow-condensed-latin-800-italic-Cnej2eWp.woff2","assets/cherry-blossom-DqiPLpEX.webp","assets/darling-DZKcBanU.svg","assets/demo-CFKoqzdT.js","assets/demo-Cm6xPNUc.css","assets/eternity-CsJGxBxY.svg","assets/ListeningRoom-C4GEYk_F.js","assets/LivingWorlds-BZSfdPJe.css","assets/LivingWorlds-DCCRBbfI.js","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","assets/mistilteinn-6V-o8Elb.svg","assets/mount-iwate-DV4maipC.webp","assets/Pages-Dy5FGF0a.js","assets/promise-MbVdx-cF.svg","assets/sculpture-Dzc0EGq9.js","assets/space-grotesk-latin-700-normal-CwsQ-cCU.woff","assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2","assets/strelizia-CXfJUJXg.svg","assets/three.module-foQ9K_p1.js"]
self.addEventListener("install",e=>e.waitUntil(caches.open(tag).then(c=>c.addAll(shell.map(x=>new Request(x,{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith('eternity-')&&k!==tag)
 const legacy=(await Promise.all(old.map(async k=>!(await (await caches.open(k)).match("demo.html"))))).some(Boolean)
 await Promise.all(old.map(k=>caches.delete(k)))
 await self.clients.claim()
 // V4 served the fictional demo cache-first at the root. Upgrade that route once.
 if(legacy)for(const page of await self.clients.matchAll({type:"window"})){
   if(page.url===self.registration.scope||page.url===self.registration.scope+"index.html")void page.navigate(page.url).catch(()=>{})
 }
})()))
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url),base=self.registration.scope
 if(e.request.method!=='GET'||!u.href.startsWith(base)||u.search||e.request.headers.has('authorization'))return
 const item=u.href.slice(base.length)||'index.html'
 if(e.request.mode==='navigate'&&shell.includes(item)){
   e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>r.ok?r:Promise.reject()).catch(async()=> (await (await caches.open(tag)).match(item))||Response.error()))
   return
 }
 if(shell.includes(item))e.respondWith(caches.open(tag).then(c=>c.match(item)).then(r=>r||fetch(e.request)))
})
