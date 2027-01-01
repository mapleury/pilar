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
    <section aria-label="Ringkasan kelas dan navigasi admin" className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <GlassCard key={m.label} className="rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">{m.label}</span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${m.tone}`}>
                {m.icon}
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A]">{m.value}</p>
            <p className="mt-1 text-xs text-[#64748B]">{m.note}</p>
          </GlassCard>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Panel manajemen admin"
        className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-sm"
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
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                selected
                  ? "bg-[#3B5BDB] text-white shadow-sm"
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
