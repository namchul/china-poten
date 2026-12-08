"use client";

import { useEffect, useState } from "react";
import PandaDash from "./PandaDash";
import ChinaFarm from "./ChinaFarm";

type TabKey = "panda" | "farm";
type SwState = "idle" | "ready" | "unsupported" | "error";

/** 지금 페이지가 이미 불러온 스크립트·스타일을 모아 서비스 워커에 캐시시킨다. */
function collectResources(): string[] {
  const urls = new Set<string>([`${window.location.origin}/games`]);
  try {
    const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
    for (const entry of entries) {
      try {
        const url = new URL(entry.name);
        if (url.origin !== window.location.origin) continue;
        if (
          url.pathname.startsWith("/_next/static/") ||
          url.pathname.startsWith("/audio/") ||
          url.pathname.startsWith("/icons/")
        ) {
          urls.add(url.href);
        }
      } catch {
        /* 이상한 URL은 건너뛴다 */
      }
    }
  } catch {
    /* performance API가 없어도 무방 */
  }
  return [...urls].slice(0, 150);
}

export default function GamesHub() {
  const [tab, setTab] = useState<TabKey>("panda");
  const [farmMounted, setFarmMounted] = useState(false);
  const [swState, setSwState] = useState<SwState>("idle");
  const [online, setOnline] = useState(true);

  useEffect(() => {
    if (tab === "farm") setFarmMounted(true);
  }, [tab]);

  useEffect(() => {
    setOnline(navigator.onLine);
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // 서비스 워커 등록 + 현재 페이지 리소스 캐시 → 한 번만 열면 오프라인에서도 플레이 가능
  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
      setSwState("unsupported");
      return;
    }

    let cancelled = false;

    const pushCache = async (registration: ServiceWorkerRegistration | null) => {
      try {
        const worker =
          navigator.serviceWorker.controller ?? registration?.active ?? registration?.waiting ?? null;
        worker?.postMessage({ type: "CACHE_GAME", urls: collectResources() });
      } catch {
        /* 캐시 요청 실패는 치명적이지 않다 */
      }
    };

    const boot = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });
        await navigator.serviceWorker.ready;
        if (cancelled) return;
        setSwState("ready");
        await pushCache(registration);
      } catch {
        if (!cancelled) setSwState("error");
      }
    };

    void boot();

    const onLoad = () => {
      void navigator.serviceWorker
        .getRegistration()
        .then((registration) => pushCache(registration ?? null))
        .catch(() => undefined);
    };
    window.addEventListener("load", onLoad);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const tabs: { key: TabKey; label: string; sub: string }[] = [
    { key: "panda", label: "🐼 판다 대시", sub: "점프 러너" },
    { key: "farm", label: "🌾 차이나 팜", sub: "농장 타이쿤" },
  ];

  return (
    <div className="space-y-3">
      <div
        className={[
          "flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border px-3 py-2 text-[11.5px] font-semibold",
          swState === "ready"
            ? "border-[#c8e6d0] bg-[#eefaf0] text-[#25663a] dark:border-[#2c4a35] dark:bg-[#16241a] dark:text-[#9fe0b2]"
            : "border-[#e4e7eb] bg-white text-[#6b7482] dark:border-[#252b33] dark:bg-[#171b21] dark:text-[#9aa5b2]",
        ].join(" ")}
      >
        <span aria-hidden>{swState === "ready" ? "📶" : "⏳"}</span>
        <span>
          {swState === "ready"
            ? "오프라인 저장 완료 — 인터넷이 끊겨도 두 게임 모두 플레이됩니다"
            : swState === "unsupported"
              ? "이 브라우저는 오프라인 저장을 지원하지 않아요 (온라인에서만 플레이)"
              : swState === "error"
                ? "오프라인 저장을 준비하지 못했어요. 새로고침하면 다시 시도합니다"
                : "오프라인 저장을 준비하는 중…"}
        </span>
        {!online ? (
          <span className="ml-auto rounded bg-[#243b6b] px-2 py-0.5 text-[10.5px] font-bold text-white">
            오프라인 모드
          </span>
        ) : null}
      </div>

      <div role="tablist" aria-label="미니게임 선택" className="grid grid-cols-2 gap-2">
        {tabs.map((item) => {
          const selected = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(item.key)}
              className={[
                "flex flex-col items-center justify-center gap-0.5 rounded-lg border px-2 py-2.5 transition",
                selected
                  ? "border-navy bg-navy text-white shadow-card"
                  : "border-[#e4e7eb] bg-white text-[#3d4450] hover:border-[#b9c2cd] dark:border-[#252b33] dark:bg-[#171b21] dark:text-[#c9d0da]",
              ].join(" ")}
            >
              <span className="text-[14px] font-extrabold">{item.label}</span>
              <span className={["text-[10.5px]", selected ? "text-white/75" : "text-[#8b95a3]"].join(" ")}>
                {item.sub}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-label="판다 대시" className={tab === "panda" ? "block" : "hidden"}>
        <PandaDash active={tab === "panda"} />
      </div>

      {farmMounted ? (
        <div role="tabpanel" aria-label="차이나 팜" className={tab === "farm" ? "block" : "hidden"}>
          <ChinaFarm active={tab === "farm"} />
        </div>
      ) : null}

      <p className="rounded-lg bg-[#f6f7f9] px-3 py-2 text-[11.5px] leading-5 text-[#7a838f] dark:bg-[#14181e] dark:text-[#8b95a3]">
        🎮 점수·코인·밭 상태는 이 기기 브라우저(localStorage)에만 저장됩니다. 로그인 없이 바로 즐길 수 있고, 한 번
        열어 두면 인터넷이 없어도 그대로 이어서 플레이할 수 있어요.
      </p>
    </div>
  );
}
