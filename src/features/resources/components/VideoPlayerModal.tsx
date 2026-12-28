"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { VideoItem } from "../../../types/resources";

interface VideoPlayerModalProps {
  video: VideoItem;
  isWatched: boolean;
  onToggleWatched: () => void;
  onClose: () => void;
}

export function VideoPlayerModal({
  video,
  isWatched,
  onToggleWatched,
  onClose,
}: VideoPlayerModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone={SUBJECT_BADGE_TONE[video.subject]}>
                {video.subject}
              </Badge>
              <span className="text-xs font-medium text-slate-500">
                {video.topic} · {video.duration}
              </span>
            </div>
            <h2
              id="video-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              {video.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pemutar video"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-slate-950">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            {video.summary}
          </p>
          <Button
            type="button"
            variant={isWatched ? "secondary" : "primary"}
            size="sm"
            onClick={onToggleWatched}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isWatched ? "Sudah Ditonton" : "Tandai Sudah Ditonton"}
          </Button>
        </div>
      </div>
    </div>
  );
}
