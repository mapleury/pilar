import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SelectableChip } from "../../../components/ui/SelectableChip";
import {
  SUBJECT_BADGE_TONE,
  SUBJECT_FILTERS,
} from "../../../data/learningResourcesData";
import type { HistoryEntry } from "../../../types/analytics";
import type { SubjectFilter } from "../../../types/resources";

function formatShortDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getScoreBadgeClass(accuracy: number): string {
  if (accuracy >= 80) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (accuracy >= 70) return "bg-[#3B5BDB]/10 text-[#3B5BDB] border-[#3B5BDB]/20";
  return "bg-orange-50 text-[#EA580C] border-orange-200";
}

interface LearningHistorySectionProps {
  entries: HistoryEntry[];
  selectedSubject: SubjectFilter;
  onSelectSubject: (subject: SubjectFilter) => void;
}

export function LearningHistorySection({
  entries,
  selectedSubject,
  onSelectSubject,
}: LearningHistorySectionProps) {
  return (
    <section aria-label="Riwayat belajar dan kuis" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-900">
          Riwayat Belajar &amp; Kuis
        </h2>
        <div className="flex flex-wrap gap-2">
          {SUBJECT_FILTERS.map((subject) => (
            <SelectableChip
              key={subject}
              label={subject}
              selected={selectedSubject === subject}
              onClick={() => onSelectSubject(subject)}
            />
          ))}
        </div>
      </div>

      <GlassCard className="overflow-hidden rounded-2xl">
        {entries.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Belum ada catatan belajar untuk mata pelajaran {selectedSubject}.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th scope="col" className="px-5 py-3.5">Tanggal</th>
                  <th scope="col" className="px-5 py-3.5">Topik &amp; Jenis</th>
                  <th scope="col" className="px-5 py-3.5">Mapel</th>
                  <th scope="col" className="px-5 py-3.5">Durasi</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Akurasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {entries.map((entry) => (
                  <tr key={entry.id} className="transition hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs text-slate-500">
                      {formatShortDate(entry.date)}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">{entry.topic}</p>
                      <p className="text-xs text-slate-500">{entry.activityType}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge tone={SUBJECT_BADGE_TONE[entry.subject]}>
                        {entry.subject}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs font-medium text-slate-600">
                      {entry.durationMinutes} menit
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums ${getScoreBadgeClass(entry.accuracy)}`}
                      >
                        {entry.accuracy}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </section>
  );
}
