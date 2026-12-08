import { randomUUID } from "node:crypto";
import { hashPassword, verifyPassword } from "@/lib/password";
import { SEED_PASSWORD, SEED_POSTS } from "@/lib/seed";
import { BLIND_REPORT_THRESHOLD, POTEN_THRESHOLD } from "@/lib/constants";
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
  VoteResult,
} from "@/lib/types";

/**
 * Supabase 환경변수가 없을 때 쓰는 데모 저장소.
 * 프로세스 메모리에만 저장되므로 서버를 재시작하면 시드 상태로 돌아간다.
 * (빌드 타임에 DB가 없어도 사이트가 그대로 동작하게 하기 위한 장치)
 */

interface PostRow extends Post {
  password_hash: string;
}

interface CommentRow extends Comment {
  password_hash: string;
  blinded: boolean;
}

interface VoteRow {
  post_id: string;
  voter_token: string;
  kind: "up" | "down";
}

interface ReportRow {
  post_id: string;
  reporter_token: string;
  reason: string;
}

interface MemoryState {
  posts: PostRow[];
  comments: CommentRow[];
  votes: VoteRow[];
  reports: ReportRow[];
}

const STATE_KEY = "__chinaCommunityMemoryStore";

function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

function buildSeedState(): MemoryState {
  const posts: PostRow[] = [];
  const comments: CommentRow[] = [];
  const passwordHash = hashPassword(SEED_PASSWORD);

  for (const seed of SEED_POSTS) {
    const postId = randomUUID();
    posts.push({
      id: postId,
      board: seed.board,
      title: seed.title,
      content: seed.content,
      nickname: seed.nickname,
      view_count: seed.view_count,
      recommend_count: seed.recommend_count,
      downvote_count: seed.downvote_count,
      comment_count: seed.comments.length,
      report_count: 0,
      blinded: false,
      deal_url: null,
      price_label: null,
      video_url: null,
      created_at: minutesAgo(seed.minutesAgo),
      password_hash: passwordHash,
    });
    for (const comment of seed.comments) {
      comments.push({
        id: randomUUID(),
        post_id: postId,
        nickname: comment.nickname,
        content: comment.content,
        created_at: minutesAgo(comment.minutesAgo),
        blinded: false,
        password_hash: passwordHash,
      });
    }
  }

  return { posts, comments, votes: [], reports: [] };
}

function getState(): MemoryState {
  const container = globalThis as unknown as Record<string, MemoryState | undefined>;
  const existing = container[STATE_KEY];
  if (existing) return existing;
  const created = buildSeedState();
  container[STATE_KEY] = created;
  return created;
}

function toSummary(post: PostRow): PostSummary {
  return {
    id: post.id,
    board: post.board,
    title: post.title,
    nickname: post.nickname,
    view_count: post.view_count,
    recommend_count: post.recommend_count,
    downvote_count: post.downvote_count,
    comment_count: post.comment_count,
    price_label: post.price_label,
    created_at: post.created_at,
  };
}

function toPost(post: PostRow): Post {
  return {
    ...toSummary(post),
    content: post.content,
    report_count: post.report_count,
    blinded: post.blinded,
    deal_url: post.deal_url,
    video_url: post.video_url,
  };
}

function sortPosts(posts: PostRow[], sort: ListParams["sort"]): PostRow[] {
  const copy = [...posts];
  copy.sort((a, b) => {
    if (sort === "recommend" && b.recommend_count !== a.recommend_count) {
      return b.recommend_count - a.recommend_count;
    }
    if (sort === "comments" && b.comment_count !== a.comment_count) {
      return b.comment_count - a.comment_count;
    }
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });
  return copy;
}

