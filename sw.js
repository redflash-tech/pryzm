/* Pryzm – Service Worker
   Speichert die App beim ersten Öffnen komplett im Gerät, damit sie danach auch ohne Internet startet.
   Updates: VERSION erhöhen. Die neue Version installiert sich selbst (kein Wartezustand)
   und gilt ab dem nächsten Start der App. */
const VERSION = 'pryzm-1.9.0';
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

/* Erst alles speichern, dann sofort aktiv werden – auch bei Updates. So bleibt nie ein Worker im Zustand „waiting“ hängen. */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'}))))
      .then(() => self.skipWaiting())
  );
});

/* Alte Speicherstände löschen und die offene App übernehmen (sie lädt dabei nicht neu) */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => (k.startsWith('pryzm-') || k.startsWith('ironpace-')) && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* App-Seite: zuerst aus dem Netz (höchstens 1 s), sonst aus dem Speicher. Alles andere: Speicher zuerst. */
const NET_TIMEOUT = 1000;
const OFFLINE_PAGE = '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Pryzm</title>' +
  '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#000;color:#fff;font:17px -apple-system,system-ui,sans-serif;text-align:center;padding:24px">' +
  '<div><b style="font-size:22px">Pryzm ist gerade offline</b><p style="color:rgba(235,235,245,.62)">Die App konnte nicht aus dem Speicher geladen werden. Deine Daten sind nicht betroffen.</p>' +
  '<button onclick="location.reload()" style="font:inherit;font-weight:700;border:0;border-radius:14px;padding:14px 22px;background:#ff6b5f;color:#000">Erneut versuchen</button></div></body></html>';

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* App-Seite: Netz zuerst, damit nach einem Upload die neue Version startet.
     Ohne Netz schlägt fetch sofort fehl → App startet direkt aus dem Speicher. Bei sehr schwachem Netz nach 1 s. */
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    event.respondWith((async () => {
      const net = fetch('./index.html', {cache: 'no-cache'}).then(res => {
        if (res && res.ok) { const copy = res.clone(), put = caches.open(VERSION).then(c => c.put('./index.html', copy)); try { event.waitUntil(put); } catch (e) {} }
        return res;
      });
      try {
        const res = await Promise.race([net, new Promise(r => setTimeout(r, NET_TIMEOUT, null))]);
        if (res && res.ok) return res;
      } catch (e) {}
      try { event.waitUntil(net.catch(() => {})); } catch (e) {}
      const hit = (await caches.match('./index.html')) || (await caches.match('./'));
      if (hit) return hit;
      /* Nichts im Speicher: auf das Netz warten – nie ein weißer Bildschirm */
      try { const res = await net; if (res && res.ok) return res; } catch (e) {}
      return new Response(OFFLINE_PAGE, {headers: {'Content-Type': 'text/html; charset=utf-8'}});
    })());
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
