/* Pryzm – Service Worker
   Speichert die App beim ersten Öffnen komplett im Gerät, damit sie danach auch ohne Internet startet.
   Bei einem Update: VERSION erhöhen → die App zeigt „Neue Version verfügbar“. */
const VERSION = 'pryzm-1.2.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './apple-touch-icon.png',
  './favicon-32.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './splash-1206x2622.png',
  './splash-1320x2868.png',
  './splash-1179x2556.png',
  './splash-1290x2796.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'}))))
  );
  /* Beim allerersten Installieren sofort aktiv werden; Updates warten, bis du „Aktualisieren“ tippst */
  if (!self.registration.active) self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => (k.startsWith('pryzm-') || k.startsWith('ironpace-')) && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

/* Offline zuerst: Antwort aus dem Speicher, sonst Netz (und dann für später merken) */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* App-Seite: sofort aus dem Speicher starten und im Hintergrund still aktualisieren */
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      caches.match('./index.html').then(hit => {
        const net = fetch('./index.html', {cache: 'no-cache'}).then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
          return res;
        });
        if (hit) { event.waitUntil(net.catch(() => {})); return hit; }
        return net.catch(() => caches.match('./'));
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req, {ignoreSearch: true}).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
