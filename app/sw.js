// MyJournal's service worker (web only). Filled in at build time by vite.config.ts.
// - Install: caches every file of this build, so the app opens offline.
// - Pages: from the network when online (a reload picks up a new version), else from the cache.
// - Other files: from the cache; their names change with every build.
// Only the app's own files are touched: Google sign-in and Drive requests pass straight through.
const VERSION = '2d5188454210736e'
const FILES = ["apple-touch-icon.png","assets/es-DIhAAoS4.js","assets/index-BuWHfYfq.js","assets/index-CAvA7U2P.css","assets/journal.worker-C6iTBf3i.js","assets/pdfmake-74ahKkyC.js","assets/selftest-CyYqLF7O.js","assets/selftest.worker-DLYhlTf0.js","assets/sqlite3-k2cTanUO.wasm","assets/sqlite3-opfs-async-proxy-DeAec6oc.js","assets/sqlite3-worker1-CHoMCXk9.js","assets/vfs_fonts-DSNvl9J0.js","assets/web-DQwRmykU.js","favicon.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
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
