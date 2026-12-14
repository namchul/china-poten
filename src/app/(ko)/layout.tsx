import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "../globals.css";
import Header from "@/components/Header";
import BoardTabs from "@/components/BoardTabs";
import SiteFooter from "@/components/SiteFooter";
import DemoBanner from "@/components/DemoBanner";
import BgmPlayer from "@/components/BgmPlayer";
import { SITE_NAME, SITE_URL, GOOGLE_SITE_VERIFICATION, NAVER_SITE_VERIFICATION } from "@/lib/constants";
import { adsenseClient } from "@/lib/adsense";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "차이나포텐 - 중국 여행·직구·증시 커뮤니티",
    template: "%s | 차이나포텐",
  },
  description:
    "중국 여행·비자, 1688·직구, 알리페이·위챗페이, 항셍테크 증시까지. 회원가입 없이 닉네임과 숫자 4자리 비밀번호로 바로 참여하는 중국 정보 커뮤니티.",
  keywords: [
    "중국 여행",
    "중국 비자",
    "F-6 결혼비자",
    "1688 직구",
    "배대지",
    "알리페이",
    "위챗페이",
    "항셍테크",
    "중국 커뮤니티",
    "차이나포텐",
  ],
  openGraph: {
    type: "website",
    siteName: "차이나포텐",
    title: "차이나포텐 - 중국 여행·직구·증시 커뮤니티",
    description:
      "중국 여행·비자, 1688·직구, 알리페이·위챗페이, 중국 증시 정보를 나누는 공개 커뮤니티.",
    locale: "ko_KR",
  },
  // 색인 허용 + 구글이 큰 이미지 미리보기·긴 스니펫을 쓸 수 있게 한다(디스커버·뉴스 노출에 유리).
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    other: { "naver-site-verification": NAVER_SITE_VERIFICATION },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#243b6b" },
    { media: "(prefers-color-scheme: dark)", color: "#141a2c" },
  ],
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('cp_theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const adsClient = adsenseClient();
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {adsClient ? (
          <>
            <meta name="google-adsense-account" content={adsClient} />
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClient}`}
              crossOrigin="anonymous"
            />
          </>
        ) : null}
      </head>
      <body className="min-h-screen bg-[#f2f4f7] font-sans text-[#1f2328] antialiased dark:bg-[#0f1216] dark:text-[#e6e8eb]">
        <p className="sr-only">{SITE_NAME} · 중국 여행·직구·증시 커뮤니티</p>
        <Header />
        <Suspense fallback={<div className="h-11 border-b border-[#e4e7eb] bg-white dark:border-[#252b33] dark:bg-[#151a1f]" />}>
          <BoardTabs />
        </Suspense>
        <DemoBanner />
        <main className="mx-auto w-full max-w-[1120px] px-3 pb-16 pt-4 pc:px-5 pc:pt-6">{children}</main>
        <SiteFooter />
        <BgmPlayer />
      </body>
    </html>
  );
}
