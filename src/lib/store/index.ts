import { isSupabaseConfigured } from "@/lib/supabase";
import { createMemoryStore } from "./memory-store";
import { createSupabaseStore } from "./supabase-store";
import type { Store } from "@/lib/types";

let cachedStore: Store | null = null;
let cachedMode: Store["mode"] | null = null;

/**
 * 환경변수가 있으면 Supabase, 없으면 데모(메모리) 저장소를 돌려준다.
 * 빌드 타임에 DB가 없어도 페이지가 죽지 않도록 모든 조회가 이 함수를 거친다.
 */
export function getStore(): Store {
  const mode: Store["mode"] = isSupabaseConfigured() ? "supabase" : "demo";
  if (cachedStore && cachedMode === mode) return cachedStore;
  cachedStore = mode === "supabase" ? createSupabaseStore() : createMemoryStore();
  cachedMode = mode;
  return cachedStore;
}

export { createMemoryStore, createSupabaseStore };
