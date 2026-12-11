import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStore } from "@/lib/store";
import { boardLabel } from "@/lib/constants";import { formatCount, formatDateTime, formatRelative } from "@/lib/format";
import { hasTranslation, postLanguageAlternates } from "@/lib/i18n";
import PostInteractions from "@/components/PostInteractions";
import CommentSection from "@/components/CommentSection";
import ViewCounter from "@/components/ViewCounter";
import VideoEmbed from "@/components/VideoEmbed";
import DealBox from "@/components/DealBox";
import AdSlot from "@/components/AdSlot";

export const dynamic = "force-dynamic";

interface Params {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  try {
    const post = await getStore().getPost(id);
    if (!post) return { title: "글을 찾을 수 없습니다", robots: { index: false, follow: false } };

    const plain = post.content.replace(/\s+/g, " ").trim();
    const summary = plain.length > 150 ? `${plain.slice(0, 150)}…` : plain;
    const pricePrefix = post.price_label ? `${post.price_label} · ` : "";
    const description = `${pricePrefix}${summary}`;
    const url = `/posts/${post.id}`;

    return {
      title: post.title,
      description,
      keywords: [boardLabel(post.board), "중국", "차이나포텐", ...post.title.split(/\s+/).slice(0, 6)].filter(Boolean),
      alternates: { canonical: url, languages: postLanguageAlternates(post.id) },
      openGraph: {
        type: "article",
        url,
        siteName: "차이나포텐",
        locale: "ko_KR",
        title: post.title,
        description,
        publishedTime: post.created_at,
        authors: [post.nickname],
        section: boardLabel(post.board),
      },
      twitter: {
        card: "summary",
        title: post.title,
        description,
      },
      robots: { index: true, follow: true },
    };
  } catch {
    return { title: "차이나포텐" };
  }
}

export default async function PostPage({ params }: Params) {
  const { id } = await params;

  const store = getStore();
  const post = await store.getPost(id);
  if (!post) notFound();

  const comments = await store.getComments(post.id);

  return (
    <div className="mx-auto max-w-[860px] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <div className="flex items-center gap-1.5">
          <Link
            href={post.board ? `/?board=${post.board}` : "/"}
            className="font-medium text-[#5f6873] hover:text-navy hover:underline dark:text-[#9aa5b2] dark:hover:text-[#8ab4ff]"
          >
            ← {boardLabel(post.board)} 목록
          </Link>
          <span aria-hidden className="text-[#c3c9d1] dark:text-[#4a5361]">
            |
          </span>
          {hasTranslation("en", post.id) ? (
            <Link
              href={`/en/posts/${post.id}`}
              hrefLang="en"
              className="rounded px-1 py-0.5 font-semibold text-[#5f6873] hover:bg-[#f1f3f6] hover:text-navy dark:text-[#9aa5b2] dark:hover:bg-[#1e242b] dark:hover:text-[#8ab4ff]"
            >
              English
            </Link>
          ) : null}
          {hasTranslation("zh", post.id) ? (
            <Link
              href={`/zh/posts/${post.id}`}
              hrefLang="zh-Hans"
              className="rounded px-1 py-0.5 font-semibold text-[#5f6873] hover:bg-[#f1f3f6] hover:text-navy dark:text-[#9aa5b2] dark:hover:bg-[#1e242b] dark:hover:text-[#8ab4ff]"
            >
              中文
            </Link>
          ) : null}
        </div>
        <span className="text-[11.5px] text-[#a3abb6] dark:text-[#6b7683]">{formatDateTime(post.created_at)}</span>
      </div>

      <article className="card overflow-hidden">
        <header className="border-b border-[#eceff2] px-4 py-4 dark:border-[#232830] pc:px-6">
          <span className="chip bg-[#eef1f7] text-[#3a4a6b] dark:bg-[#1e2533] dark:text-[#9fb0ca]">
            {boardLabel(post.board)}
          </span>
          <h1 className="mt-1.5 text-[19px] font-bold leading-snug text-[#151a21] dark:text-[#eef1f5] pc:text-[22px]">
            {post.title}
          </h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11.5px] text-[#8b95a3]">
            <span className="font-semibold text-[#3b434e] dark:text-[#c4ccd6]">{post.nickname}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.created_at}>{formatRelative(post.created_at)}</time>
            <span aria-hidden>·</span>
            <span>
              조회 <b className="font-semibold tabular-nums">{formatCount(post.view_count)}</b>
            </span>
            <span aria-hidden>·</span>
            <span>
              추천 <b className="font-semibold tabular-nums text-navy dark:text-[#8ab4ff]">{post.recommend_count}</b>
            </span>
            {post.downvote_count > 0 ? (
              <>
                <span aria-hidden>·</span>
                <span>비추 {post.downvote_count}</span>
              </>
            ) : null}
          </div>
        </header>

        <div className="min-h-[180px] whitespace-pre-wrap break-words px-4 py-6 text-[15px] leading-[1.8] text-[#262c34] dark:text-[#dbe0e6] pc:px-6">
          {post.content}
        </div>

        {post.video_url || post.deal_url || post.price_label ? (
          <div className="px-4 pb-5 pc:px-6">
            <VideoEmbed url={post.video_url} />
            <DealBox priceLabel={post.price_label} dealUrl={post.deal_url} />
          </div>
        ) : null}

        <PostInteractions
          postId={post.id}
          board={post.board}
          recommendCount={post.recommend_count}
          downvoteCount={post.downvote_count}
          reportCount={post.report_count}
        />
      </article>

      <AdSlot position="bottom" />

      <CommentSection postId={post.id} comments={comments} />

      <div className="flex items-center justify-center gap-2 pb-2">
        <Link href="/" className="btn-ghost h-9 px-5 text-[13px]">
          목록으로
        </Link>
        <Link href="/write" className="btn-primary h-9 px-5 text-[13px]">
          새 글 쓰기
        </Link>
      </div>

      <ViewCounter postId={post.id} />
    </div>
  );
}
