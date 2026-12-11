import Link from "next/link";
import { LOCALES, HREFLANG, dictionary, localeHomePath, type Locale } from "@/lib/i18n";

/** 다크모드 초기 클래스 적용 스크립트 (한국어 레이아웃과 같은 동작) */
export const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('cp_theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

const LANG_LABEL: Record<"ko" | Locale, string> = { ko: "한국어", en: "English", zh: "中文" };

function LanguageLinks({ locale }: { locale: Locale }) {
  const targets: { key: "ko" | Locale; href: string; hreflang: string }[] = [
    { key: "ko", href: "/", hreflang: "ko" },
    ...LOCALES.map((other) => ({ key: other, href: localeHomePath(other), hreflang: HREFLANG[other] })),
  ];

  return (
    <nav aria-label="Language" className="ml-auto flex items-center gap-1 text-[12px]">
      {targets.map((target) => {
        const active = target.key === locale;
        return (
          <Link
            key={target.key}
            href={target.href}
            hrefLang={target.hreflang}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded px-2 py-1 font-bold text-navy dark:text-[#8ab4ff]"
                : "rounded px-2 py-1 font-semibold text-[#5f6873] transition hover:bg-[#f1f3f6] hover:text-navy dark:text-[#9aa5b2] dark:hover:bg-[#1e242b] dark:hover:text-[#8ab4ff]"
            }
          >
            {LANG_LABEL[target.key]}
          </Link>
        );
      })}
    </nav>
  );
}

export function IntlHeader({ locale }: { locale: Locale }) {
  const dict = dictionary(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e7eb] bg-white/95 backdrop-blur dark:border-[#252b33] dark:bg-[#151a1f]/95">
      <div className="mx-auto flex h-14 w-full max-w-[860px] items-center gap-3 px-3 pc:px-5">
        <Link href={localeHomePath(locale)} className="flex shrink-0 items-center gap-1.5" aria-label={`${dict.siteName} ${dict.languageName}`}>
          <span aria-hidden className="text-[17px] leading-none">
            🇨🇳
          </span>
          <span className="text-[16px] font-extrabold tracking-tight text-[#1a1f27] dark:text-[#eef1f5]">China-Poten</span>
          <span className="chip bg-[#eef1f7] text-[#3a4a6b] dark:bg-[#1e2533] dark:text-[#9fb0ca]">{dict.languageName}</span>
        </Link>
        <LanguageLinks locale={locale} />
      </div>
    </header>
  );
}

export function IntlFooter({ locale }: { locale: Locale }) {
  const dict = dictionary(locale);
  return (
    <footer className="border-t border-[#e4e7eb] bg-white px-3 py-6 text-center text-[11.5px] leading-5 text-[#8b95a3] dark:border-[#252b33] dark:bg-[#151a1f] dark:text-[#7c8795]">
      <p className="mx-auto max-w-[720px]">{dict.footerNote}</p>
      <p className="mt-2">
        <Link href="/" hrefLang="ko" className="font-semibold text-[#5f6873] hover:underline dark:text-[#9aa5b2]">
          {dict.koreanSite}
        </Link>
        <span aria-hidden className="mx-1.5 text-[#c3c9d1] dark:text-[#4a5361]">
          ·
        </span>
        <Link href={localeHomePath(locale)} className="font-semibold text-[#5f6873] hover:underline dark:text-[#9aa5b2]">
          {dict.siteName} {dict.languageName}
        </Link>
      </p>
    </footer>
  );
}
