import { DEAL_URL_MAX, PRICE_LABEL_MAX, VIDEO_URL_MAX } from "@/lib/constants";

export const PASSWORD_PATTERN = /^\d{4}$/;

export interface ValidationOk<T> {
  ok: true;
  value: T;
}

export interface ValidationFail {
  ok: false;
  error: string;
}

export type ValidationResult<T> = ValidationOk<T> | ValidationFail;

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function normalizeNickname(value: unknown): ValidationResult<string> {
  const nickname = asString(value).trim().replace(/\s+/g, " ");
  if (nickname.length < 1) return { ok: false, error: "닉네임을 입력해 주세요." };
  if (nickname.length > 20) return { ok: false, error: "닉네임은 20자 이내로 입력해 주세요." };
  if (/[\u0000-\u001f]/.test(nickname)) return { ok: false, error: "닉네임에 사용할 수 없는 문자가 있습니다." };
  return { ok: true, value: nickname };
}

export function normalizePassword(value: unknown): ValidationResult<string> {
  const password = asString(value).trim();
  if (!PASSWORD_PATTERN.test(password)) return { ok: false, error: "글 비밀번호는 숫자 4자리입니다." };
  return { ok: true, value: password };
}

export interface PostDraft {
  board: string;
  title: string;
  content: string;
  nickname: string;
  password: string;
  deal_url: string | null;
  price_label: string | null;
  video_url: string | null;
}

export interface CommentDraft {
  content: string;
  nickname: string;
  password: string;
}

export const POST_BOARD_KEYS = ["free", "travel", "direct", "hotdeal", "finance", "life"] as const;

/**
 * 링크 입력값 정규화. 빈 값은 null, http/https 만 허용한다.
 * (javascript:·data: 같은 스킴으로 XSS 가 되지 않도록 스킴을 못바꾼다)
 */
export function normalizeHttpUrl(
  value: unknown,
  options: { label: string; max: number },
): ValidationResult<string | null> {
  const raw = asString(value).trim();
  if (!raw) return { ok: true, value: null };
  if (raw.length > options.max) {
    return { ok: false, error: `${options.label}은(는) ${options.max}자 이내로 입력해 주세요.` };
  }
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return { ok: false, error: `${options.label} 주소 형식이 올바르지 않습니다. (http:// 또는 https://로 시작)` };
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { ok: false, error: `${options.label}은(는) http:// 또는 https:// 주소만 쓸 수 있습니다.` };
  }
  if (!parsed.hostname.includes(".")) {
    return { ok: false, error: `${options.label}에 올바른 도메인을 입력해 주세요.` };
  }
  return { ok: true, value: parsed.toString() };
}

export function normalizePriceLabel(value: unknown): ValidationResult<string | null> {
  const raw = asString(value).trim().replace(/\s+/g, " ");
  if (!raw) return { ok: true, value: null };
  if (raw.length > PRICE_LABEL_MAX) {
    return { ok: false, error: `가격 표기는 ${PRICE_LABEL_MAX}자 이내로 입력해 주세요.` };
  }
  if (/[\u0000-\u001f]/.test(raw)) return { ok: false, error: "가격 표기에 사용할 수 없는 문자가 있습니다." };
  return { ok: true, value: raw };
}

export function normalizePostInput(body: Record<string, unknown>): ValidationResult<PostDraft> {
  const board = asString(body.board).trim();
  if (!(POST_BOARD_KEYS as readonly string[]).includes(board)) {
    return { ok: false, error: "게시판을 선택해 주세요." };
  }

  const title = asString(body.title).trim();
  if (title.length < 2) return { ok: false, error: "제목은 2자 이상 입력해 주세요." };
  if (title.length > 120) return { ok: false, error: "제목은 120자 이내로 입력해 주세요." };

  const content = asString(body.content).trim();
  if (content.length < 2) return { ok: false, error: "내용을 2자 이상 입력해 주세요." };
  if (content.length > 20000) return { ok: false, error: "내용은 20,000자 이내로 입력해 주세요." };

  const nickname = normalizeNickname(body.nickname);
  if (!nickname.ok) return nickname;

  const password = normalizePassword(body.password);
  if (!password.ok) return password;

  const dealUrl = normalizeHttpUrl(body.deal_url, { label: "직구 링크", max: DEAL_URL_MAX });
  if (!dealUrl.ok) return dealUrl;

  const priceLabel = normalizePriceLabel(body.price_label);
  if (!priceLabel.ok) return priceLabel;

  const videoUrl = normalizeHttpUrl(body.video_url, { label: "동영상 링크", max: VIDEO_URL_MAX });
  if (!videoUrl.ok) return videoUrl;

  return {
    ok: true,
    value: {
      board,
      title,
      content,
      nickname: nickname.value,
      password: password.value,
      deal_url: dealUrl.value,
      price_label: priceLabel.value,
      video_url: videoUrl.value,
    },
  };
}

export function normalizeCommentInput(body: Record<string, unknown>): ValidationResult<CommentDraft> {
  const content = asString(body.content).trim();
  if (content.length < 1) return { ok: false, error: "댓글 내용을 입력해 주세요." };
  if (content.length > 2000) return { ok: false, error: "댓글은 2,000자 이내로 입력해 주세요." };

  const nickname = normalizeNickname(body.nickname);
  if (!nickname.ok) return nickname;

  const password = normalizePassword(body.password);
  if (!password.ok) return password;

  return { ok: true, value: { content, nickname: nickname.value, password: password.value } };
}

/** 글/댓글 id 형식 검증 (uuid) */
export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
