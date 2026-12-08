import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e4e7eb] bg-white/60 py-8 dark:border-[#252b33] dark:bg-[#12161b]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-4 text-[12px] leading-6 text-[#7a838f] dark:text-[#8b95a3] pc:flex-row pc:items-start pc:justify-between">
        <div>
          <p className="text-[13px] font-extrabold text-[#3b434e] dark:text-[#c4ccd6]">{SITE_NAME}</p>
          <p className="mt-1 max-w-[520px]">
            회원가입 없이 닉네임과 숫자 4자리 비밀번호로 참여하는 중국 정보 공개 커뮤니티입니다. 게시물은
            작성자 본인에게 책임이 있으며, 신고 누적 시 자동 블라인드됩니다.
          </p>
          <p className="mt-1 max-w-[520px] text-[11.5px] text-[#9aa3af] dark:text-[#6b7683]">
            문의·광고·제휴: {CONTACT_EMAIL} · 게시물의 제휴 링크에는 광고 고지가 표시됩니다.
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1" aria-label="푸터 메뉴">
          <Link href="/about" className="font-semibold hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
            사이트 소개·문의
          </Link>
          <Link href="/privacy" className="font-semibold hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
            개인정보처리방침
          </Link>
          <Link href="/rules" className="font-semibold hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
            이용약관·운영정책
          </Link>
          <Link href="/?board=hotdeal" className="hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
            🛒 직구·핫딜
          </Link>
          <Link href="/games" className="hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
            🎮 미니게임
          </Link>
          <Link href="/write" className="hover:text-navy hover:underline dark:hover:text-[#8ab4ff]">
            글쓰기
          </Link>
          <span className="text-[#a3abb6] dark:text-[#6b7683]">© {new Date().getFullYear()} {SITE_NAME}</span>
        </nav>
      </div>
    </footer>
  );
}
