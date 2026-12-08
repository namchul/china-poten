import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[520px] flex-col items-center px-4 py-20 text-center">
      <span aria-hidden className="text-[36px]">
        🈳
      </span>
      <h1 className="mt-3 text-[18px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">
        글을 찾을 수 없습니다
      </h1>
      <p className="mt-2 text-[13px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">
        삭제되었거나, 신고 누적으로 블라인드 처리된 게시글일 수 있습니다.
        <br />
        주소가 정확한지 확인하거나 게시판 목록으로 돌아가 주세요.
      </p>
      <div className="mt-5 flex gap-2">
        <Link href="/" className="btn-primary h-10 px-5">
          전체 게시판
        </Link>
        <Link href="/?board=poten" className="btn-ghost h-10 px-5">
          🔥 포텐
        </Link>
      </div>
    </div>
  );
}
