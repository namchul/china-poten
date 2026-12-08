"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { BOARD_TABS } from "@/lib/constants";

export default function BoardTabs() {
  const pathname = usePathname();
  const params = useSearchParams();
  const isHome = pathname === "/";
  const isGames = pathname === "/games";
  const current = isHome ? params.get("board") ?? "all" : "";
  const q = params.get("q") ?? "";

  return (
    <nav aria-label="게시판" className="border-b border-[#e4e7eb] bg-white dark:border-[#252b33] dark:bg-[#151a1f]">
      <div className="no-scrollbar mx-auto flex w-full max-w-[1120px] items-stretch gap-0.5 overflow-x-auto px-2 pc:px-4">
        {BOARD_TABS.map((tab) => {
          const active = current === tab.key;
          const search = new URLSearchParams();
          if (tab.key !== "all") search.set("board", tab.key);
          if (q) search.set("q", q);
          const query = search.toString();
          return (
            <Link
              key={tab.key}
              href={query ? `/?${query}` : "/"}
              aria-current={active ? "page" : undefined}
              className={[
                "relative flex shrink-0 items-center gap-1 whitespace-nowrap px-3 py-2.5 text-[13px] transition-colors",
                active
                  ? "font-extrabold text-navy dark:text-[#8ab4ff]"
                  : "font-medium text-[#5f6873] hover:text-navy dark:text-[#9aa5b2] dark:hover:text-[#c9d8f5]",
              ].join(" ")}
            >
              {tab.icon ? <span aria-hidden>{tab.icon}</span> : null}
              {tab.label}
              {active ? (
                <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-navy dark:bg-[#8ab4ff]" />
              ) : null}
            </Link>
          );
        })}
        <Link
          href="/games"
          aria-current={isGames ? "page" : undefined}
          className={[
            "relative flex shrink-0 items-center gap-1 whitespace-nowrap px-3 py-2.5 text-[13px] transition-colors",
            isGames
              ? "font-extrabold text-navy dark:text-[#8ab4ff]"
              : "font-medium text-[#5f6873] hover:text-navy dark:text-[#9aa5b2] dark:hover:text-[#c9d8f5]",
          ].join(" ")}
        >
          <span aria-hidden>🎮</span>
          게임
          {isGames ? (
            <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-navy dark:bg-[#8ab4ff]" />
          ) : null}
        </Link>
      </div>
    </nav>
  );
}
