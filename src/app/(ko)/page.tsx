import type { Metadata } from "next";
import Link from "next/link";
import { getStore } from "@/lib/store";
import {
  BOARD_DESCRIPTION,
  PAGE_SIZE,
  POTEN_THRESHOLD,
  SEARCH_MAX,
  SITE_URL,
  boardLabel,
  parseBoard,
  parseSort,
} from "@/lib/constants";
import type { BoardKey, ListResult, PostSummary } from "@/lib/types";
import PostList from "@/components/PostList";
import Pagination from "@/components/Pagination";
import Sidebar from "@/components/Sidebar";
import SortTabs from "@/components/SortTabs";
import AdSlot from "@/components/AdSlot";
import SponsorBanner from "@/components/SponsorBanner";
import ChinaWeather from "@/components/ChinaWeather";
import { getChinaWeather } from "@/lib/china-weather";
import { getExchangeRates } from "@/lib/exchange";
import { HOME_ALTERNATES } from "@/lib/i18n";

export const dynamic = "force-dynamic";

interface SearchParams {
  [key: string]: string | string[] | undefined;
}

const BOARD_KEYWORDS: Record<string, string> = {
  all: "중국 커뮤니티, 중국 여행, 중국 직구",
  poten: "중국 커뮤니티 인기글, 포텐",
  free: "중국 생활, 중국 뉴스, 재중 한국인",
  travel: "중국 여행, 중국 비자, F-6 결혼비자, 상하이 여행",
  direct: "1688 직구, 타오바오, 배대지, 사입",
  hotdeal: "중국 직구 핫딜, 알리 익스프레스, 테무, 최저가",
  finance: "중국 증시, 항셍, 상하이 종합지수, 위안화 환율",
  life: "알리페이, 위챗페이, 중국 유학, 중국 생활 Q&A",
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const board = parseBoard(params.board);
  const isDefault = board === "all";
  const name = board === "all" ? "전체 게시판" : board === "poten" ? "포텐" : boardLabel(board);
  const description =
    board === "all"
      ? "중국 여행·비자, 1688·직구·핫딜, 알리페이·위챗페이, 항셍테크 증시 정보를 나누는 공개 커뮤니티. 회원가입 없이 닉네임과 4자리 비밀번호로 참여하세요."
      : board === "poten"
        ? "차이나포텐에서 지금 가장 반응이 좋은 중국 정보 글을 모았습니다. 추천 10개 이상을 받은 인기글만 보여 줍니다."
        : BOARD_DESCRIPTION[board];

  return {
    title: isDefault ? { absolute: "차이나포텐 - 중국 여행·직구·증시 커뮤니티" } : name,
    description,
    keywords: (BOARD_KEYWORDS[board] ?? BOARD_KEYWORDS.all).split(", "),
    alternates: isDefault ? { canonical: "/", languages: HOME_ALTERNATES } : { canonical: `/?board=${board}` },
    openGraph: {
      type: "website",
      siteName: "차이나포텐",
      locale: "ko_KR",
      title: isDefault ? "차이나포텐 - 중국 여행·직구·증시 커뮤니티" : `${name} | 차이나포텐`,
      description,
    },
  };
}

function boardTitle(board: BoardKey): string {
  if (board === "all") return "전체 게시판";
  if (board === "poten") return "포텐";
  return boardLabel(board);
}

