import Link from "next/link";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { WeakTopicItem } from "../../../types/analytics";

interface WeakTopicsSectionProps {
  topics: WeakTopicItem[];
}

export function WeakTopicsSection({ topics }: WeakTopicsSectionProps) {
  return (
    <section aria-label="Topik perlu diulang" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">
          Topik Perlu Diulang &amp; Rekomendasi
        </h2>
        <span className="text-xs font-medium text-slate-500">
          Ambang batas akurasi &lt; 70%
        </span>
      </div>

      {topics.length === 0 ? (
        <GlassCard className="flex items-center gap-3 rounded-2xl border-emerald-200/80 bg-emerald-50/60 p-5">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <p className="text-sm font-medium text-emerald-900">
            Semua topikmu saat ini sudah mencapai akurasi minimal 70%. Pertahankan ritme belajarmu!
          </p>
        </GlassCard>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {topics.map((item) => (
            <article key={item.id}>
              <GlassCard className="flex h-full flex-col justify-between rounded-2xl p-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={SUBJECT_BADGE_TONE[item.subject]}>
                      {item.subject}
                    </Badge>
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-[#EA580C]">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Akurasi {item.accuracy}%
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.topic}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.recommendation}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <Link
                    href={item.actionHref}
                    className="text-xs font-semibold text-[#3B5BDB] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
                  >
                    {item.actionLabel}
                  </Link>
                </div>
              </GlassCard>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
