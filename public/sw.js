/* 차이나포텐 오프라인 캐시 — /games 페이지를 한 번 열면 인터넷 없이도 미니게임을 즐길 수 있게 한다. */
const VERSION = "cp-games-v1";
const CACHE = `china-poten-${VERSION}`;
const GAME_PAGE = "/games";

function isSameOrigin(url) {
  return url.origin === self.location.origin;
}

/** 해시가 붙은 정적 자산은 내용이 바뀌지 않으므로 캐시 우선이 안전하다. */
function isStaticAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/audio/") ||
    pathname.startsWith("/icons/") ||
    pathname === "/favicon.ico"
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(GAME_PAGE, { cache: "reload" });
        if (response && response.ok) await cache.put(GAME_PAGE, response.clone());
      } catch (error) {
        /* 오프라인 설치 시에는 이미 있는 캐시를 그대로 쓴다 */
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("china-poten-") && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

/** 페이지가 보내온 리소스 목록(스크립트·스타일·오디오)을 미리 캐시한다. */
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "CACHE_GAME" || !Array.isArray(data.urls)) return;

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(
        data.urls.map(async (raw) => {
          try {
            const url = new URL(raw, self.location.origin);
            if (!isSameOrigin(url)) return;
            const response = await fetch(url.href, { cache: "no-cache" });
            if (response && response.ok) await cache.put(url.href, response.clone());
          } catch (error) {
            /* 개별 실패는 무시 */
          }
        }),
      );
      const clientList = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
      for (const client of clientList) client.postMessage({ type: "GAME_CACHED" });
    })(),
  );
});

async function networkFirst(request, fallbackKey) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      try {
        await cache.put(request, response.clone());
      } catch (error) {
        /* 일부 응답은 캐시할 수 없다 */
      }
    }
    return response;
  } catch (error) {
    const cached =
      (await cache.match(request, { ignoreSearch: true })) ||
      (fallbackKey ? await cache.match(fallbackKey) : undefined);
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok) {
    try {
      await cache.put(request, response.clone());
    } catch (error) {
      /* 무시 */
    }
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }
  if (!isSameOrigin(url)) return;

  // 게임 페이지(문서·RSC 요청 모두)는 네트워크 우선, 실패하면 저장본
  if (url.pathname === GAME_PAGE || url.pathname === `${GAME_PAGE}/`) {
    event.respondWith(networkFirst(request, request.mode === "navigate" ? GAME_PAGE : null));
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request));
  }
});
