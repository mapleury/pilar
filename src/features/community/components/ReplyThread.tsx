"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import type { CommunityReply } from "../../../types/community";

interface ReplyThreadProps {
  postId: string;
  replies: CommunityReply[];
  formatTime: (iso: string) => string;
  onReply: (postId: string, content: string) => Promise<void>;
}

export function ReplyThread({
  postId,
  replies,
  formatTime,
  onReply,
}: ReplyThreadProps) {
  const [replyText, setReplyText] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!replyText.trim()) return;
    await onReply(postId, replyText);
    setReplyText("");
  };

  return (
    <div className="mt-3 space-y-2.5 border-l-2 border-slate-200 pl-3.5">
      {replies.map((reply) => (
        <div key={reply.id} className="rounded-xl bg-[#F6F8FC] p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-800">
              {reply.authorName}
            </span>
            {reply.authorRole === "admin" && <Badge tone="orange">Admin</Badge>}
            <span className="text-[11px] text-slate-400">
              {formatTime(reply.createdAt)}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {reply.content}
          </p>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="flex gap-2 pt-1">
        <label htmlFor={`reply-${postId}`} className="sr-only">
          Tulis balasan
        </label>
        <input
          id={`reply-${postId}`}
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Tulis balasan singkat..."
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#3B5BDB] focus:outline-none"
        />
        <Button type="submit" size="sm" disabled={!replyText.trim()}>
          Balas
        </Button>
      </form>
    </div>
  );
}
