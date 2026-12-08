"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[app] 처리되지 않은 오류", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-[520px] flex-col items-center px-4 py-20 text-center">
      <span aria-hidden className="text-[32px]">
        ⚠️
      </span>
      <h1 className="mt-3 text-[17px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">
        페이지를 불러오지 못했습니다
      </h1>
      <p className="mt-2 text-[13px] leading-6 text-[#7a838f] dark:text-[#8b95a3]">
        잠시 후 다시 시도해 주세요. 문제가 계속되면 Supabase 연결 상태를 확인해 주세요.
      </p>
      <button type="button" onClick={reset} className="btn-primary mt-5 h-10 px-5">
        다시 시도
      </button>
    </div>
  );
}
