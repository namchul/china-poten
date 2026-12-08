import type { NextRequest } from "next/server";
import { getStore } from "@/lib/store";
import { clientKey, jsonError, jsonOk, rateLimit, readJsonBody } from "@/lib/api";
import { normalizePostInput } from "@/lib/validate";
import type { PostBoard } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!rateLimit(clientKey(req, "posts:create"), 6, 60_000)) {
    return jsonError("글을 너무 자주 작성했습니다. 잠시 후 다시 시도해 주세요.", 429);
  }

  const body = await readJsonBody(req);
  const parsed = normalizePostInput(body);
  if (!parsed.ok) return jsonError(parsed.error, 422);

  try {
    const store = getStore();
    const { id } = await store.createPost({
      board: parsed.value.board as PostBoard,
      title: parsed.value.title,
      content: parsed.value.content,
      nickname: parsed.value.nickname,
      password: parsed.value.password,
      deal_url: parsed.value.deal_url,
      price_label: parsed.value.price_label,
      video_url: parsed.value.video_url,
    });
    return jsonOk({ id });
  } catch (error) {
    console.error("[api/posts] 글 작성 실패", error);
    return jsonError("글을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.", 500);
  }
}
