import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SubjectAccuracyChart } from "../../../components/ui/SubjectAccuracyChart";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { SubjectMastery, WeakTopicItem } from "../../../types/analytics";

interface AdminRemedialOverviewProps {
  classMastery: SubjectMastery[];
  remedialTopics: WeakTopicItem[];
}

export function AdminRemedialOverview({
  classMastery,
  remedialTopics,
}: AdminRemedialOverviewProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <SubjectAccuracyChart
          items={classMastery}
          title="Akurasi Kelas per Mata Pelajaran"
          subtitle="Agregat performa seluruh akun siswa terdaftar"
        />
      </div>
      <GlassCard className="flex flex-col justify-between rounded-2xl p-5 lg:col-span-5">
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            Topik Perlu Remedial (&lt; 70%)
          </h3>
          {remedialTopics.length === 0 ? (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Seluruh topik kelas sudah di atas ambang 70%.</span>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {remedialTopics.slice(0, 4).map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#F6F8FC] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {item.topic}
                    </p>
                    <Badge tone={SUBJECT_BADGE_TONE[item.subject]}>
                      {item.subject}
                    </Badge>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#EA580C]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {item.accuracy}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="mt-4 text-[11px] text-slate-400">
          Dihitung otomatis dari riwayat kuis &amp; latihan siswa.
        </p>
      </GlassCard>
    </div>
  );
}
