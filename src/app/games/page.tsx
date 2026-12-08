import type { Metadata } from "next";
import Link from "next/link";
import GamesHub from "@/components/games/GamesHub";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "🎮 미니게임 — 판다 대시 · 차이나 팜",
  description:
    "인터넷이 끊겨도 플레이되는 차이나포텐 미니게임. 판다 대시 점프 러너와 3×3 농장 타이쿤 '차이나 팜'을 회원가입 없이 바로 즐기세요. 최고 점수와 밭 상태는 자동 저장됩니다.",
  keywords: ["차이나포텐 미니게임", "판다 대시", "차이나 팜", "오프라인 게임", "농장 게임", "점프 게임", "무료 미니게임"],
  alternates: { canonical: `${SITE_URL}/games` },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "🎮 차이나포텐 미니게임 — 판다 대시 · 차이나 팜",
    description: "인터넷 없이도 즐기는 판다 점프 러너와 3×3 농장 타이쿤. 회원가입 없이 바로 플레이!",
    locale: "ko_KR",
    url: `${SITE_URL}/games`,
  },
  twitter: {
    card: "summary",
    title: "🎮 차이나포텐 미니게임 — 판다 대시 · 차이나 팜",
    description: "인터넷 없이도 즐기는 판다 점프 러너와 3×3 농장 타이쿤.",
  },
};

export default function GamesPage() {
  return (
    <div className="mx-auto w-full max-w-[720px] space-y-4">
      <header className="rounded-lg border border-[#e4e7eb] bg-white px-4 py-3.5 shadow-card dark:border-[#252b33] dark:bg-[#171b21]">
        <h1 className="text-[18px] font-extrabold tracking-tight text-[#1f2328] pc:text-[20px] dark:text-[#e6e8eb]">
          🎮 미니게임
        </h1>
        <p className="mt-1 text-[12.5px] leading-5 text-[#6b7482] dark:text-[#9aa5b2]">
          잠깐 쉬어 가는 두 가지 게임. 회원가입 없이 바로 시작하고, 점수와 밭 상태는 이 기기에 자동 저장됩니다.
          <br className="hidden sm:block" />
          한 번 열어 두면 <b>인터넷이 끊겨도</b> 그대로 플레이할 수 있어요.
        </p>
      </header>

      <GamesHub />

      <section className="grid gap-2.5 sm:grid-cols-2">
        <article className="rounded-lg border border-[#e4e7eb] bg-white p-3 shadow-card dark:border-[#252b33] dark:bg-[#171b21]">
          <h2 className="text-[13px] font-extrabold text-[#3d4450] dark:text-[#c9d0da]">🐼 판다 대시</h2>
          <p className="mt-1 text-[11.5px] leading-5 text-[#6b7482] dark:text-[#9aa5b2]">
            스페이스·화면 터치로 점프하고 공중에서 한 번 더 누르면 더블 점프. 대나무는 넘고, 매달린 등불은 그냥
            달려서 통과하세요. 시간이 지날수록 빨라지고, 최고 점수는 자동 저장됩니다.
          </p>
        </article>
        <article className="rounded-lg border border-[#e4e7eb] bg-white p-3 shadow-card dark:border-[#252b33] dark:bg-[#171b21]">
          <h2 className="text-[13px] font-extrabold text-[#3d4450] dark:text-[#c9d0da]">🌾 차이나 팜</h2>
          <p className="mt-1 text-[11.5px] leading-5 text-[#6b7482] dark:text-[#9aa5b2]">
            3×3 밭에 우롱차·복숭아·죽순·리치·황금인삼을 심고 물을 주세요. 다 자라면 수확해 코인을 모으고, 비싼
            작물을 해금하거나 밭 등급을 올려 수확량을 늘립니다. 사이트를 꺼 둔 동안에도 작물은 계속 자랍니다.
          </p>
        </article>
      </section>

      <p className="text-center text-[11.5px] text-[#8b95a3] dark:text-[#7b8593]">
        게임 기록은 브라우저를 바꾸거나 방문 기록을 지우면 사라집니다.{" "}
        <Link href="/" className="font-semibold text-navy hover:underline dark:text-[#8ab4ff]">
          게시판으로 돌아가기
        </Link>
      </p>
    </div>
  );
}
