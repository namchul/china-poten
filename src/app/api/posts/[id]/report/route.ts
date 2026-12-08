import type { NextRequest } from "next/server";
import { getStore } from "@/lib/store";
import { clientKey, jsonError, jsonOk, rateLimit, readJsonBody, readToken } from "@/lib/api";
import { isUuid } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return jsonError("잘못된 글 주소입니다.", 400);

  if (!rateLimit(clientKey(req, "report"), 20, 60_000)) {
    return jsonError("신고 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.", 429);
  }

  const body = await readJsonBody(req);
  const token = readToken(body.token);
  if (!token) return jsonError("브라우저 식별 정보가 없습니다. 새로고침 후 다시 시도해 주세요.", 422);

  const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 200) : "";

  try {
    const result = await getStore().report(id, token, reason);
    if (result.status === "not_found") return jsonError("글을 찾을 수 없습니다.", 404);
    return jsonOk({
      status: result.status,
      report_count: result.report_count,
      blinded: result.blinded ?? false,
    });
  } catch (error) {
    console.error("[api/posts/[id]/report] 신고 실패", error);
    return jsonError("신고를 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.", 500);
  }
}
