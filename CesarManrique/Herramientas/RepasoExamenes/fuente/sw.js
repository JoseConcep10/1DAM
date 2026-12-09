// Service worker de la web de clase. build.js lo copia a la raíz del repo (scope /1DAM/) y pone la versión.
// - El menú se guarda al instalar; cada publicación tiene su caché de menú y borra las viejas.
// - Lo demás (creadores, PDF, fuentes) se guarda al abrirlo y se actualiza en segundo plano:
//   lo que ya abriste funciona sin conexión.
const VERSION = '__VERSION__';
const MENU = 'repaso-menu-' + VERSION, DOCS = 'repaso-docs-v1';
const INICIO = new URL('CesarManrique/Herramientas/RepasoExamenes/RepasoExamenes.html', self.registration.scope).href;

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(MENU).then(c => c.addAll([INICIO])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('repaso-menu-') && k !== MENU).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Clave sin ?tema=…&v=…: una sola copia por documento
const clave = url => { const u = new URL(url); u.search = ''; u.hash = ''; return u.href; };
const guardar = async (cache, req, res) => {
  // Las de Google Fonts llegan opacas (no-cors): se guardan igual para tener las letras sin conexión
  if (res && ((res.ok && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) || (res.type === 'opaque' && /fonts.(googleapis|gstatic).com/.test(req.url)))) await (await caches.open(cache)).put(clave(req.url), res.clone());
  return res;
};
const deCache = async url => (await caches.match(clave(url))) || undefined;

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const propio = url.origin === location.origin && url.href.startsWith(self.registration.scope);
  const fuentes = /^https:\/\/fonts\.(googleapis|gstatic)\.com$/.test(url.origin);
  if (!propio && !fuentes) return;
  // Un PDF pedido por trozos (Range) va a la red; si no hay red, se sirve entero desde la caché
  if (req.headers.has('range')) { ev.respondWith(fetch(req).catch(() => deCache(req.url).then(r => r || Response.error()))); return; }
  const esMenu = clave(req.url) === clave(INICIO);
  if (req.mode === 'navigate' || req.destination === 'document' || req.destination === 'iframe' || esMenu) {
    // Páginas: primero la red (para ver lo último); sin red, la copia guardada
    ev.respondWith(fetch(req).then(r => guardar(esMenu ? MENU : DOCS, req, r))
      .catch(() => deCache(req.url).then(r => r || new Response('<!doctype html><meta charset=utf-8><title>Sin conexión</title><p style="font-family:sans-serif;padding:24px">Sin conexión. Esta página no se había abierto antes en este dispositivo.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))));
    return;
  }
  // Resto (PDF, fuentes, scripts): la copia guardada al momento y se refresca por detrás
  ev.respondWith(deCache(req.url).then(c => {
    const red = fetch(req).then(r => guardar(DOCS, req, r)).catch(() => c || Response.error());
    if (c) { ev.waitUntil(red.catch(() => {})); return c; }
    return red;
  }));
});
