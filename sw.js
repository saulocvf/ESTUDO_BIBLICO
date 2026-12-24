/* Service worker do Estudo Bíblico — v2.1 */
const VERSAO = 'eb-app-v2.1';
const AUDIO = 'eb-audio-v1';          // áudios baixados pelo usuário (não é apagado nas atualizações)
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== AUDIO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// O Safari só toca áudio vindo do cache se a resposta aceitar pedidos "Range" (206).
async function responderRange(req, resp) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  const buf = await resp.arrayBuffer();
  const tam = buf.byteLength;
  let ini = m && m[1] !== '' ? parseInt(m[1], 10) : 0;
  let fim = m && m[2] !== '' ? parseInt(m[2], 10) : tam - 1;
  if (m && m[1] === '' && m[2] !== '') { ini = Math.max(0, tam - parseInt(m[2], 10)); fim = tam - 1; }
  if (ini >= tam) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + tam } });
  fim = Math.min(fim, tam - 1);
  return new Response(buf.slice(ini, fim + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': resp.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Length': String(fim - ini + 1),
      'Content-Range': 'bytes ' + ini + '-' + fim + '/' + tam,
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Áudio: usa o que foi baixado; se não houver, vai para a rede.
  if (url.pathname.includes('/audio/')) {
    e.respondWith((async () => {
      const c = await caches.open(AUDIO);
      const hit = await c.match(url.pathname, { ignoreSearch: true }) || await c.match(req, { ignoreSearch: true });
      if (hit) return req.headers.has('range') ? responderRange(req, hit) : hit;
      return fetch(req);
    })());
    return;
  }

  // Páginas e arquivos do app: cache primeiro, atualiza em segundo plano.
  e.respondWith((async () => {
    const c = await caches.open(VERSAO);
    const hit = await c.match(req, { ignoreSearch: true });
    const rede = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(rede); return hit; }
    const r = await rede;
    if (r) return r;
    if (req.mode === 'navigate') return (await c.match('index.html')) || Response.error();
    return Response.error();
  })());
});
