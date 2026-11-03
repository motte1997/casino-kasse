/* Service Worker: macht die App offline nutzbar.
   Erhoehe CACHE bei jeder Aenderung an den Dateien, dann laden alle Geraete die neue Version. */
const CACHE = 'casino-kasse-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest',
               './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const store = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;   // GitHub-API nie abfangen

  // Seite und Daten: immer erst das Netz (so kommen Updates sofort an), offline der letzte Stand
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/data.json');
  if (isPage) {
    e.respondWith(
      fetch(req).then(res => store(req, res)).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Bilder, Manifest: sofort aus dem Cache, im Hintergrund aktualisieren
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => store(req, res)).catch(() => hit);
      return hit || net;
    })
  );
});
