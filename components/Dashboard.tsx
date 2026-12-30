"use client";

import type { ReactNode } from "react";
import NextLink from "next/link";
import { subjectById, type SubjectId } from "@/lib/data";
import { groups } from "@/lib/groups";
import { defaultGamification, type GamificationState } from "@/lib/gamification";
import { DailyMissionsCard } from "@/src/features/dashboard/components/DailyMissionsCard";
import {
  LiveAccuracyCard,
  LiveRecommendationCard,
  LiveStreakCard,
  LiveStudyTimeCard,
  LiveSubjectPerfCard,
  LiveTreeCard,
  LiveXpCard,
} from "@/src/features/dashboard/components/LiveDashboardWidgets";
import { MetricWidgetCard } from "@/src/features/dashboard/components/MetricWidgetCard";
import { SubjectProgressCard } from "@/src/features/dashboard/components/SubjectProgressCard";

export interface Stats {
  visited: Set<string>;
  best: Partial<Record<SubjectId, { score: number; total: number }>>;
}

type Go = (r: string) => void;

export const Bar = ({ v }: { v: number }) => (
  <div className="h-2 overflow-hidden rounded-full bg-soft">
    <div
      className="h-full rounded-full bg-accent transition-all duration-500"
      style={{ width: `${v}%` }}
    />
  </div>
);

export function percent(ids: SubjectId[], s: Stats): number {
  const total = ids.reduce((n, id) => n + subjectById(id).topics.length + 1, 0);
  const done = ids.reduce(
    (n, id) =>
      n +
      [...s.visited].filter((k) => k.startsWith(`${id}-`)).length +
      (s.best[id] ? 1 : 0),
    0
  );
  return Math.round((done / total) * 100);
}

export function bestOf(ids: SubjectId[], s: Stats): string {
  const all = ids.flatMap((id) =>
    s.best[id]
      ? [Math.round((s.best[id]!.score / s.best[id]!.total) * 100)]
      : []
  );
  return all.length ? `${Math.max(...all)}%` : "Belum ada";
}

export function Subjects({ stats, go }: { stats: Stats; go: Go }) {
  return (
    <div data-tour="subjects" className="grid items-stretch gap-4 md:grid-cols-3">
      {groups.map((g) => (
        <SubjectProgressCard
          key={g.id}
          id={g.id}
          title={g.title}
          progress={percent(g.subjects, stats)}
          bestQuiz={bestOf(g.subjects, stats)}
          subItems={g.subjects.map((id) => ({
            id,
            title: subjectById(id).title,
            progress: percent([id], stats),
            bestQuiz: bestOf([id], stats),
          }))}
          onClick={() => go(`subject/${g.id}`)}
        />
      ))}
    </div>
  );
}

function ActionButton({
  go,
  to,
  children,
}: {
  go: Go;
  to: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className="btn-primary mt-4 rounded-full px-4 py-2 text-xs font-semibold"
    >
      {children}
    </button>
  );
}

export function widgets(
  go: Go,
  _gamification: GamificationState = defaultGamification()
) {
  return {
    practice: (
      <MetricWidgetCard title="Latihan" meta="Kuis TKA" dataTour="practice">
        <p className="text-sm text-slate-600">
          Kuis per materi dengan tingkat kesulitan sesuai profilmu.
        </p>
        <ActionButton go={go} to="practice">Mulai latihan</ActionButton>
      </MetricWidgetCard>
    ),
    streak: <LiveStreakCard />,
    xp: <LiveXpCard />,
    missions: <DailyMissionsCard />,
    tree: <LiveTreeCard />,
    accuracy: <LiveAccuracyCard />,
    time: <LiveStudyTimeCard />,
    topics: <LiveSubjectPerfCard />,
    next: <LiveRecommendationCard />,
    videos: (
      <MetricWidgetCard title="Rumus & video" meta="Pustaka">
        <p className="text-sm text-slate-600">
          Cari rumus inti dan tonton video ringkas Matematika, Fisika, serta Kimia.
        </p>
        <NextLink
          href="/rumus-video"
          className="btn-primary mt-4 inline-block rounded-full px-4 py-2 text-xs font-semibold"
        >
          Buka pustaka
        </NextLink>
      </MetricWidgetCard>
    ),
    games: (
      <MetricWidgetCard title="Belajar lewat game" meta="Interaktif">
        <p className="text-sm text-slate-600">
          Teka-teki, fisika, rakit molekul, misi berwaktu, &amp; boss challenge.
        </p>
        <ActionButton go={go} to="games">Mainkan game</ActionButton>
      </MetricWidgetCard>
    ),
    rewards: (
      <MetricWidgetCard title="Hadiah & lencana" meta="Tukar XP" wide>
        <div className="flex flex-wrap gap-2">
          {["Tema pulau (500 XP)", "Lencana Fisika (800 XP)", "Pohon sakura (1200 XP)"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
            >
              {item}
            </span>
          ))}
        </div>
      </MetricWidgetCard>
    ),
  };
}
