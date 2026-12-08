import type { Metadata } from "next";
import Link from "next/link";
import { BLIND_REPORT_THRESHOLD, POTEN_THRESHOLD, RULES, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "이용약관·운영정책",
  description:
    "차이나포텐 이용약관과 운영정책: 게시판 이용 규칙, 포텐 승격 기준, 신고·블라인드, 글 비밀번호, 광고·제휴 고지, 면책 안내.",
  alternates: { canonical: "/rules" },
};

export default function RulesPage() {
  return (
    <div className="mx-auto max-w-[760px] space-y-4">
      <div>
        <h1 className="text-[20px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">이용약관·운영정책</h1>
        <p className="mt-1 text-[12.5px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">
          {SITE_NAME}은 중국 여행·비자·직구·증시·생활 정보를 나누는 공개 게시판입니다. 회원가입 없이
          닉네임과 숫자 4자리 비밀번호로 참여하며, 글을 쓰거나 읽는 것으로 아래 약관과 운영정책에 동의한 것으로
          봅니다.
        </p>
        <p className="mt-1 text-[11.5px] text-[#a3abb6] dark:text-[#6b7683]">시행일 2026년 12월 9일</p>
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

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">게시물의 책임과 권리</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <li>· 게시물의 내용과 그로 인한 결과는 작성자 본인에게 책임이 있습니다. 운영자는 내용을 보증하지 않습니다.</li>
          <li>· 작성자는 자신이 쓴 글을 언제든 비밀번호로 삭제할 수 있습니다.</li>
          <li>
            · 작성자는 게시물이 사이트 화면·검색 결과·피드에 노출되는 것을 허용합니다. 운영자는 게시물을 서비스
            홍보 목적으로 인용할 수 있습니다.
          </li>
          <li>· 타인의 저작권·초상권을 침해하는 글(사진·영상·글 전문 복사)은 삭제될 수 있습니다.</li>
          <li>· 권리 침해를 당했다면 글 주소(URL)와 사유를 문의처로 보내 주세요. 확인 후 가림 또는 삭제합니다.</li>
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">금지 행위</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <li>· 욕설·비하·혐오, 특정 국가·지역·개인에 대한 공격</li>
          <li>· 개인정보(여권번호·연락처·주소·계좌)와 타인의 신상 노출</li>
          <li>· 불법 물품(밀수·위조품·의약품) 거래 및 구매 유도</li>
          <li>· 도배, 자동화 프로그램을 이용한 글·추천·신고 조작</li>
          <li>· ‘🛒 직구·핫딜’ 외 게시판의 반복적인 광고·제휴 링크 게시</li>
          <li>· 허위 사실 유포, 사기·투자 리딩(주식·코인 추천방 유도)</li>
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">광고·제휴 고지</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <li>· 사이트는 애드센스 광고와 제휴 링크로 운영비를 충당합니다.</li>
          <li>· 제휴 링크에는 ‘제휴 광고’ 표기가 붙고, 구매 시 사이트가 수수료를 받을 수 있습니다.</li>
          <li>· 제휴 링크를 올린 작성자는 본문에 광고 고지를 함께 적어야 합니다.</li>
          <li>· 가격·배송 조건은 판매처에서 바뀔 수 있으므로 결제 전 최종 금액을 확인하세요.</li>
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">서비스 변경·중단·면책</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
          <li>· 서비스는 별도 예고 없이 기능이 바뀌거나 일시 중단될 수 있습니다(서버 점검·호스팅 장애 등).</li>
          <li>· 천재지변·통신 장애 등 운영자의 통제를 벗어난 사유로 생긴 손해에 책임지지 않습니다.</li>
          <li>· 게시물을 근거로 한 거래·투자·여행 결정의 결과는 이용자 본인에게 귀속됩니다.</li>
          <li>· 약관은 필요 시 개정되며, 중요한 변경은 시행 전에 사이트에 공지합니다.</li>
        </ul>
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
