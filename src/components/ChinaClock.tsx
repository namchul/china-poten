"use client";

import { useEffect, useState } from "react";

/** 중국 표준시(UTC+8) 시각을 초 단위로 보여 주는 시계 (서버 렌더 시각에서 이어서 흐른다) */
function formatShanghai(date: Date): string {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Shanghai",
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

function formatShanghaiDate(date: Date): string {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Shanghai",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).format(date);
}

export default function ChinaClock({
  initialIso,
  className = "",
}: {
  initialIso: string;
  className?: string;
}) {
  const [now, setNow] = useState<Date>(() => new Date(initialIso));

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className}>
      <time dateTime={now.toISOString()} className="tabular-nums">
        {formatShanghai(now)}
      </time>
      <span className="ml-1.5 text-[10.5px] font-medium text-[#8b95a3] dark:text-[#7d8794]">
        {formatShanghaiDate(now)}
      </span>
    </span>
  );
}
