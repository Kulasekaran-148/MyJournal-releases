// MyJournal's service worker (web only). Filled in at build time by vite.config.ts.
// - Install: caches every file of this build, so the app opens offline.
// - Pages: from the network when online (a reload picks up a new version), else from the cache.
// - Other files: from the cache; their names change with every build.
// Only the app's own files are touched: Google sign-in and Drive requests pass straight through.
const VERSION = '8dbd3f243c7e4453'
const FILES = ["apple-touch-icon.png","assets/es-JYhtHdJI.js","assets/index-BN40wju2.js","assets/index-D3fVIixF.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/journal.worker-CtojFqOc.js","assets/literata-cyrillic-ext-wght-italic-DrMGjC4f.woff2","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2","assets/literata-cyrillic-wght-italic-C2hF6zFe.woff2","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2","assets/literata-greek-ext-wght-italic-f6xT_0ee.woff2","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2","assets/literata-greek-wght-italic-9BAkQpca.woff2","assets/literata-greek-wght-normal-CO1l-giJ.woff2","assets/literata-latin-ext-wght-italic-CC1SwlwQ.woff2","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2","assets/literata-latin-wght-italic-Bm_GJfSc.woff2","assets/literata-latin-wght-normal-DLxlUchJ.woff2","assets/literata-vietnamese-wght-italic-LyOFdRXZ.woff2","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2","assets/logo-C92ziUmZ.png","assets/logo-mask-D3hcMArd.png","assets/pdfmake-BbE2Fye1.js","assets/selftest-BR-eU28R.js","assets/selftest.worker-DtrV-Np6.js","assets/sqlite3-k2cTanUO.wasm","assets/sqlite3-opfs-async-proxy-DeAec6oc.js","assets/sqlite3-worker1-CHoMCXk9.js","assets/vfs_fonts-QdLJXjn3.js","assets/web-Cq4mHxXW.js","assets/window-uh0Rpg_p.js","favicon.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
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
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit ?? fetch(req)))
})
