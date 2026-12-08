/* 차이나포텐 미니게임 오프라인 캐시.
 * /games 페이지를 한 번 열면 인터넷 없이도 미니게임을 즐길 수 있게 한다.
 * 적용 범위(scope)는 /games 로 한정해 사이트의 나머지 페이지에는 영향을 주지 않는다.
 */
const VERSION = "cp-games-v3";
const CACHE = `china-poten-${VERSION}`;
const GAME_PAGE = "/games";

/** 네트워크가 응답하지 않을 때 캐시로 넘어가기 위한 상한 (ms) */
const NETWORK_TIMEOUT = 6000;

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

function fetchWithTimeout(request, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetchWithTimeout(new Request(GAME_PAGE, { cache: "reload" }), NETWORK_TIMEOUT);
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
        keys.filter((key) => key.startsWith("china-poten-") && key !== CACHE).map((key) => caches.delete(key)),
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
            const response = await fetchWithTimeout(new Request(url.href, { cache: "no-cache" }), NETWORK_TIMEOUT);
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

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetchWithTimeout(request, NETWORK_TIMEOUT);
  if (response && response.ok) {
    try {
      await cache.put(request, response.clone());
    } catch (error) {
      /* 무시 */
    }
  }
  return response;
}

/**
 * 게임 페이지(문서·RSC 요청)는 "캐시 먼저, 백그라운드 갱신".
 * 오프라인이거나 네트워크가 느려도 즉시 열리고, 온라인일 때 조용히 최신본으로 바뀐다.
 */
async function serveGamePage(event, request) {
  const cache = await caches.open(CACHE);
  const isNavigation = request.mode === "navigate";
  const cached = isNavigation
    ? (await cache.match(GAME_PAGE)) || (await cache.match(request, { ignoreSearch: true }))
    : await cache.match(request);

  const revalidate = fetchWithTimeout(request, NETWORK_TIMEOUT)
    .then(async (response) => {
      if (response && response.ok) {
        try {
          await cache.put(request, response.clone());
          // 쿼리가 붙은 주소로 들어와도 오프라인용 대표 주소(/games)를 항상 최신으로 유지한다.
          if (isNavigation) await cache.put(GAME_PAGE, response.clone());
        } catch (error) {
          /* 일부 응답은 캐시할 수 없다 */
        }
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    event.waitUntil(revalidate.catch(() => null));
    return cached;
  }

  const fresh = await revalidate;
  if (fresh) return fresh;

  if (isNavigation) {
    const fallback = await cache.match(GAME_PAGE);
    if (fallback) return fallback;
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>오프라인</title><p style="font:16px/1.6 -apple-system,sans-serif;padding:24px">오프라인 상태입니다. 온라인에서 /games 를 한 번 열어 두면 인터넷 없이도 게임을 즐길 수 있어요.</p>',
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }

  return new Response("", { status: 503, statusText: "offline" });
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

  if (url.pathname === GAME_PAGE || url.pathname === `${GAME_PAGE}/`) {
    event.respondWith(serveGamePage(event, request));
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request));
  }
});
