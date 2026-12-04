const CACHE_NAME = 'er-ruleout-v10';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './assets/app-icon.svg',
  './src/main.js',
  './src/data/clinical-options.js',
  './src/data/diseases.js',
  './src/engine/physiology.js',
  './src/engine/scorer.js',
  './src/ui/icons.js',
  './src/ui/patient-bar.js',
  './src/ui/input-pane.js',
  './src/ui/dd-pane.js',
  './src/ui/detail-modal.js',
  './assets/icons/activity.svg',
  './assets/icons/arrow-left-right.svg',
  './assets/icons/bed-double.svg',
  './assets/icons/brain.svg',
  './assets/icons/check.svg',
  './assets/icons/chevron-down.svg',
  './assets/icons/chevron-right.svg',
  './assets/icons/circle-check.svg',
  './assets/icons/clipboard-list.svg',
  './assets/icons/droplets.svg',
  './assets/icons/eye.svg',
  './assets/icons/flask-conical.svg',
  './assets/icons/gauge.svg',
  './assets/icons/heart-pulse.svg',
  './assets/icons/info.svg',
  './assets/icons/pill.svg',
  './assets/icons/plus.svg',
  './assets/icons/refresh-cw.svg',
  './assets/icons/rotate-ccw.svg',
  './assets/icons/scan-line.svg',
  './assets/icons/search.svg',
  './assets/icons/shield-alert.svg',
  './assets/icons/sliders-horizontal.svg',
  './assets/icons/sparkles.svg',
  './assets/icons/stethoscope.svg',
  './assets/icons/syringe.svg',
  './assets/icons/thermometer.svg',
  './assets/icons/trash-2.svg',
  './assets/icons/triangle-alert.svg',
  './assets/icons/user-check.svg',
  './assets/icons/users.svg',
  './assets/icons/wifi-off.svg',
  './assets/icons/wind.svg',
  './assets/icons/x.svg',
  './assets/icons/zap.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Static SVG vector icons rarely change -> Cache-first
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // App shell & JS clinical logic -> Network-first so Vercel deploys show immediately, offline fallback
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
