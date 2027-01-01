import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SubjectAccuracyChart } from "../../../components/ui/SubjectAccuracyChart";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { SubjectMastery } from "../../../types/analytics";
import type { SubjectKey } from "../../../types/resources";

const SUBJECT_BAR_CLASS: Record<SubjectKey, string> = {
  Matematika: "bg-[#3B5BDB]",
  Fisika: "bg-[#F97316]",
  Kimia: "bg-emerald-500",
};

interface SubjectMasterySectionProps {
  items: SubjectMastery[];
}

export function SubjectMasterySection({ items }: SubjectMasterySectionProps) {
  return (
    <section aria-label="Penguasaan per mata pelajaran" className="space-y-3">
      <h2 className="text-lg font-bold text-slate-900">
        Penguasaan per Mata Pelajaran
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.subject}>
            <GlassCard className="flex h-full flex-col justify-between rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <Badge tone={SUBJECT_BADGE_TONE[item.subject]}>
                  {item.subject}
                </Badge>
                <span className="text-lg font-bold tabular-nums text-slate-900">
                  {item.masteryPercent}%
                </span>
              </div>

              <div className="my-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${SUBJECT_BAR_CLASS[item.subject]}`}
                  style={{ width: `${item.masteryPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Akurasi:{" "}
                  <strong className="text-slate-800">
                    {item.accuracyPercent}%
                  </strong>
                </span>
                <span>{item.completedSessions} sesi selesai</span>
              </div>
            </GlassCard>
          </article>
        ))}
      </div>

      <SubjectAccuracyChart items={items} />
    </section>
  );
}
