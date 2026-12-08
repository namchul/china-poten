import type { Metadata } from "next";
import Link from "next/link";
import { BOARD_TABS, CONTACT_EMAIL, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "사이트 소개·문의",
  description:
    "차이나포텐은 중국 여행·비자·직구·증시 정보를 나누는 공개 커뮤니티입니다. 운영 방식, 게시판 소개, 광고·제휴 및 문의처를 안내합니다.",
  alternates: { canonical: "/about" },
};

const BOARDS = [
  { name: "🔥 포텐", desc: "추천 10개 이상을 받은 글이 자동으로 모이는 인기 탭" },
  { name: "자유", desc: "중국 생활·문화·뉴스, 가벼운 이야기" },
  { name: "여행·비자", desc: "여행 후기, F-6·관광·비즈니스 비자 준비" },
  { name: "1688·직구", desc: "사입·검수·배송, 배대지 이용기" },
  { name: "🛒 직구·핫딜", desc: "알리·테무·쿠팡 핫딜, 제휴 링크와 가격 표기" },
  { name: "증시·경제", desc: "상하이·선전·항셍 지수, 위안화 환율" },
  { name: "생활·Q&A", desc: "알리페이·위챗페이, 유학·이주, 현지 생활 질문" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[760px] space-y-4">
      <div>
        <h1 className="text-[20px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">
          {SITE_NAME} 소개
        </h1>
        <p className="mt-1 text-[12.5px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">{SITE_TAGLINE}</p>
      </div>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">무엇을 하는 곳인가요</h2>
        <div className="mt-2.5 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <p>
            {SITE_NAME}은 중국 여행·비자, 직구(1688·타오바오·알리·테무), 알리페이·위챗페이 결제, 중국 증시까지
            실제로 부딪히는 문제를 한국어로 나누는 공개 게시판입니다.
          </p>
          <p>
            회원가입·실명 인증이 없습니다. 닉네임과 숫자 4자리 비밀번호만 정하면 바로 글을 쓸 수 있고, 같은
            비밀번호로 나중에 직접 삭제할 수 있습니다. 추천 10개를 받은 글은 ‘포텐’ 탭에 자동으로 올라가고, 신고가
            5회 쌓인 글은 검토 전 자동으로 가려집니다.
          </p>
          <p className="text-[12px] text-[#8b95a3]">
            운영: 개인이 직접 운영하는 비영리 커뮤니티입니다. 광고·제휴 수익은 서버·도메인 비용에 사용합니다.
          </p>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">게시판</h2>
        <ul className="mt-3 divide-y divide-[#f1f3f6] dark:divide-[#20262d]">
          {BOARDS.map((board) => (
            <li key={board.name} className="flex gap-3 py-2 text-[12.5px] leading-6">
              <span className="w-[100px] shrink-0 font-semibold text-[#3b434e] dark:text-[#c4ccd6]">{board.name}</span>
              <span className="text-[#7a838f] dark:text-[#8b95a3]">{board.desc}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11.5px] text-[#a3abb6] dark:text-[#6b7683]">
          게시판 탭 {BOARD_TABS.length}개 · 글은 게시 즉시 공개됩니다.
        </p>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">정보의 신뢰성</h2>
        <div className="mt-2.5 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <p>
            모든 글은 이용자가 직접 작성합니다. 비자 요건·관세·환율·주가처럼 바뀌는 정보는 작성 시점의 내용이므로,
            반드시 공식 기관(주중국 대한민국 대사관, 관세청, 각 거래소)의 최신 안내를 함께 확인하세요.
          </p>
          <p>운영자는 게시물의 정확성을 보증하지 않으며, 이를 근거로 한 결정의 결과에 책임지지 않습니다.</p>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">광고·제휴 고지</h2>
        <div className="mt-2.5 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <p>
            사이트는 구글 애드센스 광고와 제휴(어필리에이트) 링크로 운영비를 충당합니다. 제휴 링크로 구매가
            이루어지면 사이트가 판매처로부터 일정 수수료를 받을 수 있으며, 이는 이용자가 지불하는 금액에 영향을 주지
            않습니다.
          </p>
          <p>
            제휴 링크에는 <b className="font-semibold">‘제휴 광고’</b> 표기와 광고 고지를 붙입니다. 광고주가 게시물
            내용을 결정하지 않으며, 광고성 글은 ‘🛒 직구·핫딜’ 게시판에만 올릴 수 있습니다.
          </p>
        </div>
      </section>

      <section id="contact" className="card scroll-mt-24 p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">문의</h2>
        <div className="mt-2.5 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <p>
            오류 신고, 게시물 삭제 요청(권리 침해), 광고·제휴 문의는 아래 주소로 보내 주세요. 게시물 삭제 요청 시
            글 주소(URL)와 사유를 함께 적어 주시면 빠릅니다.
          </p>
          <p>
            이메일:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-navy underline dark:text-[#8ab4ff]"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-[12px] text-[#8b95a3]">
            주소: {SITE_URL} · 운영 시간: 평일 기준 3영업일 이내 회신
          </p>
        </div>
      </section>

      <div className="flex justify-center gap-2 pb-2">
        <Link href="/" className="btn-ghost h-9 px-5 text-[13px]">
          게시판으로
        </Link>
        <Link href="/privacy" className="btn-ghost h-9 px-5 text-[13px]">
          개인정보처리방침
        </Link>
        <Link href="/write" className="btn-primary h-9 px-5 text-[13px]">
          글쓰기
        </Link>
      </div>
    </div>
  );
}
