import type { UserRole } from "./auth";

export type ChannelCategory = "admin-only" | "student-forum";

export type ChannelId =
  | "pengumuman"
  | "tantangan-mingguan"
  | "matematika"
  | "fisika"
  | "kimia"
  | "persiapan-tka";

export interface CommunityChannel {
  id: ChannelId;
  name: string;
  description: string;
  category: ChannelCategory;
}

export interface CommunityReply {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  channelId: ChannelId;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
  replies: CommunityReply[];
}
