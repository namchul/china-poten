import Link from "next/link";
import SearchForm from "./SearchForm";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-navy text-white dark:bg-[#141a2c]">
      <div className="mx-auto flex h-14 w-full max-w-[1120px] items-center gap-2 px-3 pc:gap-4 pc:px-5">
        <Link href="/" className="flex shrink-0 items-center gap-1.5" aria-label="차이나포텐 홈">
          <span aria-hidden className="text-[17px] leading-none">
            🇨🇳
          </span>
          <span className="text-[17px] font-extrabold tracking-tight pc:text-[18px]">차이나포텐</span>
        </Link>

        <div className="hidden min-w-0 flex-1 sm:block">
          <SearchForm className="max-w-[360px]" />
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <div className="flex items-center text-[12px] font-semibold">
            <Link
              href="/en"
              hrefLang="en"
              aria-label="English version"
              className="rounded px-1.5 py-1 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <span className="sm:hidden">EN</span>
              <span className="hidden sm:inline">English</span>
            </Link>
            <Link
              href="/zh"
              hrefLang="zh-Hans"
              aria-label="中文版"
              className="rounded px-1.5 py-1 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              中文
            </Link>
          </div>
          <ThemeToggle />
          <Link
            href="/games"
            aria-label="미니게임"
            className="inline-flex h-9 items-center gap-1 rounded-md border border-white/25 px-2.5 text-[13px] font-bold text-white/90 transition hover:bg-white/10"
          >
            <span aria-hidden>🎮</span>
            <span className="hidden sm:inline">게임</span>
          </Link>
          <Link
            href="/write"
            className="inline-flex h-9 items-center gap-1 rounded-md bg-white px-3 text-[13px] font-bold text-navy transition hover:bg-white/90"
          >
            <span aria-hidden>＋</span> 글쓰기
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3 pb-2 sm:hidden">
        <SearchForm />
      </div>
    </header>
  );
}
