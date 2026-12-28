"use client";

import { useState } from "react";
import { MessageSquare, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import type { CommunityPost } from "../../../types/community";
import { ReplyThread } from "./ReplyThread";

function formatShortTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

interface MessageCardProps {
  post: CommunityPost;
  canReply: boolean;
  canDelete: boolean;
  onReply: (postId: string, content: string) => Promise<void>;
  onDelete: (postId: string) => Promise<void>;
}

export function MessageCard({
  post,
  canReply,
  canDelete,
  onReply,
  onDelete,
}: MessageCardProps) {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <article>
      <GlassCard className="rounded-2xl p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3B5BDB]/10 text-xs font-bold text-[#3B5BDB]">
              {post.authorName.slice(0, 1).toUpperCase()}
            </span>
            <span className="text-sm font-bold text-slate-900">
              {post.authorName}
            </span>
            {post.authorRole === "admin" && <Badge tone="orange">Admin</Badge>}
            <span className="text-xs text-slate-400">
              {formatShortTime(post.createdAt)}
            </span>
          </div>

          {canDelete && (
            <button
              type="button"
              onClick={() => void onDelete(post.id)}
              aria-label={`Hapus kiriman ${post.authorName}`}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>

        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
          {post.content}
        </p>

        {canReply && (
          <div className="mt-3.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setShowReplies((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-[#3B5BDB]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Balas ({post.replies.length})
            </button>

            {showReplies && (
              <ReplyThread
                postId={post.id}
                replies={post.replies}
                formatTime={formatShortTime}
                onReply={onReply}
              />
            )}
          </div>
        )}
      </GlassCard>
    </article>
  );
}
