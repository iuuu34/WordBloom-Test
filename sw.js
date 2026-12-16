
// WordBloom V11.0
// Service Worker - Cache V2

const CACHE = 'wordbloom-v11-core-4:' + self.registration.scope;

const CORE = [
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-192(3)-1.png',
  './icon-512(3).png',
  './privacy.html'
];

const LUCIDE =
  'https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js';

// 安装及离线缓存
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(async cache => {
      await cache.addAll(CORE);

      try {
        await cache.add(LUCIDE);
      } catch (e) {}
    })
  );
});

// 更新缓存版本
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (
        key.startsWith('wordbloom-v11-core-') && key.endsWith(self.registration.scope) &&
        key !== CACHE
      ) {
        await caches.delete(key);
      }
    }

    await self.clients.claim();
  })());
});

// 保留应用更新功能
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// 网页请求及离线功能
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const scope = new URL(self.registration.scope);

  const privacyURL = new URL(
    './privacy.html',
    scope
  );

  const indexURL = new URL(
    './index.html',
    scope
  );

  // 隐私政策独立网页
  if (
    url.origin === privacyURL.origin &&
    url.pathname === privacyURL.pathname
  ) {
    event.respondWith(
      fetch(event.request).catch(() =>
        caches.open(CACHE).then(cache =>
          cache.match('./privacy.html')
        )
      )
    );

    return;
  }

  // WordBloom 主应用
  if (
    event.request.mode === 'navigate' &&
    url.origin === scope.origin &&
    (
      url.pathname === scope.pathname ||
      url.pathname === indexURL.pathname
    )
  ) {
    event.respondWith(
      caches.open(CACHE)
        .then(cache => cache.match('./index.html'))
        .then(response =>
          response || fetch(event.request)
        )
    );

    return;
  }

  // 其他资源
  if (
    url.origin === self.location.origin ||
    url.href === LUCIDE
  ) {
    event.respondWith(
      caches.open(CACHE)
        .then(cache => cache.match(event.request))
        .then(response =>
          response || fetch(event.request)
        )
    );
  }
});
