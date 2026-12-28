"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Lock, Send } from "lucide-react";
import { Button } from "../../../components/ui/Button";

interface MessageComposerProps {
  channelName: string;
  canPost: boolean;
  onSubmit: (content: string) => Promise<void>;
}

export function MessageComposer({
  channelName,
  canPost,
  onSubmit,
}: MessageComposerProps) {
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);

  if (!canPost) {
    return (
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-xs font-medium text-slate-600">
        <Lock className="h-4 w-4 shrink-0 text-[#F97316]" />
        <span>Kanal ini hanya dapat diisi oleh Admin Pilar.</span>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!content.trim() || isSending) return;
    setIsSending(true);
    await onSubmit(content);
    setContent("");
    setIsSending(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label htmlFor="community-composer" className="sr-only">
          Tulis pesan ke #{channelName}
        </label>
        <textarea
          id="community-composer"
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Tulis pertanyaan atau diskusi di #${channelName}...`}
          className="w-full resize-none rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B5BDB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3B5BDB]/10"
        />
      </div>
      <Button
        type="submit"
        size="md"
        disabled={!content.trim() || isSending}
        className="shrink-0"
      >
        <Send className="h-4 w-4" />
        Kirim
      </Button>
    </form>
  );
}
