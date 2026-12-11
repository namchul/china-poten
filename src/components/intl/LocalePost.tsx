import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/constants";
import { getStore } from "@/lib/store";
import {
  LOCALES,
  HREFLANG,
  dictionary,
  formatLocaleDate,
  getTranslation,
  localeHomePath,
  localePostPath,
  type Locale,
} from "@/lib/i18n";

const LANG_LABEL: Record<"ko" | Locale, string> = { ko: "한국어", en: "English", zh: "中文" };

/** /en/posts/[id], /zh/posts/[id] 본문. 번역이 없는 글은 404. */
export default async function LocalePost({ locale, id }: { locale: Locale; id: string }) {
  const dict = dictionary(locale);
  const translation = getTranslation(locale, id);
  if (!translation) notFound();

  // 게시일·작성자는 한국어 원문 글에서 읽는다. 조회가 실패해도 번역 본문은 보여 준다.
  let createdAt: string | null = null;
  let nickname: string | null = null;
  let boardLabel: string | null = null;
  try {
    const post = await getStore().getPost(id);
    if (post) {
      createdAt = post.created_at;
      nickname = post.nickname;
      boardLabel = dict.boards[post.board];
    }
  } catch (error) {
    console.error("[intl] 원문 글 조회 실패", error);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    inLanguage: HREFLANG[locale],
    headline: translation.title,
    description: translation.summary,
    url: `${SITE_URL}${localePostPath(locale, id)}`,
    mainEntityOfPage: `${SITE_URL}${localePostPath(locale, id)}`,
    ...(createdAt ? { datePublished: createdAt, dateModified: createdAt } : {}),
    author: { "@type": "Person", name: nickname ?? dict.siteName },
    publisher: { "@type": "Organization", name: dict.siteName, url: SITE_URL },
    isBasedOn: `${SITE_URL}/posts/${id}`,
  };

  return (
    <div className="space-y-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <Link
          href={localeHomePath(locale)}
          className="font-medium text-[#5f6873] hover:text-navy hover:underline dark:text-[#9aa5b2] dark:hover:text-[#8ab4ff]"
        >
          {dict.backToAllPosts}
        </Link>
        <div className="flex items-center gap-1">
          <Link href={`/posts/${id}`} hrefLang="ko" className="rounded px-1.5 py-0.5 font-semibold text-[#5f6873] hover:bg-[#f1f3f6] hover:text-navy dark:text-[#9aa5b2] dark:hover:bg-[#1e242b]">
            {LANG_LABEL.ko}
          </Link>
          {LOCALES.map((other) => (
            <Link
              key={other}
              href={localePostPath(other, id)}
              hrefLang={HREFLANG[other]}
              className={
                other === locale
                  ? "rounded px-1.5 py-0.5 font-bold text-navy dark:text-[#8ab4ff]"
                  : "rounded px-1.5 py-0.5 font-semibold text-[#5f6873] hover:bg-[#f1f3f6] hover:text-navy dark:text-[#9aa5b2] dark:hover:bg-[#1e242b]"
              }
            >
              {LANG_LABEL[other]}
            </Link>
          ))}
        </div>
      </div>

      <article className="card overflow-hidden">
        <header className="border-b border-[#eceff2] px-4 py-4 dark:border-[#232830] pc:px-6">
          {boardLabel ? (
            <span className="chip bg-[#eef1f7] text-[#3a4a6b] dark:bg-[#1e2533] dark:text-[#9fb0ca]">{boardLabel}</span>
          ) : null}
          <h1 className="mt-1.5 text-[19px] font-bold leading-snug text-[#151a21] dark:text-[#eef1f5] pc:text-[22px]">
            {translation.title}
          </h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11.5px] text-[#8b95a3]">
            {nickname ? <span className="font-semibold text-[#3b434e] dark:text-[#c4ccd6]">{nickname}</span> : null}
            {createdAt ? (
              <>
                <span aria-hidden>·</span>
                <time dateTime={createdAt}>{formatLocaleDate(locale, createdAt)}</time>
              </>
            ) : null}
          </div>
        </header>

        <div className="min-h-[180px] whitespace-pre-wrap break-words px-4 py-6 text-[15px] leading-[1.8] text-[#262c34] dark:text-[#dbe0e6] pc:px-6">
          {translation.body}
        </div>
      </article>

      <div className="card flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[12.5px]">
        <Link href={`/posts/${id}`} hrefLang="ko" className="font-semibold text-navy hover:underline dark:text-[#8ab4ff]">
          {dict.originalInKorean}
        </Link>
        <div className="flex items-center gap-2">
          {LOCALES.filter((other) => other !== locale).map((other) => (
            <Link
              key={other}
              href={localePostPath(other, id)}
              hrefLang={HREFLANG[other]}
              className="font-semibold text-[#5f6873] hover:underline dark:text-[#9aa5b2]"
            >
              {LANG_LABEL[other]}
            </Link>
          ))}
          <Link href={localeHomePath(locale)} className="btn-ghost h-8 px-3 text-[12px]">
            {dict.allPosts}
          </Link>
        </div>
      </div>
    </div>
  );
}
