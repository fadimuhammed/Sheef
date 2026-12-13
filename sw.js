// Optional: lets Sheef reload with no internet when hosted on HTTPS.
// Upload this file next to the Sheef HTML file. Sheef works without it, but a hosted copy
// can only be re-opened offline after the first online visit if this file is present.
const CACHE = 'sheef-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(m => m || caches.match(e.request, { ignoreSearch: true })))
  );
});
