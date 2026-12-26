"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { FormInput } from "../../../components/ui/FormInput";
import { SelectableChip } from "../../../components/ui/SelectableChip";
import {
  DIFFICULTY_OPTIONS,
  GRADE_OPTIONS,
  TARGET_SUBJECT_OPTIONS,
} from "../../../data/onboardingData";
import { useAuth } from "../context/AuthContext";
import { useOnboardingForm } from "../hooks/useOnboardingForm";
import { AuthCenteredLayout } from "../layouts/AuthCenteredLayout";

export function OnboardingPage() {
  const router = useRouter();
  const { saveOnboarding } = useAuth();

  const form = useOnboardingForm({
    onComplete: async (profile) => {
      const result = await saveOnboarding(profile);
      if (!result.success) {
        return result.error ?? "Gagal menyimpan pengaturan awal.";
      }
      router.push("/dasbor");
      return null;
    },
  });

  const completedCount =
    (form.school.trim().length > 0 ? 1 : 0) +
    (form.grade ? 1 : 0) +
    (form.targets.length > 0 ? 1 : 0) +
    (form.difficulty ? 1 : 0);
  const progressPercent = Math.round((completedCount / 4) * 100);

  return (
    <AuthCenteredLayout maxWidthClass="max-w-[640px]">
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between">
          <Badge tone="blue">Langkah 1 dari 2</Badge>
          <span className="text-xs font-semibold text-slate-600">
            {progressPercent}% selesai
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#3B5BDB] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <h1 className="pt-1 text-2xl font-bold tracking-tight text-slate-900">
          Pengaturan Awal Belajar
        </h1>
        <p className="text-sm text-slate-600">
          Sesuaikan profil belajarmu agar rekomendasi modul 3D dan soal TKA lebih tepat.
        </p>
      </div>

      <form onSubmit={form.handleSubmit} className="space-y-6" noValidate>
        <FormInput
          id="onboarding-school"
          label="Asal Sekolah"
          placeholder="Contoh: SMA Negeri 3 Bandung"
          leftIcon={<GraduationCap className="h-4 w-4" />}
          value={form.school}
          onChange={(e) => form.setSchool(e.target.value)}
          error={form.error ?? undefined}
        />

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-slate-700">Kelas</legend>
          <div className="flex flex-wrap gap-2.5">
            {GRADE_OPTIONS.map((item) => (
              <SelectableChip
                key={item}
                label={item}
                selected={form.grade === item}
                onClick={() => form.setGrade(item)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-slate-700">
            Target Belajar (pilih satu atau lebih)
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {TARGET_SUBJECT_OPTIONS.map((subject) => (
              <SelectableChip
                key={subject}
                label={subject}
                selected={form.targets.includes(subject)}
                onClick={() => form.toggleTarget(subject)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-slate-700">
            Tingkat Kesulitan Awal
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {DIFFICULTY_OPTIONS.map((option) => {
              const active = form.difficulty === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => form.setDifficulty(option.value)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                    active
                      ? "border-[#3B5BDB] bg-[#3B5BDB]/5 shadow-sm"
                      : "border-slate-200/80 bg-white hover:border-slate-300"
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900">{option.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <Button type="submit" fullWidth size="lg" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Menyimpan..." : "Masuk ke Dashboard"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthCenteredLayout>
  );
}
