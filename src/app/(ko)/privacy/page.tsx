import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "차이나포텐이 수집하는 정보, 쿠키·로컬스토리지 사용, 구글 애드센스 광고 쿠키, 보유 기간, 이용자 권리와 문의처를 안내합니다.",
  alternates: { canonical: "/privacy" },
};

const EFFECTIVE_DATE = "2026년 12월 9일";
const REVISED_DATE = "2026년 12월 9일";

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="card scroll-mt-24 p-5">
      <h2 className="text-[14px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">{title}</h2>
      <div className="mt-2.5 space-y-2 text-[13px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">{children}</div>
    </section>
  );
}

function Table({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-[12.5px]">
        <tbody>
          {rows.map(([left, right]) => (
            <tr key={left} className="border-t border-[#eceff2] align-top dark:border-[#232830]">
              <th className="w-[150px] bg-[#fafbfc] px-3 py-2 text-left font-semibold text-[#3b434e] dark:bg-[#141920] dark:text-[#c4ccd6]">
                {left}
              </th>
              <td className="px-3 py-2 text-[#5f6873] dark:text-[#9aa5b2]">{right}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[760px] space-y-4">
      <div>
        <h1 className="text-[20px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">개인정보처리방침</h1>
        <p className="mt-1 text-[12.5px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">
          {SITE_NAME}({SITE_URL})은 회원가입 없이 이용하는 공개 커뮤니티입니다. 이 방침은 사이트가 어떤 정보를
          어떤 목적으로 다루고, 이용자가 무엇을 선택할 수 있는지 설명합니다.
        </p>
        <p className="mt-1 text-[11.5px] text-[#a3abb6] dark:text-[#6b7683]">
          시행일 {EFFECTIVE_DATE} · 최종 개정 {REVISED_DATE}
        </p>
      </div>

      <Section title="1. 수집하는 개인정보 항목">
        <p>서비스는 회원가입·실명 확인 없이 운영되며, 아래 정보만 처리합니다.</p>
        <Table
          rows={[
            ["게시글·댓글 작성", "닉네임(이용자가 직접 입력, 최대 20자), 글 비밀번호(4자리, 단방향 해시로만 저장)"],
            ["게시글 내용", "제목·본문·첨부한 링크(직구 링크, 동영상 URL)·가격 표기"],
            ["자동 수집", "접속 IP, 브라우저·기기 정보, 접속 일시, 요청 경로(서버 로그·남용 방지용)"],
            ["추천·신고 중복 방지", "브라우저에 무작위로 만든 익명 토큰(개인 식별 정보 없음, 최대 64자)"],
            ["쿠키·로컬스토리지", "다크모드 설정, 최근 닉네임, 익명 토큰. 광고(애드센스) 사용 시 제3자 쿠키"],
          ]}
        />
        <p className="text-[12px] text-[#8b95a3]">
          주민등록번호·여권번호·연락처·주소 등 민감한 정보는 수집하지 않으며, 게시글에 올리지 않도록 운영정책으로
          안내합니다.
        </p>
      </Section>

      <Section title="2. 이용 목적">
        <ul className="list-disc space-y-1 pl-4">
          <li>게시글·댓글 게시, 작성자 확인(비밀번호 검증) 및 삭제</li>
          <li>추천·신고 중복 방지와 자동 블라인드 처리</li>
          <li>도배·어뷰징·비정상 접근 차단(레이트 리밋·로그 분석)</li>
          <li>광고 게재 및 광고 성과 측정(애드센스 도입 시)</li>
          <li>서비스 장애 대응과 통계적 이용 현황 파악</li>
        </ul>
      </Section>

      <Section title="3. 보유 기간과 파기">
        <ul className="list-disc space-y-1 pl-4">
          <li>게시글·댓글: 이용자가 삭제하거나 운영정책에 따라 블라인드·삭제될 때까지 보관합니다.</li>
          <li>서버 접속 로그: 호스팅 사업자(Vercel)의 보관 정책에 따르며, 통상 수일 내 자동 삭제됩니다.</li>
          <li>익명 토큰·설정값: 이용자가 브라우저 저장소를 지우면 즉시 사라집니다.</li>
          <li>보유 목적이 달성된 정보는 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제합니다.</li>
        </ul>
      </Section>

      <Section title="4. 제3자 제공 및 처리 위탁">
        <p>이용자의 개인정보를 판매하거나 마케팅 목적으로 제3자에게 제공하지 않습니다. 서비스 운영을 위해 아래에 처리를 위탁합니다.</p>
        <Table
          rows={[
            ["Supabase, Inc.", "데이터베이스(게시글·댓글·추천·신고) 보관 — 대한민국 서울 리전"],
            ["Vercel, Inc.", "웹 호스팅·CDN, 접속 로그 처리"],
            ["Google LLC", "애드센스 광고 게재·측정(도입 시). 제3자 쿠키 사용"],
          ]}
        />
      </Section>

      <Section id="ads" title="5. 광고(구글 애드센스)와 쿠키">
        <p>
          사이트에는 구글 애드센스 광고가 게재될 수 있습니다. 구글을 포함한 제3자 광고 사업자는 쿠키를 사용해
          이용자의 이전 방문 기록에 기반한 맞춤형 광고를 표시할 수 있습니다.
        </p>
        <ul className="list-disc space-y-1 pl-4">
          <li>
            구글의 광고 쿠키 사용에 대한 자세한 내용과 맞춤형 광고 중단은{" "}
            <a
              href="https://policies.google.com/technologies/ads?hl=ko"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline dark:text-[#8ab4ff]"
            >
              Google 광고 정책
            </a>
            에서 확인할 수 있습니다.
          </li>
          <li>
            맞춤형 광고를 끄려면{" "}
            <a
              href="https://adssettings.google.com/authenticated?hl=ko"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline dark:text-[#8ab4ff]"
            >
              Google 광고 설정
            </a>
            에서 설정할 수 있습니다.
          </li>
          <li>브라우저 설정에서 쿠키를 차단해도 게시판 글 읽기·쓰기는 그대로 이용할 수 있습니다.</li>
          <li>
            사이트가 직접 운영하는 제휴 링크(직구·핫딜, 여행 필수템 배너)는 클릭 시 해당 판매처로 이동하며,
            판매처의 개인정보 처리방침이 적용됩니다.
          </li>
        </ul>
      </Section>

      <Section title="6. 이용자의 권리">
        <ul className="list-disc space-y-1 pl-4">
          <li>본인이 작성한 글·댓글은 글 비밀번호로 직접 삭제할 수 있습니다.</li>
          <li>비밀번호를 잊은 경우 작성자 확인이 불가능해 삭제를 대신 처리하지 않습니다.</li>
          <li>개인정보 관련 문의·열람·삭제 요청은 아래 문의처로 보내 주시면 확인 후 처리합니다.</li>
          <li>브라우저의 쿠키·로컬스토리지 삭제로 저장된 설정과 익명 토큰을 언제든 없앨 수 있습니다.</li>
        </ul>
      </Section>

      <Section title="7. 아동의 개인정보">
        <p>
          만 14세 미만 아동을 대상으로 하는 서비스가 아니며, 아동의 개인정보를 의도적으로 수집하지 않습니다. 보호자가
          아동의 정보가 게시된 것을 발견하면 문의처로 알려 주시면 즉시 조치합니다.
        </p>
      </Section>

      <Section id="contact" title="8. 문의처">
        <p>
          개인정보 보호 관련 문의: <b className="font-semibold">{CONTACT_EMAIL}</b>
          <br />
          광고·제휴 문의도 같은 주소로 받습니다. 접수 후 3영업일 이내에 답변드리는 것을 원칙으로 합니다.
        </p>
      </Section>

      <Section title="9. 방침의 변경">
        <p>
          법령이나 서비스 내용이 바뀌면 이 페이지에 개정 내용과 시행일을 게시합니다. 중요한 변경(수집 항목 추가,
          제3자 제공 등)은 시행 7일 전부터 사이트 공지로 알립니다.
        </p>
      </Section>

      <div className="flex justify-center gap-2 pb-2">
        <Link href="/rules" className="btn-ghost h-9 px-5 text-[13px]">
          이용약관·운영정책
        </Link>
        <Link href="/about" className="btn-primary h-9 px-5 text-[13px]">
          사이트 소개
        </Link>
      </div>
    </div>
  );
}
