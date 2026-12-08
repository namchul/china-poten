import Link from "next/link";
import { POTEN_THRESHOLD, RULES, SITE_NAME } from "@/lib/constants";
import type { PostSummary } from "@/lib/types";
import type { ChinaWeatherData } from "@/lib/china-weather";
import type { ExchangeData } from "@/lib/exchange";
import SponsorBanner from "./SponsorBanner";
import AdSlot from "./AdSlot";
import ChinaWeather from "./ChinaWeather";
import ExchangeWidget from "./ExchangeWidget";

export default function Sidebar({
  top,
  weather,
  exchange,
}: {
  top: PostSummary[];
  weather?: ChinaWeatherData;
  exchange?: ExchangeData;
}) {
  return (
    <aside className="space-y-4" aria-label="사이드바">
      {weather ? <ChinaWeather data={weather} /> : null}
      {exchange ? <ExchangeWidget data={exchange} /> : null}
      <section className="card overflow-hidden">
        <h2 className="flex items-center gap-1.5 border-b border-[#eceff2] px-4 py-3 text-[13px] font-extrabold text-[#2b323b] dark:border-[#232830] dark:text-[#dbe0e6]">
          <span aria-hidden>🔥</span> 실시간 포텐 TOP 5
        </h2>
        {top.length === 0 ? (
          <p className="px-4 py-6 text-center text-[12px] leading-5 text-[#8b95a3]">
            아직 포텐 글이 없습니다.
            <br />
            추천 {POTEN_THRESHOLD}개를 받으면 자동으로 올라옵니다.
          </p>
        ) : (
          <ol className="divide-y divide-[#f1f3f6] dark:divide-[#20262d]">
            {top.map((post, index) => (
              <li key={post.id} className="flex gap-2 px-3 py-2.5">
                <span
                  className={[
                    "w-4 shrink-0 text-center text-[13px] font-extrabold tabular-nums",
                    index < 3 ? "text-accent" : "text-[#a3abb6] dark:text-[#6b7683]",
                  ].join(" ")}
                >
                  {index + 1}
                </span>
                <Link href={`/posts/${post.id}`} className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[12.5px] leading-[1.45] text-[#2b323b] hover:underline dark:text-[#d7dce3]">
                    {post.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#8b95a3]">
                    추천 {post.recommend_count} · 댓글 {post.comment_count}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <SponsorBanner />

      <AdSlot position="sidebar" />

      <section className="card p-4">
        <h2 className="text-[13px] font-extrabold text-[#2b323b] dark:text-[#dbe0e6]">커뮤니티 이용 규칙</h2>
        <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-[#5f6873] dark:text-[#9aa5b2]">
          {RULES.slice(0, 4).map((rule) => (
            <li key={rule} className="flex gap-1.5">
              <span aria-hidden className="mt-[3px] text-[#b3bac4] dark:text-[#55606d]">
                ·
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/rules"
          className="mt-3 inline-block text-[12px] font-semibold text-navy hover:underline dark:text-[#8ab4ff]"
        >
          전체 규칙 보기 →
        </Link>
      </section>

      <section className="card p-4">
        <h2 className="text-[13px] font-extrabold text-[#2b323b] dark:text-[#dbe0e6]">{SITE_NAME} 안내</h2>
        <p className="mt-2 text-[12px] leading-relaxed text-[#5f6873] dark:text-[#9aa5b2]">
          회원가입 없이 <b className="font-semibold text-[#3b434e] dark:text-[#c4ccd6]">닉네임 + 숫자 4자리 비밀번호</b>로
          글·댓글을 남깁니다. 비밀번호를 잊으면 삭제할 수 없으니 작성 직후 내용을 따로 보관해 두세요.
        </p>
        <Link href="/write" className="btn-primary mt-3 h-9 w-full text-[13px]">
          새 글 작성하기
        </Link>
      </section>
    </aside>
  );
}