export function createMemoryStore(): Store {
  return {
    mode: "demo",

    async listPosts({ board, sort, q, page, perPage }: ListParams): Promise<ListResult> {
      const state = getState();
      const needle = q.trim().toLowerCase();

      const filtered = state.posts.filter((post) => {
        if (post.blinded) return false;
        if (board === "poten" && post.recommend_count < POTEN_THRESHOLD) return false;
        if (board !== "all" && board !== "poten" && post.board !== board) return false;
        if (!needle) return true;
        return (
          post.title.toLowerCase().includes(needle) ||
          post.content.toLowerCase().includes(needle) ||
          post.nickname.toLowerCase().includes(needle)
        );
      });

      const sorted = sortPosts(filtered, sort);
      const start = (page - 1) * perPage;
      return {
        items: sorted.slice(start, start + perPage).map(toSummary),
        total: sorted.length,
        page,
        perPage,
      };
    },

    async getPost(id: string): Promise<Post | null> {
      const state = getState();
      const post = state.posts.find((item) => item.id === id && !item.blinded);
      return post ? toPost(post) : null;
    },

    async getComments(postId: string): Promise<Comment[]> {
      const state = getState();
      return state.comments
        .filter((comment) => comment.post_id === postId && !comment.blinded)
        .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
        .map((comment) => ({
          id: comment.id,
          post_id: comment.post_id,
          nickname: comment.nickname,
          content: comment.content,
          created_at: comment.created_at,
        }));
    },

    async getTopPoten(limit: number): Promise<PostSummary[]> {
      const state = getState();
      return sortPosts(
        state.posts.filter((post) => !post.blinded && post.recommend_count > 0),
        "recommend",
      )
        .slice(0, limit)
        .map(toSummary);
    },

    async createPost(input: NewPostInput): Promise<{ id: string }> {
      const state = getState();
      const id = randomUUID();
      state.posts.push({
        id,
        board: input.board,
        title: input.title,
        content: input.content,
        nickname: input.nickname,
        view_count: 0,
        recommend_count: 0,
        downvote_count: 0,
        comment_count: 0,
        report_count: 0,
        blinded: false,
        deal_url: input.deal_url ?? null,
        price_label: input.price_label ?? null,
        video_url: input.video_url ?? null,
        created_at: new Date().toISOString(),
        password_hash: hashPassword(input.password),
      });
      return { id };
    },

    async deletePost(id: string, password: string): Promise<boolean> {
      const state = getState();
      const index = state.posts.findIndex((post) => post.id === id);
      if (index < 0) return false;
      if (!verifyPassword(password, state.posts[index].password_hash)) return false;
      state.posts.splice(index, 1);
      state.comments = state.comments.filter((comment) => comment.post_id !== id);
      state.votes = state.votes.filter((vote) => vote.post_id !== id);
      state.reports = state.reports.filter((report) => report.post_id !== id);
      return true;
    },

    async incrementView(id: string): Promise<number> {
      const state = getState();
      const post = state.posts.find((item) => item.id === id && !item.blinded);
      if (!post) return 0;
      post.view_count += 1;
      return post.view_count;
    },

    async vote(id: string, token: string, kind: "up" | "down"): Promise<VoteResult> {
      const state = getState();
      const post = state.posts.find((item) => item.id === id && !item.blinded);
      if (!post) return { status: "not_found" };

      const already = state.votes.some((vote) => vote.post_id === id && vote.voter_token === token);
      if (already) {
        return {
          status: "already",
          recommend_count: post.recommend_count,
          downvote_count: post.downvote_count,
        };
      }

      state.votes.push({ post_id: id, voter_token: token, kind });
      if (kind === "up") post.recommend_count += 1;
      else post.downvote_count += 1;

      return {
        status: "ok",
        recommend_count: post.recommend_count,
        downvote_count: post.downvote_count,
      };
    },

    async report(id: string, token: string, reason: string): Promise<ReportResult> {
      const state = getState();
      const post = state.posts.find((item) => item.id === id && !item.blinded);
      if (!post) return { status: "not_found" };

      const already = state.reports.some(
        (report) => report.post_id === id && report.reporter_token === token,
      );
      if (already) {
        return { status: "already", report_count: post.report_count, blinded: post.blinded };
      }

      state.reports.push({ post_id: id, reporter_token: token, reason });
      post.report_count += 1;
      if (post.report_count >= BLIND_REPORT_THRESHOLD) post.blinded = true;

      return { status: "ok", report_count: post.report_count, blinded: post.blinded };
    },

    async createComment(input: NewCommentInput): Promise<{ id: string }> {
      const state = getState();
      const id = randomUUID();
      state.comments.push({
        id,
        post_id: input.postId,
        nickname: input.nickname,
        content: input.content,
        created_at: new Date().toISOString(),
        blinded: false,
        password_hash: hashPassword(input.password),
      });
      const post = state.posts.find((item) => item.id === input.postId);
      if (post) post.comment_count += 1;
      return { id };
    },

    async deleteComment(id: string, password: string): Promise<boolean> {
      const state = getState();
      const index = state.comments.findIndex((comment) => comment.id === id);
      if (index < 0) return false;
      const comment = state.comments[index];
      if (!verifyPassword(password, comment.password_hash)) return false;
      state.comments.splice(index, 1);
      const post = state.posts.find((item) => item.id === comment.post_id);
      if (post) post.comment_count = Math.max(0, post.comment_count - 1);
      return true;
    },
  };
}
