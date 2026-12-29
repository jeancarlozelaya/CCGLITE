// Archivo: sw-index.js (Migración automática CCGLITE -> Gestión y Bienestar)
const CACHE_NAME_INDEX = 'pibrisa-index-v2.0.0';
const DESTINO = 'https://jeancarlozelaya.github.io/bienestar/';

self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((k) => k.startsWith('pibrisa-index')).map((k) => caches.delete(k))
            ))
            .then(() => self.clients.claim())
            .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
            .then((clients) => Promise.all(
                clients.map((client) => {
                    if (typeof client.navigate === 'function') {
                        return client.navigate(DESTINO).catch(() => null);
                    }
                    return null;
                })
            ))
            .then(() => self.registration.unregister())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.mode === 'navigate') {
        event.respondWith(Response.redirect(DESTINO, 302));
    }
});
