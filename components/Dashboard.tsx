"use client";

import type { ReactNode } from "react";
import { subjectById, type SubjectId } from "@/lib/data";
import { groups } from "@/lib/groups";
import { DailyMissionsCard } from "@/src/features/dashboard/components/DailyMissionsCard";
import { MetricWidgetCard } from "@/src/features/dashboard/components/MetricWidgetCard";
import { SubjectProgressCard } from "@/src/features/dashboard/components/SubjectProgressCard";

export interface Stats {
  visited: Set<string>;
  best: Partial<Record<SubjectId, { score: number; total: number }>>;
}

type Go = (r: string) => void;

export function Bar({ v }: { v: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
      <div
        className="h-full rounded-full bg-[#3B5BDB] transition-all duration-500"
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

function percent(ids: SubjectId[], s: Stats): number {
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

function bestOf(ids: SubjectId[], s: Stats): string {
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

const METRICS = {
  streak: [1, 1, 1, 1, 0, 0, 0],
  xp: 340,
  next: 500,
  topics: [
    ["Fungsi Kuadrat", 82],
    ["Kinematika", 64],
    ["Kimia", 45],
  ] as const,
};

function TopicRows({ items }: { items: readonly (readonly [string, number])[] }) {
  return (
    <div className="space-y-3 text-sm">
      {items.map(([topic, value]) => (
        <div key={topic} className="space-y-1.5">
          <div className="flex justify-between">
            <span className="font-medium text-slate-700">{topic}</span>
            <span className="tabular-nums text-slate-500">{value}%</span>
          </div>
          <Bar v={value} />
        </div>
      ))}
    </div>
  );
}

function StatValue({ value, note }: { value: string; note: string }) {
  return (
    <>
      <p className="text-3xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{note}</p>
    </>
  );
}

function PillList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
        >
          {item}
        </span>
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

export function widgets(go: Go) {
  return {
    practice: (
      <MetricWidgetCard title="Latihan" meta="Kuis TKA" dataTour="practice">
        <p className="text-sm text-slate-600">
          Kuis per materi dengan tingkat kesulitan sesuai profilmu.
        </p>
        <ActionButton go={go} to="practice">Mulai latihan</ActionButton>
      </MetricWidgetCard>
    ),
    streak: (
      <MetricWidgetCard title="Streak harian" meta="Minggu ini">
        <StatValue value="4 hari" note="Belajar hari ini untuk menjaga streak." />
        <div className="mt-3.5 flex gap-1.5">
          {METRICS.streak.map((done, idx) => (
            <span
              key={idx}
              className={`h-6 flex-1 rounded-md ${done ? "bg-[#F97316]" : "bg-slate-200/80"}`}
            />
          ))}
        </div>
      </MetricWidgetCard>
    ),
    xp: (
      <MetricWidgetCard title="XP & pencapaian" meta="Level 3">
        <StatValue
          value={`${METRICS.xp} XP`}
          note={`${METRICS.next - METRICS.xp} XP lagi ke Level 4`}
        />
        <div className="my-3.5">
          <Bar v={(METRICS.xp / METRICS.next) * 100} />
        </div>
        <PillList items={["Kuis pertama", "3 hari beruntun"]} />
      </MetricWidgetCard>
    ),
    missions: <DailyMissionsCard />,
    tree: (
      <MetricWidgetCard title="Pohon produktivitas" meta="Tahap 3/8">
        <svg viewBox="0 0 120 90" className="mx-auto h-24" role="img" aria-label="Pohon tahap 3">
          <ellipse cx="60" cy="84" rx="36" ry="5" fill="#E2E8F0" />
          <rect x="55" y="48" width="10" height="36" rx="4" fill="#A66A45" />
          <circle cx="42" cy="44" r="20" fill="#3F9E6A" />
          <circle cx="78" cy="44" r="20" fill="#3F9E6A" />
          <circle cx="60" cy="28" r="24" fill="#55B87F" />
          <circle cx="70" cy="30" r="4" fill="#FC9F6E" />
        </svg>
        <p className="mt-1 text-center text-xs text-slate-500">
          Terus selesaikan misi untuk menumbuhkan pohon.
        </p>
      </MetricWidgetCard>
    ),
    accuracy: (
      <MetricWidgetCard title="Akurasi" meta="7 hari terakhir">
        <StatValue value="72%" note="Dari 58 jawaban tersimpan" />
      </MetricWidgetCard>
    ),
    time: (
      <MetricWidgetCard title="Waktu belajar" meta="Minggu ini">
        <StatValue value="3j 20m" note="Rata-rata 28 menit per hari" />
      </MetricWidgetCard>
    ),
    topics: (
      <MetricWidgetCard title="Performa per topik" meta="3 topik" wide>
        <TopicRows items={METRICS.topics} />
      </MetricWidgetCard>
    ),
    next: (
      <MetricWidgetCard title="Rekomendasi" meta="Prioritas" wide>
        <p className="text-sm text-slate-600">
          Ulangi materi Kimia untuk menaikkan akurasi dari 45% ke target 75%.
        </p>
        <ActionButton go={go} to="subject/chemistry">Buka Kimia</ActionButton>
      </MetricWidgetCard>
    ),
    videos: (
      <MetricWidgetCard title="Video belajar" meta="Pustaka">
        <p className="text-sm text-slate-500">Katalog video ringkas per topik sedang disiapkan.</p>
        <ActionButton go={go} to="library">Lihat pustaka</ActionButton>
      </MetricWidgetCard>
    ),
    games: (
      <MetricWidgetCard title="Belajar lewat game" meta="Interaktif">
        <p className="text-sm text-slate-500">Mini-game STEM interaktif segera hadir.</p>
        <ActionButton go={go} to="games">Lihat game</ActionButton>
      </MetricWidgetCard>
    ),
    rewards: (
      <MetricWidgetCard title="Hadiah & lencana" meta="Tukar XP" wide>
        <PillList items={["Tema pulau (500 XP)", "Lencana Fisika (800 XP)", "Pohon sakura (1200 XP)"]} />
      </MetricWidgetCard>
    ),
  };
}
