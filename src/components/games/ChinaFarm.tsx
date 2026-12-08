"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * 🌾 차이나 팜 — 3×3 밭에서 작물을 심고·물 주고·수확하는 타이쿤 미니게임.
 *
 * - 성장은 절대 시각(plantedAt) 기준으로 계산하므로, 사이트를 꺼 두어도(오프라인) 작물이 자란다.
 * - 모든 상태(코인·밭·해금 작물)는 localStorage(`cp_farm_save_v1`)에 자동 저장된다.
 */

type CropKey = "oolong" | "peach" | "bamboo" | "lychee" | "ginseng";

interface CropDef {
  key: CropKey;
  name: string;
  emoji: string;
  /** 씨앗 가격 */
  seed: number;
  /** 성장 시간(ms) */
  growMs: number;
  /** 수확 판매가 */
  sell: number;
  /** 해금 가격 (0 = 처음부터 보유) */
  unlock: number;
  note: string;
}

const CROPS: CropDef[] = [
  { key: "oolong", name: "우롱차", emoji: "🍵", seed: 10, growMs: 40_000, sell: 14, unlock: 0, note: "40초 · 빠른 회전" },
  { key: "peach", name: "복숭아", emoji: "🍑", seed: 20, growMs: 90_000, sell: 34, unlock: 0, note: "1분 30초 · 가성비" },
  { key: "bamboo", name: "죽순", emoji: "🎋", seed: 40, growMs: 180_000, sell: 88, unlock: 200, note: "3분 · 남는 장사" },
  { key: "lychee", name: "리치", emoji: "🍒", seed: 70, growMs: 420_000, sell: 190, unlock: 600, note: "7분 · 열대과일" },
  { key: "ginseng", name: "황금인삼", emoji: "🫚", seed: 120, growMs: 900_000, sell: 380, unlock: 1800, note: "15분 · 최고가" },
];

const CROP_MAP = CROPS.reduce<Record<string, CropDef>>((acc, crop) => {
  acc[crop.key] = crop;
  return acc;
}, {});

const PLOT_COUNT = 9;
const MAX_LEVEL = 5;
const WATER_RATIO = 0.25;
const SAVE_KEY = "cp_farm_save_v1";

interface Plot {
  crop: CropKey | null;
  /** 심은 시각 */
  plantedAt: number;
  /** 물주기 등으로 앞당긴 성장 시간(ms) */
  boost: number;
  watered: boolean;
  /** 밭 등급 1~5 (등급마다 수확량 +20%) */
  level: number;
}

interface Save {
  v: number;
  coins: number;
  plots: Plot[];
  unlocked: CropKey[];
  selected: CropKey;
  harvested: number;
  lastSeen: number;
}

function emptyPlot(): Plot {
  return { crop: null, plantedAt: 0, boost: 0, watered: false, level: 1 };
}

function initialSave(): Save {
  return {
    v: 1,
    coins: 150,
    plots: Array.from({ length: PLOT_COUNT }, emptyPlot),
    unlocked: ["oolong", "peach"],
    selected: "oolong",
    harvested: 0,
    lastSeen: Date.now(),
  };
}

function isCropKey(value: unknown): value is CropKey {
  return typeof value === "string" && CROPS.some((crop) => crop.key === value);
}

/** 저장 데이터를 최대한 살리되, 깨진 값은 기본값으로 되돌린다. */
function sanitize(raw: unknown): Save {
  const base = initialSave();
  if (!raw || typeof raw !== "object") return base;
  const data = raw as Partial<Save>;

  const plots: Plot[] = Array.from({ length: PLOT_COUNT }, (_, index) => {
    const source = Array.isArray(data.plots) ? data.plots[index] : undefined;
    if (!source || typeof source !== "object") return emptyPlot();
    const crop = isCropKey(source.crop) ? source.crop : null;
    const level = Math.min(MAX_LEVEL, Math.max(1, Math.round(Number(source.level) || 1)));
    if (!crop) return { ...emptyPlot(), level };
    return {
      crop,
      plantedAt: Number(source.plantedAt) || Date.now(),
      boost: Math.max(0, Number(source.boost) || 0),
      watered: Boolean(source.watered),
      level,
    };
  });

  const unlocked = Array.isArray(data.unlocked)
    ? CROPS.filter((crop) => crop.unlock === 0 || data.unlocked?.includes(crop.key)).map((crop) => crop.key)
    : base.unlocked;

  return {
    v: 1,
    coins: Math.max(0, Math.round(Number(data.coins) || 0)),
    plots,
    unlocked,
    selected: isCropKey(data.selected) && unlocked.includes(data.selected) ? data.selected : unlocked[0],
    harvested: Math.max(0, Math.round(Number(data.harvested) || 0)),
    lastSeen: Number(data.lastSeen) || Date.now(),
  };
}

