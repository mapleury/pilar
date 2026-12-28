"use client";

import { useEffect, useState } from "react";
import { COMMUNITY_CHANNELS } from "../../../data/communityData";
import { communityService } from "../../../services/communityService";
import type { ChannelId, CommunityPost } from "../../../types/community";
import { useAuth } from "../../auth/context/AuthContext";

export function useCommunity() {
  const { user } = useAuth();
  const [activeChannelId, setActiveChannelId] = useState<ChannelId>("pengumuman");
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    communityService.getPosts().then((loaded) => {
      if (active) setPosts(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const activeChannel =
    COMMUNITY_CHANNELS.find((ch) => ch.id === activeChannelId) ??
    COMMUNITY_CHANNELS[0];

  const isAdmin = user?.role === "admin";
  const isForumChannel = activeChannel.category === "student-forum";
  const canPost = isForumChannel || isAdmin;

  const normalized = searchQuery.trim().toLowerCase();
  const channelPosts = posts.filter((post) => {
    if (post.channelId !== activeChannel.id) return false;
    if (!normalized) return true;
    const replyText = post.replies.map((r) => r.content).join(" ");
    return `${post.authorName} ${post.content} ${replyText}`
      .toLowerCase()
      .includes(normalized);
  });

  const handleChannelChange = (id: ChannelId) => {
    setActiveChannelId(id);
    setSearchQuery("");
  };

  const submitPost = async (content: string) => {
    if (!user || !canPost || !content.trim()) return;
    const next = await communityService.createPost({
      channelId: activeChannel.id,
      authorId: user.id,
      authorName: user.fullName,
      authorRole: user.role,
      content,
    });
    setPosts(next);
  };

  const submitReply = async (postId: string, content: string) => {
    if (!user || !isForumChannel || !content.trim()) return;
    const next = await communityService.addReply({
      postId,
      authorId: user.id,
      authorName: user.fullName,
      authorRole: user.role,
      content,
    });
    setPosts(next);
  };

  const removePost = async (postId: string) => {
    const next = await communityService.deletePost(postId);
    setPosts(next);
  };

  const canDeletePost = (post: CommunityPost): boolean => {
    if (!user) return false;
    return isAdmin || post.authorId === user.id;
  };

  return {
    activeChannel,
    channelPosts,
    searchQuery,
    canPost,
    canReply: isForumChannel,
    setSearchQuery,
    handleChannelChange,
    submitPost,
    submitReply,
    removePost,
    canDeletePost,
  };
}
