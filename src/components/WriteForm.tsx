"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTENT_MAX, NICKNAME_MAX, POST_BOARDS, TITLE_MAX } from "@/lib/constants";
import { loadNickname, saveNickname } from "@/lib/client-token";
import type { PostBoard } from "@/lib/types";

export default function WriteForm({ defaultBoard }: { defaultBoard: PostBoard }) {
  const router = useRouter();
  const [board, setBoard] = useState<PostBoard>(defaultBoard);
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setNickname(loadNickname());
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ board, nickname, password, title, content }),
      });
      const data = (await response.json()) as { ok: boolean; id?: string; error?: string };
      if (!data.ok || !data.id) {
        setError(data.error ?? "글을 등록하지 못했습니다.");
        return;
      }
      saveNickname(nickname.trim());
      router.push(`/posts/${data.id}`);
    } catch {
      setError("네트워크 오류로 등록하지 못했습니다.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="card p-4 pc:p-5">
        <div className="grid gap-2 sm:grid-cols-[150px_1fr_150px]">
          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">게시판</span>
            <select
              value={board}
              onChange={(event) => setBoard(event.target.value as PostBoard)}
              className="input h-[38px] py-0"
            >
              {POST_BOARDS.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">
              닉네임 <span className="font-normal text-[#a3abb6]">(최대 {NICKNAME_MAX}자)</span>
            </span>
            <input
              type="text"
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              maxLength={NICKNAME_MAX}
              required
              autoComplete="off"
              placeholder="예: 상하이출장러"
              className="input h-[38px] py-0"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">
              글 비밀번호
            </span>
            <input
              type="password"
              inputMode="numeric"
              value={password}
              onChange={(event) => setPassword(event.target.value.replace(/\D/g, "").slice(0, 4))}
              maxLength={4}
              required
              pattern="\d{4}"
              autoComplete="off"
              placeholder="숫자 4자리"
              className="input h-[38px] py-0"
            />
          </label>
        </div>

        <p className="mt-2 text-[11px] leading-4 text-[#9aa3af]">
          회원가입은 없습니다. 닉네임과 숫자 4자리 비밀번호만으로 글을 쓰고, 나중에 삭제할 때 같은 비밀번호를
          사용합니다. 비밀번호를 잊으면 삭제할 수 없습니다.
        </p>
      </div>

      <div className="card p-4 pc:p-5">
        <label className="block">
          <span className="mb-1 block text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">제목</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={TITLE_MAX}
            required
            placeholder="제목을 입력하세요 (예: 12월 상하이 3박4일 후기)"
            className="input"
          />
        </label>

        <label className="mt-3 block">
          <span className="mb-1 block text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">
            내용{" "}
            <span className="font-normal text-[#a3abb6]">
              ({content.length.toLocaleString("ko-KR")} / {CONTENT_MAX.toLocaleString("ko-KR")}자)
            </span>
          </span>
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={CONTENT_MAX}
            required
            rows={16}
            placeholder={"경험·정보를 자세히 적어 주세요.\n\n· 확인한 시점과 출처를 함께 적으면 다른 분들에게 도움이 됩니다.\n· 개인정보(여권번호·연락처·주소)는 절대 올리지 마세요."}
            className="input resize-y leading-7"
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="rounded-md bg-[#fdf0f0] px-3 py-2 text-[12px] font-medium text-[#c33] dark:bg-[#2a1618] dark:text-[#ff9c9c]">
          {error}
        </p>
      ) : null}

      <div className="flex items-center justify-end gap-2">
        <button type="button" onClick={() => router.push("/")} className="btn-ghost">
          취소
        </button>
        <button type="submit" disabled={busy} className="btn-primary px-6">
          {busy ? "등록 중…" : "등록"}
        </button>
      </div>
    </form>
  );
}
