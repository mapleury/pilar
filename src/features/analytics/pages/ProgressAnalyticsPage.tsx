"use client";

import { useRouter } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageTransition } from "../../../components/ui/MotionPrimitives";
import { ActiveTkaPackagesSection } from "../components/ActiveTkaPackagesSection";
import { AnalyticsSummaryCards } from "../components/AnalyticsSummaryCards";
import { LearningHistorySection } from "../components/LearningHistorySection";
import { SubjectMasterySection } from "../components/SubjectMasterySection";
import { WeakTopicsSection } from "../components/WeakTopicsSection";
import { useProgressAnalytics } from "../hooks/useProgressAnalytics";

export function ProgressAnalyticsPage() {
  const router = useRouter();
  const state = useProgressAnalytics();

  const handleShellGo = (routeId: string) => {
    router.push(routeId === "home" ? "/dasbor" : `/dasbor#${routeId}`);
  };

  return (
    <div className="pilar-surface pilar-grid-bg min-h-screen">
      <Shell route="stats" go={handleShellGo}>
        <PageTransition>
          <main className="mx-auto max-w-6xl space-y-7 px-4 pb-24 pt-6 sm:px-6">
          <header className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Riwayat &amp; Analitik Progres
            </h1>
            <p className="text-sm text-[#64748B]">
              Pantau penguasaan materi, akurasi latihan, dan topik prioritas untuk persiapan TKA.
            </p>
          </header>

          <AnalyticsSummaryCards overall={state.overall} />
          <SubjectMasterySection items={state.subjectMastery} />
          <WeakTopicsSection topics={state.weakTopics} />
          <ActiveTkaPackagesSection packages={state.activeQuizzes} />
          <LearningHistorySection
            entries={state.filteredHistory}
            selectedSubject={state.selectedSubject}
            onSelectSubject={state.setSelectedSubject}
          />
          </main>
        </PageTransition>
      </Shell>
    </div>
  );
}
