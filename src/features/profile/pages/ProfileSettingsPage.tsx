"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Shell } from "@/components/Shell";
import { LogoutModal } from "@/components/LogoutModal";
import { useAvatarColor } from "@/components/avatar";
import { PageTransition } from "../../../components/ui/MotionPrimitives";
import { useAuth } from "../../auth/context/AuthContext";
import { AccessibilityCard } from "../components/AccessibilityCard";
import { AccountProfileCard } from "../components/AccountProfileCard";
import { AdminAccountCard } from "../components/AdminAccountCard";
import { ProfileSidebarNav } from "../components/ProfileSidebarNav";
import { StudyReminderCard } from "../components/StudyReminderCard";
import { useProfileSettings } from "../hooks/useProfileSettings";

export function ProfileSettingsPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const state = useProfileSettings();
  const [navigatingBack, setNavigatingBack] = useState(false);

  const [confirming, setConfirming] = useState(false);
  const [avatar, setAvatar] = useAvatarColor(user?.id);
  const isAdmin = user?.role === "admin";
  const backPath = isAdmin ? "/admin" : "/dasbor";
  const backLabel = isAdmin ? "Kembali ke Panel Admin" : "Kembali ke Dasbor";

  const handleBack = () => {
    setNavigatingBack(true);
    router.push(backPath);
  };

  const handleShellGo = (routeId: string) => {
    router.push(routeId === "home" ? "/dasbor" : `/dasbor#${routeId}`);
  };

  const handleLogout = async () => {
    await logout();
    router.push("/masuk");
  };

  return (
    <div className="pilar-surface pilar-dash min-h-screen">
      <Shell route="settings" go={handleShellGo}>
        <PageTransition>
          <main className="mx-auto max-w-6xl space-y-5 px-4 pb-24 pt-6 sm:px-6">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  {isAdmin ? "Pengaturan Admin" : "Profil & Pengaturan"}
                </h1>
                <p className="text-sm text-[#64748B]">
                  {isAdmin
                    ? "Kelola identitas akun serta preferensi kenyamanan tampilan panel admin."
                    : "Kelola informasi pelajar, target TKA, pengingat belajar, dan kenyamanan tampilan."}
                </p>
              </div>
              <button
                type="button"
                onClick={handleBack}
                disabled={navigatingBack}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-[#3B5BDB]/40 hover:text-[#3B5BDB] disabled:opacity-60 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                {navigatingBack ? "Membuka..." : backLabel}
              </button>
            </header>

            {state.statusMessage && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{state.statusMessage}</span>
              </div>
            )}

            <div className="grid items-start gap-5 lg:grid-cols-[17rem_1fr]">
              <ProfileSidebarNav
                fullName={state.fullName}
                email={user?.email ?? ""}
                avatar={avatar}
                isAdmin={isAdmin}
                onSelectAvatar={setAvatar}
                onRequestLogout={() => setConfirming(true)}
              />
              <div className="min-w-0 space-y-5">
            {isAdmin ? (
              <div id="akun" className="scroll-mt-4"><AdminAccountCard
                fullName={state.fullName}
                email={user?.email ?? "admin@pilar.id"}
                institution={state.school}
                isSaving={state.isSaving}
                onNameChange={state.setFullName}
                onInstitutionChange={state.setSchool}
                onSave={() => void state.saveAdminIdentity()}
              /></div>
            ) : (
              <div className="space-y-5">
                <div id="akun" className="scroll-mt-4"><AccountProfileCard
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
                  onSave={() => void state.saveAccountProfile()}
                /></div>

                <div id="pengingat" className="scroll-mt-4"><StudyReminderCard
                  settings={state.settings}
                  isSaving={state.isSaving}
                  onChange={state.setSettings}
                  onSave={() => void state.savePreferences()}
                /></div>
              </div>
            )}

            <div id="tampilan" className="scroll-mt-4"><AccessibilityCard
              accessibility={state.settings.accessibility}
              onUpdate={state.updateAccessibility}
            /></div>
              </div>
            </div>
            <LogoutModal open={confirming} onCancel={() => setConfirming(false)} onConfirm={handleLogout} />
          </main>
        </PageTransition>
      </Shell>
    </div>
  );
}
