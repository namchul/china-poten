import Link from "next/link";
import { POTEN_THRESHOLD, boardLabel } from "@/lib/constants";
import { formatCount, formatRelative } from "@/lib/format";
import type { PostSummary } from "@/lib/types";

export default function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-16 text-center">
        <span aria-hidden className="text-[28px]">
          🈳
        </span>
        <p className="text-[14px] font-semibold text-[#3b434e] dark:text-[#c4ccd6]">아직 게시글이 없습니다</p>
        <p className="text-[12px] text-[#8b95a3]">첫 글을 남겨 이 게시판을 열어 보세요.</p>
        <Link href="/write" className="btn-primary mt-3 h-9 px-4 text-[13px]">
          글쓰기
        </Link>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-[#eceff2] dark:divide-[#232830]">
      {posts.map((post) => {
        const isPoten = post.recommend_count >= POTEN_THRESHOLD;
        return (
          <li
            key={post.id}
            className="group flex gap-2 px-2 py-3 transition-colors hover:bg-[#f8f9fb] dark:hover:bg-[#161b22] pc:px-3"
          >
            <div className="w-9 shrink-0 pt-0.5 text-center">
              <div
                aria-hidden
                className={[
                  "text-[12px] leading-4",
                  isPoten ? "text-accent" : "text-[#a3abb6] dark:text-[#6b7683]",
                ].join(" ")}
              >
                {isPoten ? "🔥" : "▲"}
              </div>
              <div
                className={[
                  "mt-0.5 text-[11px] font-bold tabular-nums leading-4",
                  isPoten ? "text-accent" : "text-[#8b95a3] dark:text-[#7d8794]",
                ].join(" ")}
              >
                {post.recommend_count}
              </div>
            </div>

            <Link href={`/posts/${post.id}`} className="min-w-0 flex-1">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                <span className="chip bg-[#eef1f7] text-[#3a4a6b] dark:bg-[#1e2533] dark:text-[#9fb0ca]">
                  {boardLabel(post.board)}
                </span>
                {post.price_label ? (
                  <span className="chip max-w-[180px] truncate bg-[#fff0e6] text-[#b4581f] dark:bg-[#2a1c12] dark:text-[#ffb184]">
                    {post.price_label}
                  </span>
                ) : null}
                <h3 className="min-w-0 max-w-full line-clamp-1 text-[14.5px] font-semibold leading-6 text-[#1a1f27] group-hover:text-navy dark:text-[#e8ebef] dark:group-hover:text-[#8ab4ff] pc:text-[15px]">
                  {post.title}
                  {post.comment_count > 0 ? (
                    <span className="ml-1 text-[12.5px] font-bold text-accent">[{post.comment_count}]</span>
                  ) : null}
                </h3>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] text-[#8b95a3] dark:text-[#8b95a3]">
                <span className="font-medium text-[#5a6472] dark:text-[#a8b2bf]">{post.nickname}</span>
                <span aria-hidden>·</span>
                <time dateTime={post.created_at}>{formatRelative(post.created_at)}</time>
                <span aria-hidden>·</span>
                <span>조회 {formatCount(post.view_count)}</span>
                {post.downvote_count > 0 ? (
                  <>
                    <span aria-hidden>·</span>
                    <span>비추 {post.downvote_count}</span>
                  </>
                ) : null}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
