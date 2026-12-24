const CACHE_NAME = 'alsalahy-tv-web-v16';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './playlist.js',
  './manifest.json',
  './logo.png',
  './icon-192.png',
  './icon-512.png',
  './vendor/hls.min.js',
  './vendor/mpegts.min.js',
  './fonts/regular.woff2',
  './fonts/light.woff2',
  './fonts/medium.woff2',
  './fonts/bold.woff2',
  './fonts/black.woff2'
];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    ev.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});
