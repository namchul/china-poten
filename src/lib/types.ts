export type BoardKey = "all" | "free" | "travel" | "direct" | "hotdeal" | "finance" | "life" | "poten";

/** 실제 DB(board 컬럼)에 저장되는 게시판 값 */
export type PostBoard = "free" | "travel" | "direct" | "hotdeal" | "finance" | "life";

export type SortKey = "latest" | "recommend" | "comments";

export type VoteKind = "up" | "down";

/** 목록에 필요한 최소 컬럼 */
export interface PostSummary {
  id: string;
  board: PostBoard;
  title: string;
  nickname: string;
  view_count: number;
  recommend_count: number;
  downvote_count: number;
  comment_count: number;
  created_at: string;
  /** 직구·핫딜 게시판의 가격 표기 (예: "12,900원 · 무료배송") */
  price_label: string | null;
}

export interface Post extends PostSummary {
  content: string;
  report_count: number;
  blinded: boolean;
  /** 제휴·최저가 링크 (http/https) */
  deal_url: string | null;
  /** 유튜브·틱톡·MP4 등 동영상 URL */
  video_url: string | null;
}

export interface Comment {
  id: string;
  post_id: string;
  nickname: string;
  content: string;
  created_at: string;
}

export interface ListParams {
  board: BoardKey;
  sort: SortKey;
  q: string;
  page: number;
  perPage: number;
}

export interface ListResult {
  items: PostSummary[];
  total: number;
  page: number;
  perPage: number;
}

export interface NewPostInput {
  board: PostBoard;
  title: string;
  content: string;
  nickname: string;
  password: string;
  deal_url?: string | null;
  price_label?: string | null;
  video_url?: string | null;
}

export interface NewCommentInput {
  postId: string;
  content: string;
  nickname: string;
  password: string;
}

export interface VoteResult {
  status: "ok" | "already" | "not_found";
  recommend_count?: number;
  downvote_count?: number;
}

export interface ReportResult {
  status: "ok" | "already" | "not_found";
  report_count?: number;
  blinded?: boolean;
}

export interface Store {
  /** "supabase": 실제 DB 연결됨, "demo": 환경변수 없이 메모리에만 저장 */
  mode: "supabase" | "demo";
  listPosts(params: ListParams): Promise<ListResult>;
  getPost(id: string): Promise<Post | null>;
  getComments(postId: string): Promise<Comment[]>;
  getTopPoten(limit: number): Promise<PostSummary[]>;
  createPost(input: NewPostInput): Promise<{ id: string }>;
  deletePost(id: string, password: string): Promise<boolean>;
  incrementView(id: string): Promise<number>;
  vote(id: string, token: string, kind: VoteKind): Promise<VoteResult>;
  report(id: string, token: string, reason: string): Promise<ReportResult>;
  createComment(input: NewCommentInput): Promise<{ id: string }>;
  deleteComment(id: string, password: string): Promise<boolean>;
}
