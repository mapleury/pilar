"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, LogOut } from "lucide-react";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { GlassCard } from "../../../components/ui/GlassCard";
import { useAuth } from "../../auth/context/AuthContext";
import { AccountProfileCard } from "../components/AccountProfileCard";
import { AccessibilityCard } from "../components/AccessibilityCard";
import { StudyReminderCard } from "../components/StudyReminderCard";
import { useProfileSettings } from "../hooks/useProfileSettings";

export function ProfileSettingsPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const state = useProfileSettings();

  const handleLogout = async () => {
    await logout();
    router.push("/masuk");
  };

  return (
    <div className="pilar-surface pilar-grid-bg min-h-screen pb-16">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]">
            <BrandLogo size="sm" />
          </Link>
          <Link
            href="/dasbor"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Dasbor
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-8 sm:px-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Profil &amp; Pengaturan
          </h1>
          <p className="text-sm text-slate-600">
            Kelola informasi pelajar, target TKA, pengingat belajar, dan kenyamanan tampilan.
          </p>
        </div>

        {state.statusMessage && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{state.statusMessage}</span>
          </div>
        )}

        <AccountProfileCard
          fullName={state.fullName}
          school={state.school}
          grade={state.grade}
          targets={state.targets}
          difficulty={state.difficulty}
          isSaving={state.isSaving}
          onNameChange={state.setFullName}
          onSchoolChange={state.setSchool}
          onGradeChange={state.setGrade}
          onToggleTarget={state.toggleTarget}
          onDifficultyChange={state.setDifficulty}
          onSave={state.saveAccountProfile}
        />

        <StudyReminderCard
          settings={state.settings}
          isSaving={state.isSaving}
          onChange={state.setSettings}
          onSave={state.savePreferences}
        />

        <AccessibilityCard
          accessibility={state.settings.accessibility}
          onUpdate={state.updateAccessibility}
        />

        <GlassCard className="flex flex-wrap items-center justify-between gap-4 border-rose-200/80 p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900">Zona Akun</h2>
            <p className="text-xs text-slate-500">
              Keluar dari sesi aktif pada perangkat ini.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <LogOut className="h-4 w-4" />
            Keluar dari Akun
          </button>
        </GlassCard>
      </main>
    </div>
  );
}
