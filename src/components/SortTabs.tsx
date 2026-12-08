import Link from "next/link";
import { Fragment } from "react";
import { SORT_TABS } from "@/lib/constants";
import type { BoardKey, SortKey } from "@/lib/types";

interface Props {
  current: SortKey;
  board: BoardKey;
  q: string;
}

export default function SortTabs({ current, board, q }: Props) {
  return (
    <div className="flex items-center text-[12px]">
      {SORT_TABS.map((tab, index) => {
        const params = new URLSearchParams();
        if (board !== "all") params.set("board", board);
        if (tab.key !== "latest") params.set("sort", tab.key);
        if (q) params.set("q", q);
        const query = params.toString();
        const href = query ? `/?${query}` : "/";
        const active = tab.key === current;

        return (
          <Fragment key={tab.key}>
            {index > 0 ? (
              <span aria-hidden className="px-1 text-[#dcdfe4] dark:text-[#333a43]">
                |
              </span>
            ) : null}
            <Link
              href={href}
              aria-current={active ? "true" : undefined}
              className={
                active
                  ? "px-0.5 font-extrabold text-navy dark:text-[#8ab4ff]"
                  : "px-0.5 font-medium text-[#7a838f] hover:text-navy dark:text-[#8b95a3] dark:hover:text-[#c9d8f5]"
              }
            >
              {tab.label}
            </Link>
          </Fragment>
        );
      })}
    </div>
  );
}
