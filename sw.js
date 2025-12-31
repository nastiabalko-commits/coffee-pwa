const CACHE_NAME = 'coffee-v2';


const FILES_TO_CACHE = [
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './coffee.jpg',
  './offline.html',
  './api/menu.json'
];

self.addEventListener('install', (event) => {
  console.log('[SW] install');

  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    for (const url of FILES_TO_CACHE) {
      const res = await fetch(url);
      console.log('[SW] test', url, res.status);

      if (!res.ok) throw new Error(`BAD FILE: ${url} => ${res.status}`);

      await cache.add(url);
    }

    console.log('[SW] cached OK');
  })());

  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('[SW] activate');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});
