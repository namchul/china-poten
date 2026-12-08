"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchForm({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");

  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(event) => {
        event.preventDefault();
        const q = value.trim();
        router.push(q ? `/?q=${encodeURIComponent(q)}` : "/");
      }}
    >
      <input
        type="search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="검색: 제목 · 내용"
        aria-label="게시글 검색"
        maxLength={50}
        className="h-9 w-full rounded-md bg-white/10 pl-3 pr-10 text-[13px] text-white outline-none ring-1 ring-white/20 transition placeholder:text-white/60 focus:bg-white/20 focus:ring-white/40"
      />
      <button
        type="submit"
        aria-label="검색"
        className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded text-[13px] text-white/70 transition hover:bg-white/10 hover:text-white"
      >
        🔍
      </button>
    </form>
  );
}
