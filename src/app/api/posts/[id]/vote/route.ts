import type { NextRequest } from "next/server";
import { getStore } from "@/lib/store";
import { clientKey, jsonError, jsonOk, rateLimit, readJsonBody, readToken } from "@/lib/api";
import { isUuid } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return jsonError("잘못된 글 주소입니다.", 400);

  if (!rateLimit(clientKey(req, "vote"), 30, 60_000)) {
    return jsonError("추천 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.", 429);
  }

  const body = await readJsonBody(req);
  const kind = body.kind === "up" || body.kind === "down" ? body.kind : null;
  if (!kind) return jsonError("추천/비추천 종류가 올바르지 않습니다.", 422);

  const token = readToken(body.token);
  if (!token) return jsonError("브라우저 식별 정보가 없습니다. 새로고침 후 다시 시도해 주세요.", 422);

  try {
    const result = await getStore().vote(id, token, kind);
    if (result.status === "not_found") return jsonError("글을 찾을 수 없습니다.", 404);
    return jsonOk({
      status: result.status,
      recommend_count: result.recommend_count,
      downvote_count: result.downvote_count,
    });
  } catch (error) {
    console.error("[api/posts/[id]/vote] 추천 실패", error);
    return jsonError("추천을 반영하지 못했습니다. 잠시 후 다시 시도해 주세요.", 500);
  }
}
