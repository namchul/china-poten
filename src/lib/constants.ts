import type { BoardKey, PostBoard, SortKey } from "@/lib/types";

export const SITE_NAME = "차이나포텐";
export const SITE_TAGLINE = "중국 여행·직구·증시, 한국인이 모이는 중국 커뮤니티";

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
  { key: "finance", label: "증시·경제" },
  { key: "life", label: "생활·Q&A" },
];

/** 글쓰기 화면에서 고를 수 있는 게시판 (포텐/전체는 자동 분류이므로 제외) */
export const POST_BOARDS: { key: PostBoard; label: string }[] = [
  { key: "free", label: "자유" },
  { key: "travel", label: "여행·비자" },
  { key: "direct", label: "1688·직구" },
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
  finance: "증시·경제",
  life: "생활·Q&A",
};

export const RULES: string[] = [
  "서로 존중하는 말투로 대화합니다. 욕설·비하·지역/국가 혐오 표현은 예고 없이 블라인드됩니다.",
  "중국 현지 정보(비자·직구·결제·증시)는 확인 시점과 출처를 함께 적어 주세요. 추측은 '추측'이라고 밝힙니다.",
  "광고·홍보·제휴 링크는 '자유' 게시판에도 반복 게시할 수 없습니다. 배대지·업체 홍보는 신고 대상입니다.",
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
