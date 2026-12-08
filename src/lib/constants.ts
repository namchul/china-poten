import type { BoardKey, PostBoard, SortKey } from "@/lib/types";

export const SITE_NAME = "차이나포텐";
export const SITE_TAGLINE = "중국 여행·직구·증시, 한국인이 모이는 중국 커뮤니티";

/**
 * 사이트의 절대 주소. sitemap·robots·canonical·OG 링크에 쓴다.
 * 도메인이 바뀌면 Vercel 환경변수 NEXT_PUBLIC_SITE_URL 만 바꾸면 된다.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://china-poten.vercel.app").replace(/\/$/, "");

/**
 * 구글 서치콘솔 소유 확인 코드 (meta name="google-site-verification").
 * 검색엔진 등록 때 발급받은 값. 환경변수로 덮어쓸 수 있다.
 */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "vYeek62odt5M8ZGczzviTpFHZ9-liFlVE-Rt9IMaAqU";

/**
 * 네이버 서치어드바이저 소유 확인 코드 (meta name="naver-site-verification").
 */
export const NAVER_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ?? "df5d01d0c93adde3a7dbe841f7f73f00dd915385";

/** 문의·광고·제휴 연락처 (about 페이지와 푸터에 노출) */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "chlskacjf102@naver.com";

/** 추천 이 개수 이상이면 '포텐' 탭에 자동 승격된다. */
export const POTEN_THRESHOLD = 10;

/** 이 횟수 이상 신고되면 자동 블라인드 처리된다. */
export const BLIND_REPORT_THRESHOLD = 5;

export const PAGE_SIZE = 20;

export const NICKNAME_MAX = 20;
export const TITLE_MAX = 120;
export const CONTENT_MAX = 20000;
export const COMMENT_MAX = 2000;
export const SEARCH_MAX = 50;

/** 직구 링크·동영상 링크의 최대 길이 */
export const DEAL_URL_MAX = 500;
export const VIDEO_URL_MAX = 500;
/** 가격 표기("12,900원 · 무료배송") 최대 길이 */
export const PRICE_LABEL_MAX = 60;

export interface BoardTab {
  key: BoardKey;
  label: string;
  icon?: string;
}

export const BOARD_TABS: BoardTab[] = [
  { key: "poten", label: "포텐", icon: "🔥" },
  { key: "all", label: "전체" },
  { key: "free", label: "자유" },
  { key: "travel", label: "여행·비자" },
  { key: "direct", label: "1688·직구" },
  { key: "hotdeal", label: "직구·핫딜", icon: "🛒" },
  { key: "finance", label: "증시·경제" },
  { key: "life", label: "생활·Q&A" },
];

/** 글쓰기 화면에서 고를 수 있는 게시판 (포텐/전체는 자동 분류이므로 제외) */
export const POST_BOARDS: { key: PostBoard; label: string }[] = [
  { key: "free", label: "자유" },
  { key: "travel", label: "여행·비자" },
  { key: "direct", label: "1688·직구" },
  { key: "hotdeal", label: "직구·핫딜" },
  { key: "finance", label: "증시·경제" },
  { key: "life", label: "생활·Q&A" },
];

export const SORT_TABS: { key: SortKey; label: string }[] = [
  { key: "latest", label: "최신순" },
  { key: "recommend", label: "추천순" },
  { key: "comments", label: "댓글순" },
];

export const BOARD_LABEL: Record<PostBoard, string> = {
  free: "자유",
  travel: "여행·비자",
  direct: "1688·직구",
  hotdeal: "직구·핫딜",
  finance: "증시·경제",
  life: "생활·Q&A",
};

/** 게시판별 한 줄 소개 (목록 상단 안내문) */
export const BOARD_DESCRIPTION: Record<PostBoard, string> = {
  free: "중국 생활·문화·뉴스 무엇이든 자유롭게 이야기하는 곳입니다.",
  travel: "중국 여행 후기, 비자(F-6·관광·비즈니스) 준비, 현지 교통·숙소 정보를 나눕니다.",
  direct: "1688·타오바오 사입, 검수·배송, 배대지 이용 후기를 나눕니다.",
  hotdeal: "알리·테무·쿠팡 등 중국 직구 핫딜을 올리는 게시판입니다. 제휴 링크에는 광고 고지를 붙입니다.",
  finance: "중국 증시(상하이·선전·항셍), 위안화 환율, 관련 경제 지표를 이야기합니다.",
  life: "알리페이·위챗페이, 유학·이주, 현지 생활 질문과 답변을 나눕니다.",
};

export const RULES: string[] = [
  "서로 존중하는 말투로 대화합니다. 욕설·비하·지역/국가 혐오 표현은 예고 없이 블라인드됩니다.",
  "중국 현지 정보(비자·직구·결제·증시)는 확인 시점과 출처를 함께 적어 주세요. 추측은 '추측'이라고 밝힙니다.",
  "광고·홍보·제휴 링크는 '🛒 직구·핫딜' 게시판에서만 올릴 수 있고, 제휴 링크에는 광고 고지를 함께 적어야 합니다. 다른 게시판의 반복 홍보는 신고 대상입니다.",
  "개인정보(여권번호, 주민번호, 연락처, 주소)와 타인의 신상은 절대 올리지 않습니다.",
  "신고 " + BLIND_REPORT_THRESHOLD + "회 이상 누적된 글은 자동으로 블라인드되며, 운영자 검토 후 복구 또는 삭제됩니다.",
  "글 비밀번호(숫자 4자리)를 잊으면 수정·삭제가 불가능합니다. 중요한 글은 작성 직후 내용을 따로 보관하세요.",
];

export function boardLabel(board: PostBoard): string {
  return BOARD_LABEL[board] ?? board;
}

export function parseBoard(value: string | string[] | undefined): BoardKey {
  const raw = Array.isArray(value) ? value[0] : value;
  const found = BOARD_TABS.find((tab) => tab.key === raw);
  return found ? found.key : "all";
}

export function parseSort(value: string | string[] | undefined): SortKey {
  const raw = Array.isArray(value) ? value[0] : value;
  const found = SORT_TABS.find((tab) => tab.key === raw);
  return found ? found.key : "latest";
}
