import { getSupabase } from "@/lib/supabase";
import { POTEN_THRESHOLD } from "@/lib/constants";
import { isUuid } from "@/lib/validate";
import type {
  Comment,
  ListParams,
  ListResult,
  NewCommentInput,
  NewPostInput,
  Post,
  PostSummary,
  ReportResult,
  Store,
  VoteKind,
  VoteResult,
} from "@/lib/types";

const SUMMARY_COLUMNS =
  "id, board, title, nickname, view_count, recommend_count, downvote_count, comment_count, price_label, created_at";
const POST_COLUMNS = `${SUMMARY_COLUMNS}, content, report_count, blinded, deal_url, video_url`;

/** PostgREST or() 문법에서 구분자로 쓰이는 문자를 제거한다. */
function sanitizeSearch(input: string): string {
  return input.replace(/[,()"\\%]/g, " ").replace(/\s+/g, " ").trim();
}

function fail(context: string, message: string): never {
  throw new Error(`${context} 실패: ${message}`);
}

export function createSupabaseStore(): Store {
  return {
    mode: "supabase",

    async listPosts({ board, sort, q, page, perPage }: ListParams): Promise<ListResult> {
      const supabase = getSupabase();
      let query = supabase
        .from("posts")
        .select(SUMMARY_COLUMNS, { count: "exact" })
        .eq("blinded", false);

      if (board === "poten") {
        query = query.gte("recommend_count", POTEN_THRESHOLD);
      } else if (board !== "all") {
        query = query.eq("board", board);
      }

      const needle = sanitizeSearch(q);
      if (needle) {
        query = query.or(`title.ilike.%${needle}%,content.ilike.%${needle}%`);
      }

      if (sort === "recommend") {
        query = query.order("recommend_count", { ascending: false });
      } else if (sort === "comments") {
        query = query.order("comment_count", { ascending: false });
      }
      query = query.order("created_at", { ascending: false });

      const from = (page - 1) * perPage;
      const { data, count, error } = await query.range(from, from + perPage - 1);
      if (error) fail("글 목록 조회", error.message);

      return {
        items: (data ?? []) as unknown as PostSummary[],
        total: count ?? 0,
        page,
        perPage,
      };
    },

    async getPost(id: string): Promise<Post | null> {
      if (!isUuid(id)) return null;
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from("posts")
        .select(POST_COLUMNS)
        .eq("id", id)
        .eq("blinded", false)
        .maybeSingle();
      if (error) fail("글 조회", error.message);
      return (data as unknown as Post) ?? null;
    },

    async getComments(postId: string): Promise<Comment[]> {
      if (!isUuid(postId)) return [];
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from("comments")
        .select("id, post_id, nickname, content, created_at")
        .eq("post_id", postId)
        .eq("blinded", false)
        .order("created_at", { ascending: true });
      if (error) fail("댓글 조회", error.message);
      return (data ?? []) as unknown as Comment[];
    },

    async getTopPoten(limit: number): Promise<PostSummary[]> {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from("posts")
        .select(SUMMARY_COLUMNS)
        .eq("blinded", false)
        .gt("recommend_count", 0)
        .order("recommend_count", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) fail("포텐 목록 조회", error.message);
      return (data ?? []) as unknown as PostSummary[];
    },

    async createPost(input: NewPostInput): Promise<{ id: string }> {
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("create_post", {
        p_board: input.board,
        p_title: input.title,
        p_content: input.content,
        p_nickname: input.nickname,
        p_password: input.password,
        p_deal_url: input.deal_url ?? null,
        p_price_label: input.price_label ?? null,
        p_video_url: input.video_url ?? null,
      });
      if (error) fail("글 작성", error.message);
      if (!data) fail("글 작성", "생성된 글 id가 없습니다.");
      return { id: String(data) };
    },

    async deletePost(id: string, password: string): Promise<boolean> {
      if (!isUuid(id)) return false;
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("delete_post", {
        p_id: id,
        p_password: password,
      });
      if (error) fail("글 삭제", error.message);
      return data === true;
    },

    async incrementView(id: string): Promise<number> {
      if (!isUuid(id)) return 0;
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("increment_view", { p_id: id });
      if (error) fail("조회수 증가", error.message);
      return typeof data === "number" ? data : 0;
    },

    async vote(id: string, token: string, kind: VoteKind): Promise<VoteResult> {
      if (!isUuid(id)) return { status: "not_found" };
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("cast_vote", {
        p_id: id,
        p_token: token,
        p_kind: kind,
      });
      if (error) fail("추천/비추천", error.message);
      const payload = (data ?? {}) as Partial<VoteResult>;
      return {
        status: (payload.status ?? "not_found") as VoteResult["status"],
        recommend_count: payload.recommend_count,
        downvote_count: payload.downvote_count,
      };
    },

    async report(id: string, token: string, reason: string): Promise<ReportResult> {
      if (!isUuid(id)) return { status: "not_found" };
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("report_post", {
        p_id: id,
        p_token: token,
        p_reason: reason.slice(0, 200),
      });
      if (error) fail("신고", error.message);
      const payload = (data ?? {}) as Partial<ReportResult>;
      return {
        status: (payload.status ?? "not_found") as ReportResult["status"],
        report_count: payload.report_count,
        blinded: payload.blinded,
      };
    },

    async createComment(input: NewCommentInput): Promise<{ id: string }> {
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("create_comment", {
        p_post_id: input.postId,
        p_nickname: input.nickname,
        p_content: input.content,
        p_password: input.password,
      });
      if (error) fail("댓글 작성", error.message);
      if (!data) fail("댓글 작성", "생성된 댓글 id가 없습니다.");
      return { id: String(data) };
    },

    async deleteComment(id: string, password: string): Promise<boolean> {
      if (!isUuid(id)) return false;
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc("delete_comment", {
        p_id: id,
        p_password: password,
      });
      if (error) fail("댓글 삭제", error.message);
      return data === true;
    },
  };
}
