import type { NextRequest } from "next/server";
import { getStore } from "@/lib/store";
import { jsonError, jsonOk, readJsonBody } from "@/lib/api";
import { isUuid, normalizePassword } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return jsonError("잘못된 글 주소입니다.", 400);

  const body = await readJsonBody(req);
  const password = normalizePassword(body.password);
  if (!password.ok) return jsonError(password.error, 422);

  try {
    const store = getStore();
    const deleted = await store.deletePost(id, password.value);
    if (!deleted) return jsonError("비밀번호가 일치하지 않거나 이미 삭제된 글입니다.", 403);
    return jsonOk({ id, deleted: true });
  } catch (error) {
    console.error("[api/posts/[id]] 글 삭제 실패", error);
    return jsonError("글을 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.", 500);
  }
}
