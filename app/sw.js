// MyJournal's service worker (web only). Filled in at build time by vite.config.ts.
// - Install: caches every file of this build, so the app opens offline.
// - Pages: from the network when online (a reload picks up a new version), else from the cache.
// - Other files: from the cache; their names change with every build.
// Only the app's own files are touched: Google sign-in and Drive requests pass straight through.
const VERSION = 'd4d2c2654afe4ad1'
const FILES = ["apple-touch-icon.png","assets/1f494-DE4oBOCZ.webp","assets/1f4aa-fcbHFLe7.webp","assets/1f602-go3ZQOWP.webp","assets/1f604-BbqZvLXD.webp","assets/1f60a-G_T-HGdM.webp","assets/1f60c-wFNpqx89.webp","assets/1f60d-qiOQcOfU.webp","assets/1f60e-CMf605O1.webp","assets/1f610-DKvtqsOH.webp","assets/1f614-D5G-QgJo.webp","assets/1f61e-CdCd64aQ.webp","assets/1f61f-DsMjo0Gr.webp","assets/1f620-BjZBZ_QV.webp","assets/1f621-VLEC--3W.webp","assets/1f622-LnBQxy1K.webp","assets/1f624-Rc60_5Oo.webp","assets/1f628-cOB2thsb.webp","assets/1f62c-CKrdldUN.webp","assets/1f62d-C9_RcaZ8.webp","assets/1f62e-M4UmLgvx.webp","assets/1f630-Ciy1tw2J.webp","assets/1f634-D5gMfS9a.webp","assets/1f635_200d_1f4ab-D6AeYL28.webp","assets/1f636-V6XvmJ3n.webp","assets/1f641-BaohOWi8.webp","assets/1f642-BqEbj2kG.webp","assets/1f644-OuIkmfsw.webp","assets/1f64f-z-pf0ZBD.webp","assets/1f912-BGoS2qg0.webp","assets/1f914-W9EbqnnQ.webp","assets/1f917-a_dO5m4A.webp","assets/1f929-DQ2dLRj7.webp","assets/1f92f-D2v7AiTA.webp","assets/1f970-BayVtp5x.webp","assets/1f971-Dd60DLRK.webp","assets/1f973-eJCXaUW3.webp","assets/1f97a-CnGNfmlP.webp","assets/1fae0-CKVPIwi_.webp","assets/2728-DosYhsTp.webp","assets/Inside-B0KXFLCF.js","assets/Inside-BJaEU03r.css","assets/MapCanvas-Bp8PX4d-.css","assets/MapCanvas-Dt_cWTzY.js","assets/alegreya-sans-cyrillic-400-normal-CFUoBDld.woff2","assets/alegreya-sans-cyrillic-500-normal-kQHBM3cE.woff2","assets/alegreya-sans-cyrillic-700-normal-BMO00Gdb.woff2","assets/alegreya-sans-cyrillic-ext-400-normal-CBouUAPx.woff2","assets/alegreya-sans-cyrillic-ext-500-normal-BjdEjhHc.woff2","assets/alegreya-sans-cyrillic-ext-700-normal-Cpzx2u2L.woff2","assets/alegreya-sans-greek-400-normal-B87Md6o9.woff2","assets/alegreya-sans-greek-500-normal-CjlmbScm.woff2","assets/alegreya-sans-greek-700-normal-CTof9pYC.woff2","assets/alegreya-sans-greek-ext-400-normal-CaUEPd_u.woff2","assets/alegreya-sans-greek-ext-500-normal-8OvC5Vmr.woff2","assets/alegreya-sans-greek-ext-700-normal-ChNZoGr1.woff2","assets/alegreya-sans-latin-400-normal-DtLlO8BS.woff2","assets/alegreya-sans-latin-500-normal-DS713u5J.woff2","assets/alegreya-sans-latin-700-normal-DEbcy2sF.woff2","assets/alegreya-sans-latin-ext-400-normal-D7N6b6bd.woff2","assets/alegreya-sans-latin-ext-500-normal-TH5u60nj.woff2","assets/alegreya-sans-latin-ext-700-normal-HuHd3-Mg.woff2","assets/alegreya-sans-vietnamese-400-normal-D7fwYHgb.woff2","assets/alegreya-sans-vietnamese-500-normal-CFLbXWhL.woff2","assets/alegreya-sans-vietnamese-700-normal-CHYTK2w7.woff2","assets/caveat-cyrillic-ext-wght-normal-DiMfzA-V.woff2","assets/caveat-cyrillic-wght-normal-D5lnP6kL.woff2","assets/caveat-latin-ext-wght-normal-Byk3UhVp.woff2","assets/caveat-latin-wght-normal-C1hSzPvX.woff2","assets/courier-prime-latin-400-italic-CaR7PCvg.woff2","assets/courier-prime-latin-400-normal-BbyBr73r.woff2","assets/courier-prime-latin-700-italic-CZikIXQl.woff2","assets/courier-prime-latin-700-normal-D1YCjmaD.woff2","assets/courier-prime-latin-ext-400-italic-BTeyNO-8.woff2","assets/courier-prime-latin-ext-400-normal-B-EsvyE4.woff2","assets/courier-prime-latin-ext-700-italic-BzK4HIs4.woff2","assets/courier-prime-latin-ext-700-normal-ByMJlNdM.woff2","assets/eb-garamond-cyrillic-ext-wght-italic-Ba0fXTjv.woff2","assets/eb-garamond-cyrillic-ext-wght-normal-Bt3rCdHq.woff2","assets/eb-garamond-cyrillic-wght-italic-Cini1BOa.woff2","assets/eb-garamond-cyrillic-wght-normal-DBa2mnKT.woff2","assets/eb-garamond-greek-ext-wght-italic-nvsmRjVx.woff2","assets/eb-garamond-greek-ext-wght-normal-CW-BywWH.woff2","assets/eb-garamond-greek-wght-italic-Dc0bJcw6.woff2","assets/eb-garamond-greek-wght-normal-DCPER7xl.woff2","assets/eb-garamond-latin-ext-wght-italic-CYvIfuu9.woff2","assets/eb-garamond-latin-ext-wght-normal-B6IpcvL2.woff2","assets/eb-garamond-latin-wght-italic-AvGrCMCN.woff2","assets/eb-garamond-latin-wght-normal-CRpggXlh.woff2","assets/eb-garamond-vietnamese-wght-italic-2ii8blLS.woff2","assets/eb-garamond-vietnamese-wght-normal-DvUmmjCN.woff2","assets/es-CKfQshsG.js","assets/figtree-latin-ext-wght-normal-DCwSJGxG.woff2","assets/figtree-latin-wght-normal-D_ZTVpCC.woff2","assets/fonts-DJkiSEvs.js","assets/grid.worker-COEVNoOG.js","assets/index-DR0bz3GT.js","assets/index-c_NnnY9C.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/journal.worker-BrTZCk29.js","assets/kalam-devanagari-400-normal-Dy6c0U2e.woff2","assets/kalam-devanagari-700-normal-BeU_-hjz.woff2","assets/kalam-latin-400-normal-BthBl_aR.woff2","assets/kalam-latin-700-normal-D2H-9ISU.woff2","assets/kalam-latin-ext-400-normal-DtcdGa4L.woff2","assets/kalam-latin-ext-700-normal-CwgfRD_T.woff2","assets/leaves-computer-Dnog2Aj7.svg","assets/leaves-phone-BS8EQ3Fr.svg","assets/literata-cyrillic-ext-wght-italic-DrMGjC4f.woff2","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2","assets/literata-cyrillic-wght-italic-C2hF6zFe.woff2","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2","assets/literata-greek-ext-wght-italic-f6xT_0ee.woff2","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2","assets/literata-greek-wght-italic-9BAkQpca.woff2","assets/literata-greek-wght-normal-CO1l-giJ.woff2","assets/literata-latin-ext-wght-italic-CC1SwlwQ.woff2","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2","assets/literata-latin-wght-italic-Bm_GJfSc.woff2","assets/literata-latin-wght-normal-DLxlUchJ.woff2","assets/literata-vietnamese-wght-italic-LyOFdRXZ.woff2","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2","assets/logo-C92ziUmZ.png","assets/logo-mask-D3hcMArd.png","assets/lora-cyrillic-ext-wght-italic-Cgu7qCFu.woff2","assets/lora-cyrillic-ext-wght-normal-YcVxMP-u.woff2","assets/lora-cyrillic-wght-italic-BWw7-oF9.woff2","assets/lora-cyrillic-wght-normal-UWPuZLjM.woff2","assets/lora-latin-ext-wght-italic-BC6VAxdc.woff2","assets/lora-latin-ext-wght-normal-C2Wlntb9.woff2","assets/lora-latin-wght-italic-DBI-iqMr.woff2","assets/lora-latin-wght-normal-BiLcIKcI.woff2","assets/lora-math-wght-italic-CnuSFIyO.woff2","assets/lora-math-wght-normal-sOy7rEfW.woff2","assets/lora-symbols-wght-italic-BMZuTBzt.woff2","assets/lora-symbols-wght-normal-DQ5VrUkH.woff2","assets/lora-vietnamese-wght-italic-BGkqizij.woff2","assets/lora-vietnamese-wght-normal-CfJ7gtf3.woff2","assets/maplibre-gl-worker-DVyjI4tx.js","assets/newsreader-latin-ext-wght-italic-DFS986qL.woff2","assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","assets/newsreader-latin-wght-italic-Bxi8ein9.woff2","assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","assets/newsreader-vietnamese-wght-italic-xAqemagA.woff2","assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","assets/nunito-cyrillic-ext-wght-normal-D4X5GqEv.woff2","assets/nunito-cyrillic-wght-normal-CY6AOgYE.woff2","assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/nunito-vietnamese-wght-normal-U01xdrZh.woff2","assets/paper-BsyAscIa.webp","assets/patrick-hand-latin-400-normal-B7HHA2Vw.woff2","assets/patrick-hand-latin-ext-400-normal-Dno5CMlI.woff2","assets/patrick-hand-vietnamese-400-normal-65jA92mZ.woff2","assets/pdfmake-CNW3kVmA.js","assets/photo.worker-CK7ptjK_.js","assets/selftest-Egmzm84i.js","assets/selftest.worker-D1eJ6Pco.js","assets/special-elite-extra-400-normal-DBVDiMGg.woff2","assets/special-elite-latin-400-normal-DFDtNFVh.woff2","assets/sqlite3-k2cTanUO.wasm","assets/sqlite3-opfs-async-proxy-DeAec6oc.js","assets/sqlite3-worker1-CHoMCXk9.js","assets/src-DGqawT8K.js","assets/url.worker-RuXbgwv8.js","assets/vfs_fonts-Dhtn1dSo.js","assets/web-FprnOLiO.js","assets/window-D_5mdca3.js","favicon.png","font-licences.txt","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
const CACHE = `myjournal-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(['./', ...FILES]))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('myjournal-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

/** Fonts for PDFs aren't in the install list; each is kept once it has been used. */
async function fetchAndKeep(req) {
  const res = await fetch(req)
  if (res.ok && req.url.endsWith('.ttf')) await (await caches.open(CACHE)).put(req, res.clone())
  return res
}

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone()
            void caches.open(CACHE).then((c) => c.put('./', copy))
          }
          return res
        })
        .catch(() => caches.match('./', { cacheName: CACHE }).then((r) => r ?? Response.error())),
    )
    return
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit ?? fetchAndKeep(req)))
})
