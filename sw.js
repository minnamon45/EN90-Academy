// Service worker بسيط: يخزّن الصفحات الأساسية علشان تفتح أوفلاين. غيّر VERSION عند كل تحديث للملفات.
const VERSION = 'en90-pages-v1';
const CORE = ["index.html","days.html","dictionary.html","review.html","phrasebook.html","practice.html","tests.html","progress.html","settings.html","manifest.webmanifest","firebase-config.js"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE).catch(() => {}))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then((m) => m || caches.match('index.html'))));
});
