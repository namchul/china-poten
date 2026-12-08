"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import PasswordDialog from "./PasswordDialog";
import { getVoterToken } from "@/lib/client-token";
import { BLIND_REPORT_THRESHOLD, POTEN_THRESHOLD } from "@/lib/constants";
import type { PostBoard } from "@/lib/types";

const REPORT_REASONS = [
  "광고·홍보·제휴 링크",
  "욕설·비방·혐오 표현",
  "개인정보 노출",
  "허위 정보·사기 의심",
  "게시판 성격과 맞지 않음",
];

interface Props {
  postId: string;
  board: PostBoard;
  recommendCount: number;
  downvoteCount: number;
  reportCount: number;
}

export default function PostInteractions({ postId, board, recommendCount, downvoteCount, reportCount }: Props) {
  const router = useRouter();
  const [counts, setCounts] = useState({ up: recommendCount, down: downvoteCount });
  const [reportTotal, setReportTotal] = useState(reportCount);
  const [busy, setBusy] = useState<"up" | "down" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportBusy, setReportBusy] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  async function vote(kind: "up" | "down") {
    setBusy(kind);
    try {
      const response = await fetch(`/api/posts/${postId}/vote`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind, token: getVoterToken() }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        status?: "ok" | "already" | "not_found";
        recommend_count?: number;
        downvote_count?: number;
      };

      if (!data.ok) {
        setNotice(data.error ?? "처리하지 못했습니다.");
        return;
      }
      if (typeof data.recommend_count === "number" && typeof data.downvote_count === "number") {
        setCounts({ up: data.recommend_count, down: data.downvote_count });
      }
      if (data.status === "already") {
        setNotice("이미 추천/비추천한 글입니다. (브라우저당 1회)");
      } else if (data.status === "ok") {
        setNotice(kind === "up" ? "추천했습니다. 감사합니다!" : "비추천했습니다.");
        router.refresh();
      }
    } catch {
      setNotice("네트워크 오류로 처리하지 못했습니다.");
    } finally {
      setBusy(null);
    }
  }

  async function submitReport() {
    setReportBusy(true);
    setReportError(null);
    try {
      const response = await fetch(`/api/posts/${postId}/report`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ reason: reportReason, token: getVoterToken() }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        status?: "ok" | "already" | "not_found";
        report_count?: number;
        blinded?: boolean;
      };

      if (!data.ok) {
        setReportError(data.error ?? "신고를 접수하지 못했습니다.");
        return;
      }
      if (typeof data.report_count === "number") setReportTotal(data.report_count);
      setReportOpen(false);

      if (data.blinded) {
        setNotice("신고가 누적되어 이 글이 블라인드 처리되었습니다.");
        router.push(`/?board=${board}`);
        router.refresh();
        return;
      }
      if (data.status === "already") {
        setNotice("이미 신고한 글입니다.");
      } else {
        setNotice(`신고가 접수되었습니다. (누적 ${data.report_count ?? reportTotal}회)`);
      }
    } catch {
      setReportError("네트워크 오류로 처리하지 못했습니다.");
    } finally {
      setReportBusy(false);
    }
  }

  async function deletePost(password: string): Promise<{ ok: boolean; error?: string }> {
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!data.ok) return { ok: false, error: data.error ?? "삭제하지 못했습니다." };
      router.push(`/?board=${board}`);
      router.refresh();
      return { ok: true };
    } catch {
      return { ok: false, error: "네트워크 오류로 삭제하지 못했습니다." };
    }
  }

  return (
    <>
      <div className="flex flex-col gap-3 border-t border-[#eceff2] px-4 py-4 dark:border-[#232830] pc:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => vote("up")}
            disabled={busy !== null}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#d7dbe1] bg-white text-[13px] font-bold text-navy transition hover:border-navy hover:bg-[#f4f7fd] disabled:opacity-60 dark:border-[#2b323b] dark:bg-transparent dark:text-[#a9c4f5] dark:hover:bg-[#1a2130] sm:flex-none sm:px-5"
          >
            <span aria-hidden>▲</span> 추천 <span className="tabular-nums">{counts.up}</span>
          </button>
          <button
            type="button"
            onClick={() => vote("down")}
            disabled={busy !== null}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#d7dbe1] bg-white text-[13px] font-semibold text-[#6b7480] transition hover:border-[#b7bec8] hover:bg-[#f7f8fa] disabled:opacity-60 dark:border-[#2b323b] dark:bg-transparent dark:text-[#93a0af] dark:hover:bg-[#1a1f26] sm:flex-none sm:px-5"
          >
            <span aria-hidden>▼</span> 비추천 <span className="tabular-nums">{counts.down}</span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] leading-4 text-[#8b95a3]">
            추천 {POTEN_THRESHOLD}개 이상이면 🔥 포텐으로 자동 승격됩니다.
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setReportError(null);
                setReportOpen(true);
              }}
              className="flex h-8 items-center gap-1 rounded-md px-2 text-[12px] font-medium text-[#7a838f] transition hover:bg-[#f2f4f7] hover:text-[#d14343] dark:text-[#8b95a3] dark:hover:bg-[#1e242b]"
            >
              <span aria-hidden>🚩</span> 신고{reportTotal > 0 ? ` ${reportTotal}` : ""}
            </button>
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="flex h-8 items-center gap-1 rounded-md px-2 text-[12px] font-medium text-[#7a838f] transition hover:bg-[#f2f4f7] hover:text-[#3d4450] dark:text-[#8b95a3] dark:hover:bg-[#1e242b]"
            >
              <span aria-hidden>🗑</span> 삭제
            </button>
          </div>
        </div>

        {notice ? (
          <p
            role="status"
            className="rounded-md bg-[#f2f6ff] px-3 py-2 text-[12px] font-medium text-navy dark:bg-[#182238] dark:text-[#a9c4f5]"
          >
            {notice}
          </p>
        ) : null}
      </div>

      <Modal
        open={reportOpen}
        title="게시글 신고"
        description={`신고가 ${BLIND_REPORT_THRESHOLD}회 누적되면 자동으로 블라인드됩니다. 허위 신고는 제재 대상입니다.`}
        onClose={() => setReportOpen(false)}
      >
        <fieldset className="space-y-1.5">
          <legend className="mb-1 text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">신고 사유</legend>
          {REPORT_REASONS.map((reason) => (
            <label
              key={reason}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-transparent px-2 py-1.5 text-[13px] text-[#3b434e] hover:bg-[#f6f7f9] dark:text-[#c4ccd6] dark:hover:bg-[#1e242b]"
            >
              <input
                type="radio"
                name="report-reason"
                value={reason}
                checked={reportReason === reason}
                onChange={() => setReportReason(reason)}
                className="h-3.5 w-3.5 accent-[#243b6b]"
              />
              {reason}
            </label>
          ))}
        </fieldset>

        {reportError ? (
          <p role="alert" className="mt-2 text-[12px] font-medium text-[#d14343] dark:text-[#ff8f8f]">
            {reportError}
          </p>
        ) : null}

        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setReportOpen(false)} className="btn-ghost flex-1">
            취소
          </button>
          <button type="button" onClick={submitReport} disabled={reportBusy} className="btn-primary flex-1">
            {reportBusy ? "접수 중…" : "신고하기"}
          </button>
        </div>
      </Modal>

      <PasswordDialog
        open={deleteOpen}
        title="게시글 삭제"
        description="작성할 때 입력한 숫자 4자리 비밀번호를 입력해 주세요. 삭제한 글과 댓글은 되돌릴 수 없습니다."
        confirmLabel="삭제"
        onClose={() => setDeleteOpen(false)}
        onSubmit={deletePost}
      />
    </>
  );
}
