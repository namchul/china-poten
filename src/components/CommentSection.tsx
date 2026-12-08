"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import PasswordDialog from "./PasswordDialog";
import { formatShortDateTime } from "@/lib/format";
import { loadNickname, saveNickname } from "@/lib/client-token";
import type { Comment } from "@/lib/types";

interface Props {
  postId: string;
  comments: Comment[];
}

export default function CommentSection({ postId, comments }: Props) {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Comment | null>(null);

  useEffect(() => {
    setNickname(loadNickname());
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ postId, content, nickname, password }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!data.ok) {
        setError(data.error ?? "댓글을 등록하지 못했습니다.");
        return;
      }
      saveNickname(nickname.trim());
      setContent("");
      setPassword("");
      router.refresh();
    } catch {
      setError("네트워크 오류로 등록하지 못했습니다.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteComment(inputPassword: string): Promise<{ ok: boolean; error?: string }> {
    if (!deleteTarget) return { ok: false, error: "삭제할 댓글을 찾을 수 없습니다." };
    try {
      const response = await fetch(`/api/comments/${deleteTarget.id}`, {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password: inputPassword }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!data.ok) return { ok: false, error: data.error ?? "삭제하지 못했습니다." };
      setDeleteTarget(null);
      router.refresh();
      return { ok: true };
    } catch {
      return { ok: false, error: "네트워크 오류로 삭제하지 못했습니다." };
    }
  }

  return (
    <section className="card overflow-hidden" aria-label="댓글">
      <h2 className="flex items-center gap-1.5 border-b border-[#eceff2] px-4 py-3 text-[13px] font-extrabold text-[#2b323b] dark:border-[#232830] dark:text-[#dbe0e6] pc:px-6">
        댓글 <span className="text-accent">{comments.length}</span>
      </h2>

      {comments.length === 0 ? (
        <p className="px-4 py-8 text-center text-[12px] text-[#8b95a3] pc:px-6">
          아직 댓글이 없습니다. 첫 댓글을 남겨 보세요.
        </p>
      ) : (
        <ul className="divide-y divide-[#f1f3f6] dark:divide-[#20262d]">
          {comments.map((comment) => (
            <li key={comment.id} className="px-4 py-3 pc:px-6">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-1.5 text-[11.5px] text-[#8b95a3]">
                    <span className="font-semibold text-[#3b434e] dark:text-[#c4ccd6]">{comment.nickname}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={comment.created_at}>{formatShortDateTime(comment.created_at)}</time>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap break-words text-[13.5px] leading-6 text-[#262c34] dark:text-[#dbe0e6]">
                    {comment.content}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(comment)}
                  className="shrink-0 rounded px-1.5 py-1 text-[11px] text-[#a3abb6] transition hover:bg-[#f2f4f7] hover:text-[#7a838f] dark:hover:bg-[#1e242b]"
                  aria-label={`${comment.nickname}님의 댓글 삭제`}
                >
                  삭제
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="border-t border-[#eceff2] bg-[#fafbfc] px-4 py-4 dark:border-[#232830] dark:bg-[#141920] pc:px-6">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            placeholder="닉네임"
            maxLength={20}
            aria-label="닉네임"
            required
            className="input sm:w-[150px]"
          />
          <input
            type="password"
            inputMode="numeric"
            value={password}
            onChange={(event) => setPassword(event.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="비밀번호 4자리"
            maxLength={4}
            aria-label="댓글 비밀번호 숫자 4자리"
            required
            className="input sm:w-[150px]"
          />
          <span className="hidden sm:block sm:flex-1" />
          <p className="text-[11px] leading-4 text-[#9aa3af] sm:hidden">
            댓글 삭제에 쓰이는 숫자 4자리 비밀번호입니다. (회원가입 없음)
          </p>
        </div>

        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="댓글을 입력하세요. 서로 존중하는 말투로 남겨 주세요."
          aria-label="댓글 내용"
          required
          className="input mt-2 resize-y leading-6"
        />

        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-[11px] text-[#9aa3af]">
            {content.length.toLocaleString("ko-KR")} / 2,000자 · 댓글 삭제에 비밀번호가 필요합니다.
          </p>
          <button type="submit" disabled={busy} className="btn-primary h-9 px-4 text-[13px]">
            {busy ? "등록 중…" : "댓글 등록"}
          </button>
        </div>

        {error ? (
          <p role="alert" className="mt-2 text-[12px] font-medium text-[#d14343] dark:text-[#ff8f8f]">
            {error}
          </p>
        ) : null}
      </form>

      <PasswordDialog
        open={deleteTarget !== null}
        title="댓글 삭제"
        description="댓글을 작성할 때 입력한 숫자 4자리 비밀번호를 입력해 주세요."
        confirmLabel="삭제"
        onClose={() => setDeleteTarget(null)}
        onSubmit={deleteComment}
      />
    </section>
  );
}
