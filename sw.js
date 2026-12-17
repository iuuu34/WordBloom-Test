
 // WordBloom V11.0
 // Bug 02 - Cache Fix Core 5

const SCOPE = self.registration.scope;
const CACHE = 'wordbloom-v12-jelly-preview-4-spm-authentic-2:' + SCOPE;

const CORE = [
  './index.html',
  './style.css',
  './script.js',
  './words.js',
  './practice.js',
  './exam.js',
  './exam-data.js',
  './exam-demo.mp3',
  './practice-data.js',
  './practice.css',
  './mascot.png',
  './manifest.json',
  './icon-192(3)-1.png',
  './icon-512(3).png',
  './privacy.html'
];

const LUCIDE =
  'https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js';

// 安装新版缓存
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);

    await cache.addAll(
      CORE.map(path => new Request(
        new URL(path, SCOPE).href,
        { cache: 'reload' }
      ))
    );

    try {
      await cache.add(
        new Request(LUCIDE, { cache: 'reload' })
      );
    } catch (error) {
      console.warn('Lucide cache unavailable', error);
    }

    await self.skipWaiting();
  })());
});

// 激活新版并清理当前路径的旧缓存
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys.filter(key =>
        (key.startsWith('wordbloom-v11-core-') || key.startsWith('wordbloom-v12-jelly-preview-')) &&
        key.endsWith(':' + SCOPE) &&
        key !== CACHE
      ).map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

// 保留应用更新功能
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  }
});

// 网络优先，离线时使用缓存
self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const scope = new URL(SCOPE);

  const inScope =
    url.origin === scope.origin &&
    url.pathname.startsWith(scope.pathname);

  if (!inScope && url.href !== LUCIDE) return;

  const indexURL = new URL(
    './index.html', SCOPE
  ).href;

  const isHome =
    request.mode === 'navigate' &&
    inScope &&
    (
      url.pathname === scope.pathname ||
      url.pathname === new URL(indexURL).pathname
    );

  const cacheKey = isHome
    ? indexURL
    : request;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    try {
      const response = await fetch(
        request,
        { cache: 'no-cache' }
      );

      if (response.ok) {
        try {
          await cache.put(
            cacheKey,
            response.clone()
          );
        } catch (error) {
          console.warn('Cache write failed', error);
        }
      }

      return response;

    } catch (error) {
      const cached = await cache.match(cacheKey);

      if (cached) return cached;

      return new Response(
        'WordBloom is offline.',
        {
          status: 503,
          headers: {
            'Content-Type': 'text/plain'
          }
        }
      );
    }
  })());
});
