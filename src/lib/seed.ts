import raw from "./seed-posts.json";
import type { PostBoard } from "@/lib/types";

export interface SeedComment {
  nickname: string;
  minutesAgo: number;
  content: string;
}

export interface SeedPost {
  board: PostBoard;
  nickname: string;
  minutesAgo: number;
  view_count: number;
  recommend_count: number;
  downvote_count: number;
  title: string;
  content: string;
  comments: SeedComment[];
}

const data = raw as unknown as {
  meta: { note: string; seedPassword: string };
  posts: SeedPost[];
};

export const SEED_POSTS: SeedPost[] = data.posts;
export const SEED_PASSWORD: string = data.meta.seedPassword;
