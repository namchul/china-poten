import Link from "next/link";
import type { BoardKey, SortKey } from "@/lib/types";

interface Props {
  page: number;
  total: number;
  perPage: number;
  board: BoardKey;
  sort: SortKey;
  q: string;
}

function hrefFor(page: number, board: BoardKey, sort: SortKey, q: string): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (board !== "all") params.set("board", board);
  if (sort !== "latest") params.set("sort", sort);
  if (q) params.set("q", q);
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export default function Pagination({ page, total, perPage, board, sort, q }: Props) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  if (totalPages <= 1) return null;

  const windowSize = 5;
  const start = Math.max(1, Math.min(page - Math.floor(windowSize / 2), totalPages - windowSize + 1));
  const end = Math.min(totalPages, start + windowSize - 1);
  const pages = Array.from({ length: end - start + 1 }, (_, index) => start + index);

  return (
    <nav aria-label="페이지" className="flex items-center justify-center gap-1 border-t border-[#eceff2] px-3 py-4 dark:border-[#232830]">
      {page > 1 ? (
        <Link
          href={hrefFor(page - 1, board, sort, q)}
          rel="prev"
          className="flex h-8 min-w-8 items-center justify-center rounded border border-[#e0e4e9] px-2 text-[12px] text-[#5f6873] hover:bg-[#f5f6f8] dark:border-[#2b323b] dark:text-[#9aa5b2] dark:hover:bg-[#1e242b]"
        >
          이전
        </Link>
      ) : (
        <span className="flex h-8 min-w-8 items-center justify-center rounded border border-transparent px-2 text-[12px] text-[#c3c9d1] dark:text-[#4a5361]">
          이전
        </span>
      )}

      {pages.map((item) => (
        <Link
          key={item}
          href={hrefFor(item, board, sort, q)}
          aria-current={item === page ? "page" : undefined}
          className={[
            "flex h-8 min-w-8 items-center justify-center rounded border px-2 text-[12px] tabular-nums transition",
            item === page
              ? "border-navy bg-navy font-bold text-white dark:border-[#8ab4ff] dark:bg-[#8ab4ff] dark:text-[#0f1216]"
              : "border-[#e0e4e9] text-[#5f6873] hover:bg-[#f5f6f8] dark:border-[#2b323b] dark:text-[#9aa5b2] dark:hover:bg-[#1e242b]",
          ].join(" ")}
        >
          {item}
        </Link>
      ))}

      {page < totalPages ? (
        <Link
          href={hrefFor(page + 1, board, sort, q)}
          rel="next"
          className="flex h-8 min-w-8 items-center justify-center rounded border border-[#e0e4e9] px-2 text-[12px] text-[#5f6873] hover:bg-[#f5f6f8] dark:border-[#2b323b] dark:text-[#9aa5b2] dark:hover:bg-[#1e242b]"
        >
          다음
        </Link>
      ) : (
        <span className="flex h-8 min-w-8 items-center justify-center rounded border border-transparent px-2 text-[12px] text-[#c3c9d1] dark:text-[#4a5361]">
          다음
        </span>
      )}
    </nav>
  );
}