function growMsOf(plot: Plot): number {
  if (!plot.crop) return 0;
  return CROP_MAP[plot.crop]?.growMs ?? 0;
}

function remainingOf(plot: Plot, now: number): number {
  if (!plot.crop) return 0;
  const total = growMsOf(plot);
  return Math.max(0, plot.plantedAt + total - plot.boost - now);
}

function progressOf(plot: Plot, now: number): number {
  if (!plot.crop) return 0;
  const total = growMsOf(plot);
  if (total <= 0) return 1;
  return Math.min(1, Math.max(0, (now - plot.plantedAt + plot.boost) / total));
}

function yieldOf(plot: Plot): number {
  if (!plot.crop) return 0;
  const def = CROP_MAP[plot.crop];
  if (!def) return 0;
  return Math.round(def.sell * (1 + 0.2 * (plot.level - 1)));
}

function formatRemain(ms: number): string {
  const total = Math.ceil(ms / 1000);
  if (total <= 0) return "다 자랐어요";
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (minutes <= 0) return `${seconds}초`;
  return `${minutes}분 ${String(seconds).padStart(2, "0")}초`;
}

function formatElapsed(ms: number): string {
  const minutes = Math.floor(ms / 60_000);
  if (minutes < 60) return `${minutes}분`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours < 24) return `${hours}시간 ${rest}분`;
  const days = Math.floor(hours / 24);
  return `${days}일 ${hours % 24}시간`;
}

