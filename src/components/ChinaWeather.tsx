import Link from "next/link";
import ChinaClock from "./ChinaClock";
import type { ChinaWeatherData } from "@/lib/china-weather";

function CityTile({ item }: { item: ChinaWeatherData["cities"][number] }) {
  return (
    <li className="rounded-md bg-[#f8f9fb] px-2 py-1.5 dark:bg-[#141920]">
      <div className="flex items-center justify-between gap-1">
        <span className="truncate text-[11.5px] font-semibold text-[#3b434e] dark:text-[#c4ccd6]">
          {item.city.name}
        </span>
        <span aria-hidden className="text-[12px] leading-none">
          {item.icon}
        </span>
      </div>
      <div className="mt-0.5 flex items-baseline gap-1">
        <span className="text-[15px] font-extrabold tabular-nums text-[#1a1f27] dark:text-[#e8ebef]">
          {item.temperature === null ? "–" : `${item.temperature}°`}
        </span>
        <span className="truncate text-[10px] text-[#8b95a3]">{item.label}</span>
      </div>
    </li>
  );
}

/**
 * 중국 주요 도시 현지 시각·날씨 위젯.
 * · card  : 사이드바용 카드 (도시 6곳 격자)
 * · strip : 모바일 상단용 가로 스크롤 띠
 */
export default function ChinaWeather({
  data,
  variant = "card",
  className = "",
}: {
  data: ChinaWeatherData;
  variant?: "card" | "strip";
  className?: string;
}) {
  const initialIso = data.fetchedAt;

  if (variant === "strip") {
    return (
      <section
        aria-label="중국 현지 시각과 날씨"
        className={["card flex items-center gap-3 overflow-hidden px-3 py-2 pc:hidden", className].join(" ")}
      >
        <div className="shrink-0 border-r border-[#eceff2] pr-3 dark:border-[#232830]">
          <p className="text-[10px] font-bold text-[#8b95a3]">중국 현지 시각</p>
          <ChinaClock initialIso={initialIso} className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]" />
        </div>
        <ul className="no-scrollbar flex min-w-0 flex-1 items-center gap-3 overflow-x-auto">
          {data.cities.map((item) => (
            <li key={item.city.id} className="flex shrink-0 items-center gap-1 text-[11.5px]">
              <span className="font-semibold text-[#3b434e] dark:text-[#c4ccd6]">{item.city.name}</span>
              <span className="tabular-nums text-[#5f6873] dark:text-[#9aa5b2]">
                {item.temperature === null ? "–" : `${item.temperature}°`}
              </span>
              <span aria-hidden>{item.icon}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section aria-label="중국 현지 시각과 날씨" className={["card overflow-hidden", className].join(" ")}>
      <div className="border-b border-[#eceff2] px-4 py-3 dark:border-[#232830]">
        <h2 className="flex items-center gap-1 text-[13px] font-extrabold text-[#2b323b] dark:text-[#dbe0e6]">
          <span aria-hidden>🕒</span> 중국 현지 시각·날씨
        </h2>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <ChinaClock
            initialIso={initialIso}
            className="text-[19px] font-extrabold leading-tight text-[#1a1f27] dark:text-[#e8ebef]"
          />
        </div>
        <p className="mt-0.5 text-[10.5px] text-[#8b95a3]">
          중국 표준시 UTC+8 · 한국보다 1시간 느립니다
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-1.5 px-3 py-3">
        {data.cities.map((item) => (
          <CityTile key={item.city.id} item={item} />
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2 border-t border-[#f1f3f6] px-3 py-1.5 text-[10px] text-[#a3abb6] dark:border-[#20262d] dark:text-[#6b7683]">
        <span>
          {data.ok ? "Open-Meteo · 30분마다 갱신" : "날씨 정보를 불러오지 못했습니다"}
        </span>
        <Link href="/?board=travel" className="hover:underline">
          여행 게시판 →
        </Link>
      </div>
    </section>
  );
}
