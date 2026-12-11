import Link from "next/link";

export default function EnNotFound() {
  return (
    <div className="mx-auto flex max-w-[520px] flex-col items-center px-4 py-20 text-center">
      <span aria-hidden className="text-[36px]">
        🈳
      </span>
      <h1 className="mt-3 text-[18px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">This page does not exist</h1>
      <p className="mt-2 text-[13px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">
        The post may have been removed, or it has not been translated yet.
      </p>
      <div className="mt-5 flex gap-2">
        <Link href="/en" className="btn-primary h-10 px-5">
          English posts
        </Link>
        <Link href="/" hrefLang="ko" className="btn-ghost h-10 px-5">
          Korean site
        </Link>
      </div>
    </div>
  );
}
