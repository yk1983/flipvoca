/* The phone build inserts a cache version and relative asset paths. */
const scope = self.registration.scope
const prefix = `flipvoca-phone:${scope}:`
const cacheName = prefix + "7919d066063783606321"
const entries = ["assets/deviceRepository-D9Gx9MKq.js","assets/index--tPOv6GJ.css","assets/index-D2iQp7PB.js","assets/suit-variable-gqD86R3M.woff2","index.html","lexicon/LICENSE-CMUdict.txt","lexicon/LICENSE-WordNet.txt","lexicon/README.md","lexicon/dictionary.json","pwa/apple-touch-icon.png","pwa/icon-192.png","pwa/icon-512.png","pwa/manifest.webmanifest"]
const shell = new URL('index.html', scope).href
const allowed = new Set(entries.map(entry => new URL(entry, scope).href))

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    try {
      await cache.addAll(entries.map(entry => new Request(new URL(entry, scope), { cache: 'reload' })))
    } catch (error) {
      await caches.delete(cacheName)
      throw error
    }
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('message', event => {
  if (event.data !== 'FLIPVOCA_CHECK' || !event.ports[0]) return
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(cacheName)
      const keys = new Set((await cache.keys()).map(request => request.url))
      event.ports[0].postMessage(entries.every(entry => keys.has(new URL(entry, scope).href)))
    } catch {
      event.ports[0].postMessage(false)
    }
  })())
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (!url.href.startsWith(scope)) return
  let key = url.href
  if (request.mode === 'navigate' && (url.pathname === new URL(scope).pathname || url.pathname === new URL(shell).pathname)) {
    key = shell
  }
  if (!allowed.has(key)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const saved = await cache.match(key)
    if (saved) return saved
    const response = await fetch(request)
    if (response.ok) await cache.put(key, response.clone()).catch(() => {})
    return response
  })())
})
