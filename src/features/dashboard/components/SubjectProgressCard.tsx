import type { ReactNode } from "react";
import { Atom, Calculator, FlaskConical } from "lucide-react";

type SubjectKey = "math" | "physics" | "chemistry";

interface SubjectStyle {
  icon: ReactNode;
  badgeClass: string;
  barClass: string;
}

const SUBJECT_STYLES: Record<SubjectKey, SubjectStyle> = {
  math: {
    icon: <Calculator className="h-4 w-4" />,
    badgeClass: "bg-[#3B5BDB]/10 text-[#3B5BDB]",
    barClass: "bg-[#3B5BDB]",
  },
  physics: {
    icon: <Atom className="h-4 w-4" />,
    badgeClass: "bg-[#F97316]/10 text-[#F97316]",
    barClass: "bg-[#F97316]",
  },
  chemistry: {
    icon: <FlaskConical className="h-4 w-4" />,
    badgeClass: "bg-emerald-500/10 text-emerald-600",
    barClass: "bg-emerald-500",
  },
};

export interface SubjectSubItem {
  id: string;
  title: string;
  progress: number;
  bestQuiz: string;
}

interface SubjectProgressCardProps {
  id: SubjectKey;
  title: string;
  progress: number;
  bestQuiz: string;
  subItems: SubjectSubItem[];
  onClick: () => void;
}

export function SubjectProgressCard({
  id,
  title,
  progress,
  bestQuiz,
  subItems,
  onClick,
}: SubjectProgressCardProps) {
  const style = SUBJECT_STYLES[id];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-5 text-left shadow-sm shadow-slate-900/[0.03] transition duration-200 hover:-translate-y-0.5 hover:border-[#3B5BDB]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
    >
      <div className="w-full space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.badgeClass}`}
            >
              {style.icon}
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              {title}
            </span>
          </div>
          <span className="text-sm font-bold tabular-nums text-slate-700">
            {progress}%
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Progres modul</span>
            <span>Skor terbaik: <strong className="text-slate-700">{bestQuiz}</strong></span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
            <div
              className={`h-full rounded-full transition-all duration-500 ${style.barClass}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 w-full space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {subItems.map((sub) => (
          <div key={sub.id} className="flex items-center justify-between gap-2">
            <span className="truncate">{sub.title}</span>
            <span className="shrink-0 tabular-nums text-slate-600">
              {sub.progress}% · {sub.bestQuiz}
            </span>
          </div>
        ))}
      </div>
    </button>
  );
}