export default function ChinaFarm({ active }: { active: boolean }) {
  const [save, setSave] = useState<Save | null>(null);
  const [now, setNow] = useState(0);
  const [arrival, setArrival] = useState<{ awayMs: number; readyCount: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // 불러오기 (SSR에서는 스켈레톤만 그리므로 하이드레이션 불일치가 없다)
  useEffect(() => {
    let loaded: Save | null = null;
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      loaded = raw ? sanitize(JSON.parse(raw)) : initialSave();
    } catch {
      loaded = initialSave();
    }
    const stamp = Date.now();
    setSave(loaded);
    setNow(stamp);

    const awayMs = stamp - loaded.lastSeen;
    const readyCount = loaded.plots.filter((plot) => plot.crop && remainingOf(plot, stamp) <= 0).length;
    if (awayMs > 3 * 60_000 && (readyCount > 0 || awayMs > 60 * 60_000)) {
      setArrival({ awayMs, readyCount });
    }
  }, []);

  // 시간 흐름 (성장 게이지 갱신)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, []);

  // 상태가 바뀔 때마다 자동 저장
  useEffect(() => {
    if (!save) return;
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify({ ...save, lastSeen: Date.now() }));
    } catch {
      /* 저장소가 막혀도 게임은 계속 된다 */
    }
  }, [save]);

  // 탭을 닫거나 숨길 때 마지막 접속 시각만 갱신 (오프라인 경과 시간 계산용)
  useEffect(() => {
    const beat = () => {
      try {
        const raw = window.localStorage.getItem(SAVE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as Save;
        parsed.lastSeen = Date.now();
        window.localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
      } catch {
        /* 무시 */
      }
    };
    const timer = window.setInterval(beat, 20_000);
    window.addEventListener("pagehide", beat);
    document.addEventListener("visibilitychange", beat);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", beat);
      document.removeEventListener("visibilitychange", beat);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const update = useCallback((fn: (prev: Save) => Save) => {
    setSave((prev) => (prev ? fn(prev) : prev));
  }, []);

  const plant = useCallback(
    (index: number) => {
      update((prev) => {
        const plot = prev.plots[index];
        const def = CROP_MAP[prev.selected];
        if (!plot || plot.crop || !def) return prev;
        if (prev.coins < def.seed) {
          return prev;
        }
        const plots = prev.plots.slice();
        plots[index] = { ...plot, crop: def.key, plantedAt: Date.now(), boost: 0, watered: false };
        return { ...prev, coins: prev.coins - def.seed, plots };
      });
    },
    [update],
  );

  const water = useCallback(
    (index: number) => {
      update((prev) => {
        const plot = prev.plots[index];
        if (!plot || !plot.crop || plot.watered) return prev;
        if (remainingOf(plot, Date.now()) <= 0) return prev;
        const total = growMsOf(plot);
        const plots = prev.plots.slice();
        plots[index] = { ...plot, watered: true, boost: Math.min(total, plot.boost + total * WATER_RATIO) };
        return { ...prev, plots };
      });
      setToast("💧 물을 줬어요! 성장 시간 25% 단축");
    },
    [update],
  );

  const harvest = useCallback(
    (index: number) => {
      update((prev) => {
        const plot = prev.plots[index];
        if (!plot || !plot.crop) return prev;
        if (remainingOf(plot, Date.now()) > 0) return prev;
        const gain = yieldOf(plot);
        const plots = prev.plots.slice();
        plots[index] = { ...emptyPlot(), level: plot.level };
        return { ...prev, coins: prev.coins + gain, plots, harvested: prev.harvested + 1 };
      });
    },
    [update],
  );

  const upgrade = useCallback(
    (index: number) => {
      update((prev) => {
        const plot = prev.plots[index];
        if (!plot || plot.level >= MAX_LEVEL) return prev;
        const cost = 100 * plot.level;
        if (prev.coins < cost) return prev;
        const plots = prev.plots.slice();
        plots[index] = { ...plot, level: plot.level + 1 };
        return { ...prev, coins: prev.coins - cost, plots };
      });
    },
    [update],
  );

  const unlock = useCallback(
    (key: CropKey) => {
      update((prev) => {
        const def = CROP_MAP[key];
        if (!def || prev.unlocked.includes(key) || prev.coins < def.unlock) return prev;
        return { ...prev, coins: prev.coins - def.unlock, unlocked: [...prev.unlocked, key], selected: key };
      });
      setToast("🌱 새 작물을 해금했어요!");
    },
    [update],
  );

  const plantAll = useCallback(() => {
    update((prev) => {
      const def = CROP_MAP[prev.selected];
      if (!def) return prev;
      let coins = prev.coins;
      const plots = prev.plots.slice();
      let planted = 0;
      for (let i = 0; i < plots.length; i += 1) {
        const plot = plots[i];
        if (plot.crop || coins < def.seed) continue;
        coins -= def.seed;
        plots[i] = { ...plot, crop: def.key, plantedAt: Date.now(), boost: 0, watered: false };
        planted += 1;
      }
      if (!planted) return prev;
      return { ...prev, coins, plots };
    });
    setToast("🌱 빈 밭에 씨앗을 뿌렸어요");
  }, [update]);

  const harvestAll = useCallback(() => {
    update((prev) => {
      const stamp = Date.now();
      let coins = prev.coins;
      let gained = 0;
      const plots = prev.plots.map((plot) => {
        if (!plot.crop || remainingOf(plot, stamp) > 0) return plot;
        coins += yieldOf(plot);
        gained += 1;
        return { ...emptyPlot(), level: plot.level };
      });
      if (!gained) return prev;
      return { ...prev, coins, plots, harvested: prev.harvested + gained };
    });
    setToast("🧺 다 자란 작물을 모두 수확했어요");
  }, [update]);

  const resetFarm = useCallback(() => {
    if (!window.confirm("밭을 모두 비우고 처음부터 시작할까요? (코인·등급도 초기화됩니다)")) return;
    const fresh = initialSave();
    setSave(fresh);
    setToast("🔄 밭을 새로 만들었어요");
  }, []);

  const avgLevel = useMemo(() => {
    if (!save) return 1;
    const sum = save.plots.reduce((acc, plot) => acc + plot.level, 0);
    return Math.round((sum / save.plots.length) * 10) / 10;
  }, [save]);

  const readyCount = useMemo(() => {
    if (!save) return 0;
    return save.plots.filter((plot) => plot.crop && remainingOf(plot, now) <= 0).length;
  }, [save, now]);

  if (!save) {
    return (
      <div className="rounded-lg border border-[#e4e7eb] bg-white p-6 text-center text-[13px] text-[#6b7482] dark:border-[#252b33] dark:bg-[#171b21] dark:text-[#9aa5b2]">
        🌾 밭을 불러오는 중…
      </div>
    );
  }

  const selectedDef = CROP_MAP[save.selected] ?? CROPS[0];

  return (
    <div className="space-y-3" aria-busy={!active}>
      {/* 상단 요약 */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-[#e4e7eb] bg-white px-3 py-2.5 shadow-card dark:border-[#252b33] dark:bg-[#171b21]">
        <span className="text-[15px] font-extrabold text-[#3d4450] dark:text-[#e6e8eb]">
          🪙 {save.coins.toLocaleString("ko-KR")}
        </span>
        <span className="text-[12px] text-[#6b7482] dark:text-[#9aa5b2]">🧺 수확 {save.harvested.toLocaleString("ko-KR")}회</span>
        <span className="text-[12px] text-[#6b7482] dark:text-[#9aa5b2]">🌱 밭 평균 Lv {avgLevel}</span>
        {readyCount > 0 ? (
          <span className="rounded bg-[#fff3d6] px-2 py-0.5 text-[11.5px] font-bold text-[#a86b00]">
            수확 가능 {readyCount}칸
          </span>
        ) : null}
        <span className="ml-auto text-[11px] text-[#9aa3af] dark:text-[#6b7683]">💾 자동 저장</span>
      </div>

      {/* 오프라인 복귀 안내 */}
      {arrival ? (
        <div className="flex items-start gap-2 rounded-lg border border-[#c8e6d0] bg-[#eefaf0] px-3 py-2 text-[12.5px] text-[#25663a] dark:border-[#2c4a35] dark:bg-[#16241a] dark:text-[#9fe0b2]">
          <span aria-hidden>🌙</span>
          <p className="flex-1 leading-5">
            <b>{formatElapsed(arrival.awayMs)}</b> 만에 돌아오셨어요. 그동안 밭은 계속 자라고 있었어요
            {arrival.readyCount > 0 ? ` — ${arrival.readyCount}칸이 다 자랐습니다!` : "."}
          </p>
          <button
            type="button"
            onClick={() => setArrival(null)}
            className="shrink-0 rounded px-1 text-[13px] font-bold text-[#25663a]/70 hover:text-[#25663a] dark:text-[#9fe0b2]/70"
            aria-label="안내 닫기"
          >
            ✕
          </button>
        </div>
      ) : null}

      {/* 씨앗 선택 */}
      <div className="rounded-lg border border-[#e4e7eb] bg-white p-2.5 shadow-card dark:border-[#252b33] dark:bg-[#171b21]">
        <p className="px-0.5 text-[12px] font-bold text-[#3d4450] dark:text-[#c9d0da]">씨앗 선택</p>
        <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-0.5">
          {CROPS.map((crop) => {
            const owned = save.unlocked.includes(crop.key);
            const selected = save.selected === crop.key;
            if (!owned) {
              const affordable = save.coins >= crop.unlock;
              return (
                <button
                  key={crop.key}
                  type="button"
                  onClick={() => unlock(crop.key)}
                  disabled={!affordable}
                  className="flex min-w-[104px] shrink-0 flex-col items-start gap-0.5 rounded-md border border-dashed border-[#d7dbe1] bg-[#fafbfc] px-2 py-1.5 text-left text-[#8b95a3] transition enabled:hover:border-navy enabled:hover:text-navy disabled:opacity-60 dark:border-[#2b323b] dark:bg-[#12161b] dark:text-[#7b8593]"
                >
                  <span className="text-[13px] font-bold">
                    🔒 {crop.emoji} {crop.name}
                  </span>
                  <span className="text-[10.5px]">해금 {crop.unlock.toLocaleString("ko-KR")}🪙</span>
                  <span className="text-[10px]">{crop.note}</span>
                </button>
              );
            }
            return (
              <button
                key={crop.key}
                type="button"
                onClick={() => update((prev) => ({ ...prev, selected: crop.key }))}
                aria-pressed={selected}
                className={[
                  "flex min-w-[104px] shrink-0 flex-col items-start gap-0.5 rounded-md border px-2 py-1.5 text-left transition",
                  selected
                    ? "border-navy bg-[#eef2fb] text-navy dark:border-[#8ab4ff] dark:bg-[#1b2436] dark:text-[#b9d0ff]"
                    : "border-[#e4e7eb] bg-white text-[#3d4450] hover:border-[#b9c2cd] dark:border-[#2b323b] dark:bg-[#12161b] dark:text-[#c9d0da]",
                ].join(" ")}
              >
                <span className="text-[13px] font-bold">
                  {crop.emoji} {crop.name}
                </span>
                <span className="text-[10.5px] font-semibold">씨앗 {crop.seed}🪙 · 판매 {crop.sell}🪙</span>
                <span className="text-[10px] opacity-70">{crop.note}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3×3 밭 */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {save.plots.map((plot, index) => {
          const remaining = remainingOf(plot, now);
          const ready = Boolean(plot.crop) && remaining <= 0;
          const progress = progressOf(plot, now);
          const def = plot.crop ? CROP_MAP[plot.crop] : null;
          const upgradeCost = 100 * plot.level;
          const canUpgrade = plot.level < MAX_LEVEL && save.coins >= upgradeCost;

          return (
            <div
              key={index}
              className={[
                "relative flex min-h-[126px] flex-col rounded-lg border p-1.5 transition",
                ready
                  ? "border-[#f0b429] bg-[#fffaf0] shadow-[0_0_0_1px_rgba(240,180,41,0.35)] dark:border-[#8a6a1f] dark:bg-[#241f12]"
                  : "border-[#e4e7eb] bg-white dark:border-[#252b33] dark:bg-[#171b21]",
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="rounded bg-[#f2f4f7] px-1 text-[10px] font-bold text-[#5f6873] dark:bg-[#222831] dark:text-[#9aa5b2]">
                  Lv{plot.level}
                </span>
                <button
                  type="button"
                  onClick={() => upgrade(index)}
                  disabled={!canUpgrade}
                  className={[
                    "rounded px-1 text-[10px] font-bold transition",
                    plot.level >= MAX_LEVEL
                      ? "text-[#b0b7c0] dark:text-[#5c6572]"
                      : canUpgrade
                        ? "text-[#0f7a3d] hover:underline dark:text-[#6fdc9a]"
                        : "text-[#b0b7c0] dark:text-[#5c6572]",
                  ].join(" ")}
                  aria-label={`${index + 1}번 밭 업그레이드`}
                >
                  {plot.level >= MAX_LEVEL ? "MAX" : `⬆${upgradeCost}`}
                </button>
              </div>

              {!plot.crop ? (
                <button
                  type="button"
                  onClick={() => plant(index)}
                  disabled={save.coins < selectedDef.seed}
                  className="mt-1.5 flex flex-1 flex-col items-center justify-center gap-1 rounded-md border border-dashed border-[#d7dbe1] text-[#8b95a3] transition enabled:hover:border-navy enabled:hover:text-navy disabled:opacity-50 dark:border-[#2b323b] dark:text-[#7b8593]"
                >
                  <span className="text-[20px] leading-none" aria-hidden>
                    {selectedDef.emoji}
                  </span>
                  <span className="text-[11px] font-bold">＋ 심기</span>
                  <span className="text-[10px]">{selectedDef.seed}🪙</span>
                </button>
              ) : (
                <>
                  <div className="mt-1 flex flex-1 flex-col items-center justify-center">
                    <span
                      className={ready ? "animate-bounce text-[26px] leading-none" : "leading-none"}
                      style={ready ? undefined : { fontSize: `${18 + progress * 8}px`, opacity: 0.55 + progress * 0.45 }}
                      aria-hidden
                    >
                      {def?.emoji ?? "🌱"}
                    </span>
                    <span className="mt-0.5 text-[10px] font-semibold text-[#6b7482] dark:text-[#9aa5b2]">
                      {def?.name}
                    </span>
                  </div>

                  {ready ? (
                    <button
                      type="button"
                      onClick={() => harvest(index)}
                      className="mt-1 inline-flex h-8 items-center justify-center rounded-md bg-[#f0a500] text-[11.5px] font-extrabold text-white transition hover:bg-[#dc9600]"
                    >
                      수확 +{yieldOf(plot).toLocaleString("ko-KR")}🪙
                    </button>
                  ) : (
                    <>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#edf0f4] dark:bg-[#252b33]">
                        <div className="h-full rounded-full bg-[#4caf7d]" style={{ width: `${progress * 100}%` }} />
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-1">
                        <span className="text-[9.5px] tabular-nums text-[#7a838f] dark:text-[#8b95a3]">
                          {formatRemain(remaining)}
                        </span>
                        <button
                          type="button"
                          onClick={() => water(index)}
                          disabled={plot.watered}
                          className={[
                            "rounded px-1 py-0.5 text-[10px] font-bold transition",
                            plot.watered
                              ? "text-[#b0b7c0] dark:text-[#5c6572]"
                              : "bg-[#e7f3fb] text-[#16668f] hover:bg-[#d5ecfa] dark:bg-[#14293a] dark:text-[#7ec8ea]",
                          ].join(" ")}
                          aria-label={`${index + 1}번 밭에 물주기`}
                        >
                          {plot.watered ? "💧완료" : "💧물"}
                        </button>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* 일괄 작업 */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={plantAll}
          className="inline-flex h-9 flex-1 items-center justify-center rounded-md bg-navy px-3 text-[12.5px] font-bold text-white transition hover:bg-navy-dark sm:flex-none"
        >
          🌱 빈 밭 모두 심기
        </button>
        <button
          type="button"
          onClick={harvestAll}
          disabled={readyCount === 0}
          className="inline-flex h-9 flex-1 items-center justify-center rounded-md border border-[#f0a500] bg-[#fff8e6] px-3 text-[12.5px] font-bold text-[#a86b00] transition hover:bg-[#fff1cc] disabled:opacity-50 sm:flex-none dark:border-[#8a6a1f] dark:bg-[#241f12] dark:text-[#f0c46a]"
        >
          🧺 모두 수확{readyCount > 0 ? ` (${readyCount})` : ""}
        </button>
        <button
          type="button"
          onClick={resetFarm}
          className="inline-flex h-9 items-center justify-center rounded-md border border-[#d7dbe1] px-3 text-[12px] font-semibold text-[#7a838f] transition hover:bg-[#f5f6f8] dark:border-[#2b323b] dark:text-[#8b95a3] dark:hover:bg-[#1e242b]"
        >
          처음부터
        </button>
      </div>

      <ul className="space-y-0.5 text-[11.5px] leading-5 text-[#7a838f] dark:text-[#8b95a3]">
        <li>· 물주기 1회 = 성장 시간 25% 단축 (작물마다 한 번)</li>
        <li>· 밭 업그레이드(Lv1~5)마다 수확량 +20%, 비용은 100×현재 등급</li>
        <li>· 사이트를 닫아도 실제 시간만큼 작물이 자랍니다. 마지막 접속 시각 기준으로 자동 계산돼요.</li>
      </ul>

      {toast ? (
        <div
          role="status"
          className="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#101b2e]/90 px-4 py-2 text-[12.5px] font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
