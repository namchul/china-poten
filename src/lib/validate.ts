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
}

export interface CommentDraft {
  content: string;
  nickname: string;
  password: string;
}

export function normalizePostInput(body: Record<string, unknown>): ValidationResult<PostDraft> {
  const board = asString(body.board).trim();
  if (!["free", "travel", "direct", "finance", "life"].includes(board)) {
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

  return {
    ok: true,
    value: { board, title, content, nickname: nickname.value, password: password.value },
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
