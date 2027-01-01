import type { ReactNode } from "react";
import { BookOpen, ClipboardList, Target, Users } from "lucide-react";
import { GlassCard } from "../../../components/ui/GlassCard";
import type { AdminTab } from "../../../types/admin";

const ADMIN_TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "students", label: "Siswa & Remedial" },
  { id: "content", label: "Rumus & Video" },
  { id: "quizzes", label: "Bank Kuis TKA" },
];

interface AdminSummaryCardsProps {
  studentCount: number;
  formulaCount: number;
  videoCount: number;
  activeQuizCount: number;
  averageAccuracy: number;
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
}

export function AdminSummaryCards({
  studentCount,
  formulaCount,
  videoCount,
  activeQuizCount,
  averageAccuracy,
  activeTab,
  onTabChange,
}: AdminSummaryCardsProps) {
  const metrics: Array<{ label: string; value: string; note: string; icon: ReactNode; tone: string }> = [
    {
      label: "Total Siswa",
      value: `${studentCount}`,
      note: "Akun pelajar terdaftar",
      icon: <Users className="h-4 w-4" />,
      tone: "bg-[#3B5BDB]/10 text-[#3B5BDB]",
    },
    {
      label: "Rumus & Video",
      value: `${formulaCount + videoCount}`,
      note: `${formulaCount} rumus · ${videoCount} video`,
      icon: <BookOpen className="h-4 w-4" />,
      tone: "bg-[#F97316]/10 text-[#F97316]",
    },
    {
      label: "Paket Kuis Aktif",
      value: `${activeQuizCount}`,
      note: "Tampil untuk pelajar",
      icon: <ClipboardList className="h-4 w-4" />,
      tone: "bg-emerald-500/10 text-emerald-600",
    },
    {
      label: "Rata-rata Akurasi",
      value: `${averageAccuracy}%`,
      note: "Agregat seluruh siswa",
      icon: <Target className="h-4 w-4" />,
      tone: "bg-slate-900/5 text-slate-700",
    },
  ];

  return (
    <section aria-label="Ringkasan kelas dan navigasi admin" className="space-y-3">
      <div className="grid gap-3 grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <GlassCard key={m.label} className="flex items-center gap-3">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${m.tone}`}>{m.icon}</span>
            <div className="min-w-0">
              <p className="text-2xl font-extrabold leading-tight text-slate-900">{m.value}</p>
              <p className="truncate text-xs font-semibold text-slate-600" title={m.note}>{m.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Panel manajemen admin"
        className="inline-flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1"
      >
        {ADMIN_TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onTabChange(tab.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                selected
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
