// Network first for pages so updates show up; cache first for hashed assets so play works offline.
// Caches are shared by every site on this origin, so only ever touch ones with our prefix.
const PREFIX = 'farfasha-'
const CACHE = `${PREFIX}v4`

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  )
})

// The first visit loads before this worker controls the page; the page sends what it loaded.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'precache') return
  const urls = event.data.urls.filter((u) => u.startsWith(self.registration.scope))
  event.waitUntil(
    caches.open(CACHE).then((cache) => Promise.all(urls.map((u) => cache.add(u).catch(() => {})))),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return

  const save = (response) => {
    if (response.ok) {
      const copy = response.clone()
      caches.open(CACHE).then((cache) => cache.put(request, copy))
    }
    return response
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(save)
        .catch(async () => {
          const cache = await caches.open(CACHE)
          return (
            (await cache.match(request, { ignoreSearch: true, ignoreVary: true })) ||
            (await cache.match(self.registration.scope)) ||
            Response.error()
          )
        }),
    )
    return
  }
  // Precached copies were fetched without the page's CORS headers, so ignore Vary when matching.
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((hit) => hit || fetch(request).then(save)),
  )
})
