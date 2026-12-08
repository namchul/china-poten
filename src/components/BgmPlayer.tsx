"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/audio/china-poten-bgm.mp3";
const VOLUME_KEY = "cp_bgm_volume_v2";
const DEFAULT_VOLUME = 0.22;

/**
 * 우측 하단(모바일은 왼쪽 아래) 미니 BGM 플레이어.
 * · 자동재생하지 않는다(브라우저 정책 + 이용자 선택). 버튼을 누르면 재생된다.
 * · 루트 레이아웃에 있어 페이지를 이동해도 소리가 끊기지 않는다.
 * · 볼륨은 낮게(22%) 시작하고, 조절한 값은 브라우저에 기억한다.
 */
export default function BgmPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(VOLUME_KEY);
      if (raw === null) return; // 저장된 값이 없으면 기본 볼륨 유지 (Number(null) === 0 방지)
      const saved = Number(raw);
      if (Number.isFinite(saved) && saved > 0 && saved <= 1) setVolume(saved);
    } catch {
      /* 저장값을 못 읽으면 기본 볼륨 */
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
    try {
      window.localStorage.setItem(VOLUME_KEY, String(volume));
    } catch {
      /* 무시 */
    }
  }, [volume]);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        audio.volume = volume;
        if (audio.readyState === 0) audio.load();
        await audio.play();
        setFailed(false);
      } catch {
        setFailed(true);
      }
    } else {
      audio.pause();
    }
  }

  return (
    <div className="fixed bottom-4 left-3 z-30 pc:bottom-5 pc:left-5">
      <audio
        ref={audioRef}
        src={SRC}
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />

      <div className="flex items-center gap-1.5 rounded-full border border-[#d7dbe1] bg-white/95 py-1 pl-1 pr-2 shadow-lg shadow-black/10 backdrop-blur dark:border-[#2b323b] dark:bg-[#171b21]/95">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? "배경음악 일시정지" : "배경음악 재생"}
          title={failed ? "음원을 불러오지 못했습니다" : playing ? "BGM 일시정지" : "BGM 재생 (중국풍 로파이)"}
          className={[
            "inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-bold transition",
            playing
              ? "bg-navy text-white dark:bg-[#2c3e63]"
              : "text-[#3b434e] hover:bg-[#f1f3f6] dark:text-[#c9d0da] dark:hover:bg-[#1e242b]",
          ].join(" ")}
        >
          <span aria-hidden className="text-[13px] leading-none">
            {playing ? "⏸" : "🎵"}
          </span>
          <span>BGM</span>
          {playing ? (
            <span aria-hidden className="flex items-end gap-[2px]">
              <span className="h-[6px] w-[2px] animate-pulse rounded-full bg-white/90" />
              <span className="h-[10px] w-[2px] animate-pulse rounded-full bg-white/90 [animation-delay:120ms]" />
              <span className="h-[7px] w-[2px] animate-pulse rounded-full bg-white/90 [animation-delay:240ms]" />
            </span>
          ) : null}
        </button>

        {playing ? (
          <label className="flex items-center gap-1 pl-0.5">
            <span className="sr-only">볼륨</span>
            <span aria-hidden className="text-[10px] text-[#8b95a3]">
              🔈
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={Math.round(volume * 100)}
              onChange={(event) => setVolume(Number(event.target.value) / 100)}
              className="h-1 w-16 cursor-pointer accent-[#243b6b] dark:accent-[#8ab4ff]"
            />
          </label>
        ) : null}

        <span className="hidden text-[10px] text-[#a3abb6] dark:text-[#6b7683] sm:inline">루프</span>
      </div>
    </div>
  );
}
