import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { jsonError, jsonOk, readJsonBody } from "@/lib/api";
import { isUuid } from "@/lib/validate";

export const dynamic = "force-dynamic";

function sameToken(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/**
 * 관리자 블라인드/복구 API.
 * 필요 환경변수: ADMIN_TOKEN, SUPABASE_SERVICE_ROLE_KEY (RLS를 우회해야 하므로 service role 필요)
 * 사용: POST /api/admin/posts/{id}/blind   헤더 x-admin-token, 본문 {"blinded": true|false}
 */
export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const adminToken = process.env.ADMIN_TOKEN?.trim();
  if (!adminToken) {
    return jsonError("ADMIN_TOKEN이 설정되지 않아 관리자 기능이 비활성화되어 있습니다.", 503);
  }

  const provided = req.headers.get("x-admin-token") ?? "";
  if (!provided || !sameToken(provided, adminToken)) {
    return jsonError("관리자 권한이 없습니다.", 401);
  }

  const { id } = await ctx.params;
  if (!isUuid(id)) return jsonError("잘못된 글 주소입니다.", 400);

  const admin = getSupabaseAdmin();
  if (!admin) {
    return jsonError("SUPABASE_SERVICE_ROLE_KEY가 설정되지 않아 관리자 작업을 실행할 수 없습니다.", 503);
  }

  const body = await readJsonBody(req);
  const blinded = body.blinded !== false;

  const { error } = await admin.from("posts").update({ blinded }).eq("id", id);
  if (error) {
    console.error("[api/admin/posts/[id]/blind] 실패", error.message);
    return jsonError("블라인드 처리에 실패했습니다.", 500);
  }

  return jsonOk({ id, blinded });
}
