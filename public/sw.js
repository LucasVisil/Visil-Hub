// v5: estratégia "rede primeiro". O navegador sempre busca a versão mais nova do site
// e só usa o cache se estiver offline. Isso evita a página em branco após um deploy
// (index.html antigo apontando para arquivos JS/CSS que não existem mais).
const CACHE_NAME = 'visil-v5'
const urlsToCache = [
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
]

self.addEventListener('install', event => {
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== CACHE_NAME).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const req = event.request
  // só trata GET do próprio site; API (Railway) e demais requisições passam direto
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return

  event.respondWith(
    fetch(req)
      .then(res => {
        // guarda cópia para uso offline, apenas respostas válidas
        if (res.ok && res.type === 'basic') {
          const copia = res.clone()
          caches.open(CACHE_NAME).then(cache => cache.put(req, copia))
        }
        return res
      })
      .catch(() => caches.match(req).then(r => r || caches.match('/index.html')))
  )
})
