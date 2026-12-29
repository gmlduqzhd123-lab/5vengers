// 인터넷이 있으면 항상 새 파일을 쓰고, 없을 때만 저장해 둔 파일을 쓴다.
// 그림은 미리 받지 않고 한 번 본 장면만 저장한다.
// 같은 주소의 다른 앱과 캐시 저장소를 함께 쓰므로 이 앱의 캐시만 지운다.
const CACHE = 'ovengers-v1';
const CACHE_PREFIX = 'ovengers-v';
const CORE = [
  './', './manifest.webmanifest', './ys-install.js', './ys-qr.js', './ys-kit.css', './qr.svg', './icons/icon-192.png',
  './assets/index-D85CP6rA.js', './assets/index-D5yb3YV3.css', './assets/arcade-DgOkmNAC.js', './assets/awards-DEfmbSfK.js', './assets/exporter-BQwqODnQ.js',
  './assets/black-han-sans-korean-400-normal-BRSjNtUw.woff2', './assets/black-han-sans-latin-400-normal-D0-AjncF.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE.map((url) => new Request(url, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.status === 200) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(request, copy)));
        }
        return response;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE);
        return (await cache.match(request)) ?? (request.mode === 'navigate' ? await cache.match('./') : undefined) ?? Response.error();
      }),
  );
});
