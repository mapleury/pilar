"use client";

import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Shell } from "@/components/Shell";
import { Sparks } from "@/components/ui/Sparks";
import { PageTransition } from "../../../components/ui/MotionPrimitives";
import { useAuth } from "../../auth/context/AuthContext";
import { AdminAccessNotice } from "../components/AdminAccessNotice";
import { AdminContentTab } from "../components/AdminContentTab";
import { AdminQuizzesTab } from "../components/AdminQuizzesTab";
import { AdminStudentsTab } from "../components/AdminStudentsTab";
import { AdminSummaryCards } from "../components/AdminSummaryCards";
import { useAdminDashboard } from "../hooks/useAdminDashboard";

export function AdminDashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const state = useAdminDashboard();

  const handleShellGo = (routeId: string) => {
    router.push(routeId === "home" ? "/dasbor" : `/dasbor#${routeId}`);
  };

  if (user?.role !== "admin") {
    return (
      <div className="pilar-surface pilar-dash pilar-compact min-h-screen">
        <Shell route="admin" go={handleShellGo}>
          <PageTransition>
            <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6">
              <AdminAccessNotice />
            </main>
          </PageTransition>
        </Shell>
      </div>
    );
  }

  return (
    <div className="pilar-surface pilar-dash pilar-compact min-h-screen">
      <Shell route="admin" go={handleShellGo}>
        <Sparks />
        <PageTransition>
          <main className="mx-auto relative max-w-6xl space-y-4 px-4 pb-24 pt-6 sm:px-6">
            <header className="space-y-1 rounded-3xl border border-slate-200 bg-gradient-to-t from-blue-100 via-blue-50 to-white px-6 py-5">
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Dasbor Admin
              </h1>
              <p className="text-sm text-[#64748B]">
                Kelola akun siswa, materi rumus, bank kuis TKA, serta pantau topik yang memerlukan remedial.
              </p>
            </header>

            {state.feedback && (
              <div role="status" className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{state.feedback}</span>
              </div>
            )}

            {state.errorMsg && (
              <div role="alert" className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{state.errorMsg}</span>
              </div>
            )}

            <AdminSummaryCards
              studentCount={state.studentCount}
              formulaCount={state.formulas.length}
              videoCount={state.videos.length}
              activeQuizCount={state.activeQuizCount}
              averageAccuracy={state.classOverall.overallAccuracy}
              activeTab={state.activeTab}
              onTabChange={state.setActiveTab}
            />

            {state.activeTab === "students" && (
              <AdminStudentsTab
                users={state.users}
                classMastery={state.classMastery}
                remedialTopics={state.remedialTopics}
                onDeleteStudent={state.removeStudent}
              />
            )}

            {state.activeTab === "content" && (
              <AdminContentTab
                formulas={state.formulas}
                videos={state.videos}
                onAddFormula={state.createFormula}
                onDeleteFormula={state.removeFormula}
                onAddVideo={state.createVideo}
                onDeleteVideo={state.removeVideo}
              />
            )}

            {state.activeTab === "quizzes" && (
              <AdminQuizzesTab
                quizzes={state.quizzes}
                onAddQuiz={state.createQuiz}
                onToggleStatus={state.toggleQuiz}
                onDeleteQuiz={state.removeQuiz}
              />
            )}
          </main>
        </PageTransition>
      </Shell>
    </div>
  );
}
