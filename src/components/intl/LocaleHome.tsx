import Link from "next/link";
import { getStore } from "@/lib/store";
import { dictionary, formatLocaleDate, getTranslation, localeHomePath, localePostPath, type Locale } from "@/lib/i18n";
import type { PostBoard } from "@/lib/types";

interface Row {
  id: string;
  title: string;
  summary: string;
  createdAt: string;
  board: PostBoard;
}

/** /en, /zh 홈. 번역이 있는 글만 최신순으로 보여 준다. */
export default async function LocaleHome({ locale }: { locale: Locale }) {
  const dict = dictionary(locale);

  let rows: Row[] = [];
  try {
    const { items } = await getStore().listPosts({ board: "all", sort: "latest", q: "", page: 1, perPage: 500 });
    rows = items.flatMap((post) => {
      const translation = getTranslation(locale, post.id);
      if (!translation) return [];
      return [
        {
          id: post.id,
          title: translation.title,
          summary: translation.summary,
          createdAt: post.created_at,
          board: post.board,
        },
      ];
    });
  } catch (error) {
    console.error("[intl] 번역 글 목록 조회 실패", error);
  }

  return (
    <div className="space-y-4">
      <section className="card px-4 py-5 pc:px-6 pc:py-6">
        <p className="chip bg-[#eef1f7] text-[#3a4a6b] dark:bg-[#1e2533] dark:text-[#9fb0ca]">{dict.siteName}</p>
        <h1 className="mt-2 text-[20px] font-extrabold leading-snug text-[#151a21] dark:text-[#eef1f5] pc:text-[24px]">
          {dict.tagline}
        </h1>
        <p className="mt-2.5 text-[13.5px] leading-[1.75] text-[#4a515b] dark:text-[#c2c9d2]">{dict.intro}</p>
        <p className="mt-3 border-t border-[#eceff2] pt-3 text-[12px] leading-5 text-[#8b95a3] dark:border-[#232830] dark:text-[#8b95a3]">
          {dict.translationNote}
        </p>
      </section>

      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <h2 className="text-[15px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">{dict.allPosts}</h2>
        <span className="text-[12px] text-[#8b95a3]">{dict.postCount(rows.length)}</span>
      </div>

      {rows.length === 0 ? (
        <p className="card px-4 py-10 text-center text-[13px] text-[#8b95a3] dark:text-[#8b95a3]">{dict.noteEmpty}</p>
      ) : (
        <div className="space-y-2.5">
          {rows.map((row) => (
            <article key={row.id} className="card overflow-hidden px-4 py-3.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="chip bg-[#eef1f7] text-[#3a4a6b] dark:bg-[#1e2533] dark:text-[#9fb0ca]">
                  {dict.boards[row.board]}
                </span>
                <time dateTime={row.createdAt} className="text-[11.5px] text-[#a3abb6] dark:text-[#6b7683]">
                  {formatLocaleDate(locale, row.createdAt)}
                </time>
              </div>
              <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-[#151a21] dark:text-[#eef1f5]">
                <Link href={localePostPath(locale, row.id)} className="hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
                  {row.title}
                </Link>
              </h3>
              <p className="mt-1 text-[13px] leading-6 text-[#5f6873] dark:text-[#9aa5b2]">{row.summary}</p>
            </article>
          ))}
        </div>
      )}

      <p className="pt-1 text-center text-[12px]">
        <Link href="/" hrefLang="ko" className="font-semibold text-navy hover:underline dark:text-[#8ab4ff]">
          ← {dict.koreanSite}
        </Link>
        <span aria-hidden className="mx-1.5 text-[#c3c9d1] dark:text-[#4a5361]">
          ·
        </span>
        <Link href={localeHomePath(locale)} className="font-semibold text-[#5f6873] hover:underline dark:text-[#9aa5b2]">
          {dict.siteName} {dict.languageName}
        </Link>
      </p>
    </div>
  );
}
