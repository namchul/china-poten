import { isSupabaseConfigured } from "@/lib/supabase";

export default function DemoBanner() {
  if (isSupabaseConfigured()) return null;

  return (
    <div className="border-b border-[#f0d9a8] bg-[#fdf6e3] text-[#7a5b12] dark:border-[#4a3c1c] dark:bg-[#241f12] dark:text-[#e3c886]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-x-2 gap-y-0.5 px-3 py-2 text-[12px] leading-5 pc:px-5">
        <span className="font-bold">데모 모드</span>
        <span>
          Supabase 환경변수(<code className="rounded bg-black/5 px-1">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code className="rounded bg-black/5 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>)가 없어 글·댓글이
          서버 메모리에만 저장됩니다. 서버를 재시작하면 시드 상태로 돌아갑니다.
        </span>
      </div>
    </div>
  );
}
