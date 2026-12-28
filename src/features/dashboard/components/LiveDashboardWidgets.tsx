"use client";

import Link from "next/link";
import { useDashboardMetrics } from "../hooks/useDashboardMetrics";
import { MetricWidgetCard } from "./MetricWidgetCard";

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
      <div
        className="h-full rounded-full bg-[#3B5BDB] transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function LiveStreakCard() {
  const { gamification } = useDashboardMetrics();
  return (
    <MetricWidgetCard title="Streak harian" meta="Minggu ini">
      <p className="text-3xl font-bold tracking-tight text-slate-900">
        {gamification.streakDays} hari
      </p>
      <p className="mt-1 text-xs text-slate-500">
        {gamification.streakDays > 0
          ? "Belajar hari ini untuk menjaga streak."
          : "Mulai 1 sesi belajar untuk memulai streak."}
      </p>
      <div className="mt-3.5 flex gap-1.5">
        {gamification.streakBoxes.map((done, idx) => (
          <span
            key={idx}
            className={`h-6 flex-1 rounded-md ${done ? "bg-[#F97316]" : "bg-slate-200/80"}`}
          />
        ))}
      </div>
    </MetricWidgetCard>
  );
}

export function LiveXpCard() {
  const { gamification } = useDashboardMetrics();
  const remaining = gamification.nextLevelXp - gamification.xp;
  return (
    <MetricWidgetCard title="XP & pencapaian" meta={`Level ${gamification.level}`}>
      <p className="text-3xl font-bold tracking-tight text-slate-900">
        {gamification.xp} XP
      </p>
      <p className="mt-1 text-xs text-slate-500">
        {remaining} XP lagi ke Level {gamification.level + 1}
      </p>
      <div className="my-3.5">
        <ProgressBar value={gamification.levelProgressPercent} />
      </div>
      <p className="text-xs text-slate-500">
        Diperbarui otomatis dari kuis, video, &amp; misi harianmu.
      </p>
    </MetricWidgetCard>
  );
}

export function LiveTreeCard() {
  const { gamification } = useDashboardMetrics();
  return (
    <MetricWidgetCard
      title="Pohon produktivitas"
      meta={`Tahap ${gamification.treeStage}/8`}
    >
      <svg viewBox="0 0 120 90" className="mx-auto h-24" role="img" aria-label={`Pohon tahap ${gamification.treeStage}`}>
        <ellipse cx="60" cy="84" rx="36" ry="5" fill="#E2E8F0" />
        <rect x="55" y="48" width="10" height="36" rx="4" fill="#A66A45" />
        <circle cx="42" cy="44" r="20" fill="#3F9E6A" />
        <circle cx="78" cy="44" r="20" fill="#3F9E6A" />
        <circle cx="60" cy="28" r="24" fill="#55B87F" />
        <circle cx="70" cy="30" r="4" fill="#FC9F6E" />
      </svg>
      <p className="mt-1 text-center text-xs text-slate-500">
        Selesaikan sesi belajar untuk menumbuhkan pohon.
      </p>
    </MetricWidgetCard>
  );
}

export function LiveAccuracyCard() {
  const { overall } = useDashboardMetrics();
  return (
    <MetricWidgetCard title="Akurasi" meta="Per akun">
      <p className="text-3xl font-bold tracking-tight text-slate-900">
        {overall.overallAccuracy}%
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Dari {overall.completedSessions} sesi tercatat
      </p>
    </MetricWidgetCard>
  );
}

export function LiveStudyTimeCard() {
  const { overall } = useDashboardMetrics();
  return (
    <MetricWidgetCard title="Waktu belajar" meta="Total akun">
      <p className="text-3xl font-bold tracking-tight text-slate-900">
        {overall.formattedStudyTime}
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Sinkron dengan halaman Riwayat &amp; Analitik
      </p>
    </MetricWidgetCard>
  );
}

export function LiveSubjectPerfCard() {
  const { subjectMastery } = useDashboardMetrics();
  return (
    <MetricWidgetCard title="Performa per mapel" meta="3 mapel" wide>
      <div className="space-y-3 text-sm">
        {subjectMastery.map((item) => (
          <div key={item.subject} className="space-y-1.5">
            <div className="flex justify-between">
              <span className="font-medium text-slate-700">{item.subject}</span>
              <span className="tabular-nums text-slate-500">
                {item.accuracyPercent}%
              </span>
            </div>
            <ProgressBar value={item.accuracyPercent} />
          </div>
        ))}
      </div>
    </MetricWidgetCard>
  );
}

export function LiveRecommendationCard() {
  const { weakTopics } = useDashboardMetrics();
  const topWeak = weakTopics[0];
  return (
    <MetricWidgetCard title="Rekomendasi" meta="Prioritas" wide>
      {topWeak ? (
        <>
          <p className="text-sm text-slate-600">
            Fokus ulangi <strong>{topWeak.topic}</strong> ({topWeak.subject}) — akurasimu masih {topWeak.accuracy}%.
          </p>
          <Link
            href={topWeak.actionHref}
            className="btn-primary mt-4 inline-block rounded-full px-4 py-2 text-xs font-semibold"
          >
            {topWeak.actionLabel}
          </Link>
        </>
      ) : (
        <>
          <p className="text-sm text-slate-600">
            Belum ada topik lemah. Lanjutkan eksplorasi rumus, video, atau kuis untuk menambah progres akunmu.
          </p>
          <Link
            href="/riwayat"
            className="btn-primary mt-4 inline-block rounded-full px-4 py-2 text-xs font-semibold"
          >
            Lihat Riwayat →
          </Link>
        </>
      )}
    </MetricWidgetCard>
  );
}
