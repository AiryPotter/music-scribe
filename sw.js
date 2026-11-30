// Music Scribe moved to /music-scribe-studio/. Phones that installed the old address still run the
// old offline helper, which keeps serving its saved copy. This replacement clears that copy, removes
// itself and reloads the open pages, so they reach the forwarding page and go to the new address.
// (Saved takes live with the website, not here, so nothing of yours is deleted.)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('music-scribe-')) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});
