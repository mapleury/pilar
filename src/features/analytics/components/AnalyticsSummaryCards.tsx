import type { ReactNode } from "react";
import { Award, CheckCircle2, Clock, Target } from "lucide-react";
import { GlassCard } from "../../../components/ui/GlassCard";
import type { OverallAnalytics } from "../../../types/analytics";

interface SummaryMetricItem {
  label: string;
  value: string;
  note: string;
  icon: ReactNode;
  iconClass: string;
}

interface AnalyticsSummaryCardsProps {
  overall: OverallAnalytics;
}

export function AnalyticsSummaryCards({ overall }: AnalyticsSummaryCardsProps) {
  const cards: SummaryMetricItem[] = [
    {
      label: "Penguasaan Rata-rata",
      value: `${overall.averageMastery}%`,
      note: "Gabungan 3 mata pelajaran",
      icon: <Award className="h-4 w-4" />,
      iconClass: "bg-[#3B5BDB]/10 text-[#3B5BDB]",
    },
    {
      label: "Akurasi Kuis",
      value: `${overall.overallAccuracy}%`,
      note: "Rata-rata seluruh sesi",
      icon: <Target className="h-4 w-4" />,
      iconClass: "bg-[#F97316]/10 text-[#F97316]",
    },
    {
      label: "Total Waktu Belajar",
      value: overall.formattedStudyTime,
      note: "Akumulasi sesi tercatat",
      icon: <Clock className="h-4 w-4" />,
      iconClass: "bg-emerald-500/10 text-emerald-600",
    },
    {
      label: "Sesi Selesai",
      value: `${overall.completedSessions}`,
      note: "Kuis, simulasi & latihan",
      icon: <CheckCircle2 className="h-4 w-4" />,
      iconClass: "bg-slate-900/5 text-slate-700",
    },
  ];

  return (
    <section aria-label="Ringkasan performa" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <GlassCard key={card.label} className="rounded-2xl p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-500">
              {card.label}
            </span>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-xl ${card.iconClass}`}
            >
              {card.icon}
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            {card.value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{card.note}</p>
        </GlassCard>
      ))}
    </section>
  );
}
