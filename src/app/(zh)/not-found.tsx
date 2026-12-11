import Link from "next/link";

export default function ZhNotFound() {
  return (
    <div className="mx-auto flex max-w-[520px] flex-col items-center px-4 py-20 text-center">
      <span aria-hidden className="text-[36px]">
        🈳
      </span>
      <h1 className="mt-3 text-[18px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">页面不存在</h1>
      <p className="mt-2 text-[13px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">文章可能已被删除，或尚未提供中文译文。</p>
      <div className="mt-5 flex gap-2">
        <Link href="/zh" className="btn-primary h-10 px-5">
          中文译文
        </Link>
        <Link href="/" hrefLang="ko" className="btn-ghost h-10 px-5">
          韩语网站
        </Link>
      </div>
    </div>
  );
}
