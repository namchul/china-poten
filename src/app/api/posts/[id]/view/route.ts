import type { NextRequest } from "next/server";
import { getStore } from "@/lib/store";
import { jsonError, jsonOk } from "@/lib/api";
import { isUuid } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return jsonError("잘못된 글 주소입니다.", 400);

  try {
    const viewCount = await getStore().incrementView(id);
    if (viewCount === 0) return jsonError("글을 찾을 수 없습니다.", 404);
    return jsonOk({ view_count: viewCount });
  } catch (error) {
    console.error("[api/posts/[id]/view] 조회수 증가 실패", error);
    return jsonError("조회수를 반영하지 못했습니다.", 500);
  }
}
