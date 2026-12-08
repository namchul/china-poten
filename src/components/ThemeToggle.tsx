"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("cp_theme", next ? "dark" : "light");
    } catch {
      /* 저장 실패는 무시 (시크릿 모드 등) */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "라이트 모드로 보기" : "다크 모드로 보기"}
      aria-pressed={isDark}
      title={isDark ? "라이트 모드" : "다크 모드"}
      className="flex h-9 w-9 items-center justify-center rounded-md text-[15px] text-white/80 transition hover:bg-white/10 hover:text-white"
    >
      <span aria-hidden>{isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}
