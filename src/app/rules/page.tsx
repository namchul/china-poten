import type { Metadata } from "next";
import Link from "next/link";
import { BLIND_REPORT_THRESHOLD, POTEN_THRESHOLD, RULES, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "이용 규칙",
  description: "차이나포텐 커뮤니티 이용 규칙, 포텐 승격 기준, 신고·블라인드 정책, 글 비밀번호 안내.",
};

export default function RulesPage() {
  return (
    <div className="mx-auto max-w-[760px] space-y-4">
      <div>
        <h1 className="text-[20px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">커뮤니티 이용 규칙</h1>
        <p className="mt-1 text-[12.5px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">
          {SITE_NAME}은 중국 여행·비자·직구·증시·생활 정보를 나누는 공개 게시판입니다. 회원가입 없이
          닉네임과 숫자 4자리 비밀번호로 참여하며, 아래 규칙에 동의한 것으로 봅니다.
        </p>
      </div>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">기본 규칙</h2>
        <ol className="mt-3 space-y-2.5">
          {RULES.map((rule, index) => (
            <li key={rule} className="flex gap-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef1f7] text-[11px] font-bold text-navy dark:bg-[#1e2533] dark:text-[#9fb0ca]">
                {index + 1}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">포텐 · 신고 정책</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <li>
            · 추천 <b className="font-semibold">{POTEN_THRESHOLD}개</b> 이상을 받은 글은 ‘🔥 포텐’ 탭과 사이드바
            ‘실시간 포텐 TOP 5’에 자동으로 노출됩니다.
          </li>
          <li>
            · 신고는 브라우저당 글 1회만 가능하며, <b className="font-semibold">{BLIND_REPORT_THRESHOLD}회</b>{" "}
            누적되면 자동으로 블라인드(비공개) 처리됩니다.
          </li>
          <li>· 블라인드된 글은 목록·상세·검색 어디에서도 보이지 않으며, 운영자 검토 후 복구 또는 삭제됩니다.</li>
          <li>· 허위·보복성 신고가 반복되면 해당 브라우저의 신고가 제한될 수 있습니다.</li>
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">글 비밀번호 안내</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <li>· 글·댓글 작성 시 숫자 4자리 비밀번호를 직접 정합니다. 이 비밀번호로 나중에 삭제할 수 있습니다.</li>
          <li>· 비밀번호는 해시로 저장되며 원문은 어디에도 남지 않습니다.</li>
          <li>· 비밀번호를 잊으면 작성자 확인이 불가능해 삭제·수정을 도와드릴 수 없습니다.</li>
          <li>· 중요한 글은 작성 직후 내용을 따로 보관해 두세요.</li>
        </ul>
      </section>

      <div className="flex justify-center gap-2 pb-2">
        <Link href="/" className="btn-ghost h-9 px-5 text-[13px]">
          게시판으로
        </Link>
        <Link href="/write" className="btn-primary h-9 px-5 text-[13px]">
          글쓰기
        </Link>
      </div>
    </div>
  );
}
