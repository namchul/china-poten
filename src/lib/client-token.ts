const TOKEN_KEY = "cp_voter_token";
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;

function generate(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID().replace(/-/g, "");
    }
  } catch {
    /* fall through */
  }
  return `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
}

/**
 * 추천/신고 중복 방지용 익명 토큰 (브라우저당 1개).
 * 실제 차단은 DB의 unique(post_id, voter_token) 제약이 담당하고,
 * 이 값은 그 키로만 쓰인다. 개인 식별 정보는 담지 않는다.
 */
export function getVoterToken(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(TOKEN_KEY);
    if (existing && TOKEN_PATTERN.test(existing)) return existing;
    const created = generate();
    window.localStorage.setItem(TOKEN_KEY, created);
    return created;
  } catch {
    return generate();
  }
}

const NICKNAME_KEY = "cp_nickname";

export function loadNickname(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(NICKNAME_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveNickname(nickname: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(NICKNAME_KEY, nickname);
  } catch {
    /* 저장 실패는 무시 */
  }
}
