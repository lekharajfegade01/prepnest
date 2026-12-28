// Saves the site on the device so it opens fast and works without internet.
// __VERSION__ and __FILES__ are filled in during the build (see vite.config.js).
const SITE = 'prepnest-__VERSION__'
const PYTHON = 'prepnest-python'
const FILES = __FILES__

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SITE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('prepnest-') && n !== SITE && n !== PYTHON).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

async function savedFirst(request, name) {
  const cache = await caches.open(name)
  const saved = await cache.match(request, { ignoreVary: true })
  if (saved) return saved
  const response = await fetch(request)
  if (response.ok) cache.put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  if (request.url.startsWith('https://cdn.jsdelivr.net/pyodide/')) {
    event.respondWith(savedFirst(request, PYTHON))
  } else if (new URL(request.url).origin === self.location.origin) {
    // The page itself: newest version when online, saved copy when offline.
    event.respondWith(
      request.mode === 'navigate'
        ? fetch(request.url, { cache: 'no-cache' }).catch(() => caches.match('./'))
        : savedFirst(request, SITE),
    )
  }
})
