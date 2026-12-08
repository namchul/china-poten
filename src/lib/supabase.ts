import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const PLACEHOLDER_URL = "your-project-ref";
const PLACEHOLDER_KEY = "your-anon-key";

/**
 * 환경변수가 실제 값으로 채워졌는지 확인한다.
 * 값이 없으면 빌드/런타임이 죽지 않고 '데모 모드'로 동작한다.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
  if (!url || !key) return false;
  if (url.includes(PLACEHOLDER_URL) || key.includes(PLACEHOLDER_KEY)) return false;
  if (!/^https?:\/\//.test(url)) return false;
  return true;
}

let cached: SupabaseClient | null = null;

/** 서버(API 라우트·서버 컴포넌트)에서만 사용하는 anon 키 클라이언트 */
export function getSupabase(): SupabaseClient {
  if (cached) return cached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || !isSupabaseConfigured()) {
    throw new Error("Supabase 환경변수가 설정되지 않았습니다.");
  }
  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { "x-application-name": "china-community" } },
  });
  return cached;
}

/** (선택) 관리자 작업용 service role 클라이언트. 서버에서만, 절대 클라이언트로 노출 금지. */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey || !isSupabaseConfigured()) return null;
  if (!/^https?:\/\//.test(url)) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
