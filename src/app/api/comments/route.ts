import type { NextRequest } from "next/server";
import { getStore } from "@/lib/store";
import { clientKey, jsonError, jsonOk, rateLimit, readJsonBody } from "@/lib/api";
import { isUuid, normalizeCommentInput } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!rateLimit(clientKey(req, "comments:create"), 15, 60_000)) {
    return jsonError("댓글을 너무 자주 작성했습니다. 잠시 후 다시 시도해 주세요.", 429);
  }

  const body = await readJsonBody(req);
  const postId = typeof body.postId === "string" ? body.postId : "";
  if (!isUuid(postId)) return jsonError("잘못된 글 주소입니다.", 400);

  const parsed = normalizeCommentInput(body);
  if (!parsed.ok) return jsonError(parsed.error, 422);

  try {
    const store = getStore();
    const post = await store.getPost(postId);
    if (!post) return jsonError("글을 찾을 수 없습니다. 삭제되었거나 블라인드된 글입니다.", 404);

    const { id } = await store.createComment({
      postId,
      content: parsed.value.content,
      nickname: parsed.value.nickname,
      password: parsed.value.password,
    });
    return jsonOk({ id });
  } catch (error) {
    console.error("[api/comments] 댓글 작성 실패", error);
    return jsonError("댓글을 등록하지 못했습니다. 잠시 후 다시 시도해 주세요.", 500);
  }
}
