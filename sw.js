// The game moved to /bouncing-blast/. This replaces the old offline worker:
// it clears the old saved copy and removes itself so the redirect page loads.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll())
    .then(cs => cs.forEach(c => c.navigate && c.navigate('https://erinmkunz-ai.github.io/bouncing-blast/'))));
});
