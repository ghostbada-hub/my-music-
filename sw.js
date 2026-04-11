/* sw.js — Fonctionnalité hors-ligne désactivée
   Ce fichier désinstalle proprement tout service worker précédent. */

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
