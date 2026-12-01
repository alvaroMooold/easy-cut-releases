// Service worker da versão online. Existe para o Chrome/Edge oferecerem "Instalar Easy Cut"
// (atalho no computador, abre em janela própria) e para o app abrir mesmo sem internet.
// Estratégia: rede primeiro (sempre a versão mais nova publicada); sem rede, usa a cópia guardada.
const CACHE = 'easycut-app-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (e) => {
  const req = e.request
  const url = new URL(req.url)
  // Só os arquivos do próprio app (mesma origem, GET). Fotos e vídeos do usuário nunca passam por aqui.
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone()
          caches.open(CACHE).then((c) => c.put(req, copy))
        }
        return res
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./')))
  )
})
