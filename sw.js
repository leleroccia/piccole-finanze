/* Service worker di Piccole Finanze: rende l'app disponibile offline.
   Quando modifichi un file dell'app, cambia VERSION (e APP_VERSION in index.html):
   all'apertura successiva l'app mostrerà "È pronta una nuova versione" con il tasto Aggiorna. */
const VERSION = '2.3.0';
const PREFIX = 'piccole-finanze-';
const CACHE = PREFIX + VERSION;
const SHELL = './';
/* Dalla 2.0 l'app usa il font di sistema dell'iPhone: niente più cartella fonts */
const ASSETS = [
  SHELL,
  'manifest.webmanifest',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/favicon.svg'
];

/* Safari rifiuta, per le pagine, risposte arrivate dopo un redirect: le salvo "pulite" */
async function clean(res) {
  if (!res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async (url) => {
      const res = await fetch(new Request(url, { cache: 'reload' }));
      if (!res.ok) throw new Error('Impossibile scaricare ' + url);
      await cache.put(url, await clean(res));
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* La pagina chiede di attivare la nuova versione quando premi "Aggiorna" */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

/* Pagina: subito dalla cache (avvio istantaneo anche offline); intanto scarico la versione in rete
   e la salvo per l'apertura successiva. Altri file: cache, altrimenti rete. */
async function refreshShell(request) {
  try {
    const res = await fetch(request, { cache: 'no-cache' });
    if (res && res.ok && res.type === 'basic') {
      const cache = await caches.open(CACHE);
      await cache.put(SHELL, await clean(res.clone()));
    }
    return res;
  } catch (e) {
    return null;
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    const network = refreshShell(req);
    event.waitUntil(network.then(() => undefined));
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(SHELL);
      if (cached) return cached;
      const res = await network;
      if (res) return clean(res);
      return new Response('<!doctype html><meta charset="utf-8"><title>Offline</title><p style="font:16px system-ui;padding:24px">Piccole Finanze non è ancora disponibile offline: aprila una volta con la connessione attiva.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    const res = await fetch(req);
    if (res && res.ok && res.type === 'basic') cache.put(req, res.clone()).catch(() => {});
    return res;
  })());
});
