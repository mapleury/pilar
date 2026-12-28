import { SEED_COMMUNITY_POSTS } from "../data/communityData";
import type { UserRole } from "../types/auth";
import type {
  ChannelId,
  CommunityPost,
  CommunityReply,
} from "../types/community";

const POSTS_STORAGE_KEY = "pilar_community_posts_v1";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readPosts(): CommunityPost[] {
  if (!isBrowser()) return SEED_COMMUNITY_POSTS;
  const raw = window.localStorage.getItem(POSTS_STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(
      POSTS_STORAGE_KEY,
      JSON.stringify(SEED_COMMUNITY_POSTS)
    );
    return SEED_COMMUNITY_POSTS;
  }
  try {
    const parsed = JSON.parse(raw) as CommunityPost[];
    return Array.isArray(parsed) ? parsed : SEED_COMMUNITY_POSTS;
  } catch {
    return SEED_COMMUNITY_POSTS;
  }
}

function writePosts(posts: CommunityPost[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
}

export interface CreatePostInput {
  channelId: ChannelId;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
}

export interface AddReplyInput {
  postId: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
}

export const communityService = {
  async getPosts(): Promise<CommunityPost[]> {
    return readPosts();
  },

  async createPost(input: CreatePostInput): Promise<CommunityPost[]> {
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      channelId: input.channelId,
      authorId: input.authorId,
      authorName: input.authorName,
      authorRole: input.authorRole,
      content: input.content.trim(),
      createdAt: new Date().toISOString(),
      replies: [],
    };
    const next = [newPost, ...readPosts()];
    writePosts(next);
    return next;
  },

  async addReply(input: AddReplyInput): Promise<CommunityPost[]> {
    const reply: CommunityReply = {
      id: `rep-${Date.now()}`,
      authorId: input.authorId,
      authorName: input.authorName,
      authorRole: input.authorRole,
      content: input.content.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = readPosts().map((post) =>
      post.id === input.postId
        ? { ...post, replies: [...post.replies, reply] }
        : post
    );
    writePosts(next);
    return next;
  },

  async deletePost(postId: string): Promise<CommunityPost[]> {
    const next = readPosts().filter((post) => post.id !== postId);
    writePosts(next);
    return next;
  },
};
