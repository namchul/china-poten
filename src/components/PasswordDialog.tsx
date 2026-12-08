"use client";

import { useEffect, useState } from "react";
import Modal from "./Modal";

interface Props {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  onClose: () => void;
  onSubmit: (password: string) => Promise<{ ok: boolean; error?: string }>;
}

export default function PasswordDialog({
  open,
  title,
  description,
  confirmLabel = "확인",
  onClose,
  onSubmit,
}: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setPassword("");
      setError(null);
      setBusy(false);
    }
  }, [open]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\d{4}$/.test(password)) {
      setError("숫자 4자리를 입력해 주세요.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await onSubmit(password);
      if (result.ok) {
        onClose();
      } else {
        setError(result.error ?? "처리하지 못했습니다.");
      }
    } catch {
      setError("네트워크 오류로 처리하지 못했습니다.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal open={open} title={title} description={description} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-[12px] font-semibold text-[#5f6873] dark:text-[#9aa5b2]">
            글 비밀번호 (숫자 4자리)
          </span>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            pattern="\d{4}"
            maxLength={4}
            value={password}
            onChange={(event) => setPassword(event.target.value.replace(/\D/g, "").slice(0, 4))}
            aria-invalid={error ? true : undefined}
            className="input text-center text-[18px] tracking-[0.5em]"
            placeholder="••••"
          />
        </label>

        {error ? (
          <p role="alert" className="text-[12px] font-medium text-[#d14343] dark:text-[#ff8f8f]">
            {error}
          </p>
        ) : null}

        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="btn-ghost flex-1">
            취소
          </button>
          <button type="submit" disabled={busy} className="btn-primary flex-1">
            {busy ? "처리 중…" : confirmLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
