// Saves the app's files on the iPad so it still opens without internet.
// If you change the app, bump the version number so the iPad picks up the new files.
const CACHE = 'dax-cipher-v1';
const FILES = ['./', 'index.html', 'menu.jpg', 'apple-touch-icon.png', 'icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
