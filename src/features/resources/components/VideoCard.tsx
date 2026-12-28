import { CheckCircle2, Clock, Play } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { VideoItem } from "../../../types/resources";

interface VideoCardProps {
  video: VideoItem;
  isWatched: boolean;
  onSelect: () => void;
}

export function VideoCard({ video, isWatched, onSelect }: VideoCardProps) {
  return (
    <article>
      <GlassCard className="flex h-full flex-col justify-between p-5 transition hover:border-[#3B5BDB]/40 hover:shadow-md">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge tone={SUBJECT_BADGE_TONE[video.subject]}>
                {video.subject}
              </Badge>
              <span className="text-xs font-medium text-slate-500">
                {video.topic}
              </span>
            </div>
            {isWatched && (
              <Badge tone="emerald">
                <CheckCircle2 className="h-3 w-3" />
                Ditonton
              </Badge>
            )}
          </div>

          <h3 className="text-base font-bold leading-snug text-slate-900">
            {video.title}
          </h3>

          <p className="text-xs leading-relaxed text-slate-600">
            {video.summary}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="font-medium text-slate-700">{video.channel}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {video.duration}
            </span>
          </div>

          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B5BDB] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2F4AC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Tonton
          </button>
        </div>
      </GlassCard>
    </article>
  );
}