export default async function HomePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;

  const board = parseBoard(params.board);
  const sort = parseSort(params.sort);
  const q = typeof params.q === "string" ? params.q.trim().slice(0, SEARCH_MAX) : "";
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const page = Math.max(1, Math.min(1000, Number.parseInt(rawPage ?? "1", 10) || 1));

  let data: ListResult = { items: [], total: 0, page, perPage: PAGE_SIZE };
  let top: PostSummary[] = [];
  let loadError: string | null = null;

  // 중국 현지 시각·날씨 · 환율 (Open-Meteo / open.er-api.com, 30분 캐시 — 실패해도 페이지는 그대로)
  const [weather, exchange] = await Promise.all([getChinaWeather(), getExchangeRates()]);

  try {
    const store = getStore();
    const [list, poten] = await Promise.all([
      store.listPosts({ board, sort, q, page, perPage: PAGE_SIZE }),
      store.getTopPoten(5),
    ]);
    data = list;
    top = poten;
  } catch (error) {
    console.error("[home] 게시글 목록 조회 실패", error);
    loadError =
      "게시글을 불러오지 못했습니다. Supabase URL·anon 키 설정과 supabase/schema.sql 실행 여부를 확인해 주세요.";
  }

  // 사이트 대표 구조화 데이터 — 검색엔진이 사이트·운영 주체·내부 검색을 이해하게 한다(기본 목록에서만).
  const siteJsonLd =
    board === "all" && !q
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "차이나포텐",
              inLanguage: "ko",
              description:
                "중국 여행·비자, 1688·직구·핫딜, 알리페이·위챗페이, 항셍테크 증시 정보를 나누는 공개 커뮤니티.",
              potentialAction: {
                "@type": "SearchAction",
                target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?q={search_term_string}` },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "차이나포텐",
              url: SITE_URL,
            },
          ],
        }
      : null;

  return (
    <div className="grid grid-cols-1 gap-4 pc:grid-cols-[minmax(0,1fr)_288px] pc:gap-6">
      {siteJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      ) : null}
      <section className="min-w-0">
        <SponsorBanner variant="wide" />
        <ChinaWeather data={weather} variant="strip" className="mt-3" />
        {board === "all" && !q && page === 1 ? (
          <section className="card mt-3 px-4 py-3.5 text-[12.5px] leading-6 text-[#3b434e] dark:text-[#c4ccd6]">
            <h2 className="text-[13.5px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">
              차이나포텐 핵심 정보 가이드 · 여행·직구·증시 실전 체크
            </h2>
            <p className="mt-1 text-[#5f6873] dark:text-[#9aa5b2]">
              한국인 여행자·직구 셀러·투자자를 위해 2026년 최신 무비자 입국 규정, 알리페이·위챗페이 수수료 절약법,
              1688·알리익스프레스 유니패스 통관 조회, 중국 증시·환율 동향을 출처와 수치 중심으로 정리해 나눕니다.
            </p>
          </section>
        ) : null}
        <AdSlot position="top" className="mt-3" />

        <div className="card mt-3 overflow-hidden">
          <div className="flex flex-col gap-2 border-b border-[#eceff2] px-3 py-3 dark:border-[#232830] sm:flex-row sm:items-center sm:justify-between pc:px-4">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h1 className="text-[15px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">
                {board === "poten" ? "🔥 " : ""}
                {board === "hotdeal" ? "🛒 " : ""}
                {boardTitle(board)}
              </h1>
              <span className="text-[12px] text-[#8b95a3]">{data.total.toLocaleString("ko-KR")}건</span>
              {board === "poten" ? (
                <span className="text-[11.5px] text-[#8b95a3]">추천 {POTEN_THRESHOLD}개 이상 자동 승격</span>
              ) : null}
            </div>
            <SortTabs current={sort} board={board} q={q} />
          </div>

          {board !== "all" && board !== "poten" ? (
            <p className="border-b border-[#eceff2] bg-[#fafbfc] px-3 py-2 text-[11.5px] leading-5 text-[#7a838f] dark:border-[#232830] dark:bg-[#141920] dark:text-[#8b95a3] pc:px-4">
              {BOARD_DESCRIPTION[board]}
            </p>
          ) : null}

          {q ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#eceff2] bg-[#fafbfc] px-3 py-2 text-[12px] text-[#5f6873] dark:border-[#232830] dark:bg-[#141920] dark:text-[#9aa5b2] pc:px-4">
              <span>
                <b className="font-semibold text-[#2b323b] dark:text-[#dbe0e6]">‘{q}’</b> 검색 결과
              </span>
              <span className="text-[#c3c9d1] dark:text-[#4a5361]">|</span>
              <span>제목·내용에서 찾았습니다.</span>
              <Link href="/" className="ml-auto font-semibold text-navy hover:underline dark:text-[#8ab4ff]">
                검색 초기화
              </Link>
            </div>
          ) : null}

          {loadError ? (
            <div className="px-4 py-12 text-center">
              <p role="alert" className="text-[13px] font-medium text-[#c33] dark:text-[#ff9c9c]">
                {loadError}
              </p>
              <p className="mt-2 text-[12px] text-[#8b95a3]">
                환경변수가 없으면 사이트는 자동으로 데모 모드로 동작합니다.
              </p>
            </div>
          ) : (
            <PostList posts={data.items} />
          )}

          <Pagination
            page={page}
            total={data.total}
            perPage={PAGE_SIZE}
            board={board}
            sort={sort}
            q={q}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link href="/write" className="btn-primary h-10 px-5">
            ✏️ 새 글 쓰기
          </Link>
          <Link href="/?board=poten" className="btn-ghost h-10 px-4">
            🔥 포텐 둘러보기
          </Link>
          <span className="text-[11.5px] text-[#8b95a3]">
            회원가입 없이 닉네임 + 숫자 4자리 비밀번호로 바로 참여할 수 있습니다.
          </span>
        </div>

        <AdSlot position="bottom" className="mt-4" />
      </section>

      <Sidebar top={top} weather={weather} exchange={exchange} />

      <Link
        href="/write"
        className="fixed bottom-5 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-[22px] font-bold text-white shadow-lg shadow-black/25 transition hover:bg-navy-dark pc:hidden"
        aria-label="새 글 쓰기"
      >
        +
      </Link>
    </div>
  );
}
