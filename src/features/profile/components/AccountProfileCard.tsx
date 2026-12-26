import { GraduationCap, User } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { FormInput } from "../../../components/ui/FormInput";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SelectableChip } from "../../../components/ui/SelectableChip";
import {
  DIFFICULTY_OPTIONS,
  GRADE_OPTIONS,
  TARGET_SUBJECT_OPTIONS,
} from "../../../data/onboardingData";
import type {
  DifficultyLevel,
  GradeOption,
  TargetSubject,
} from "../../../types/auth";

interface AccountProfileCardProps {
  fullName: string;
  school: string;
  grade: GradeOption;
  targets: TargetSubject[];
  difficulty: DifficultyLevel;
  isSaving: boolean;
  onNameChange: (value: string) => void;
  onSchoolChange: (value: string) => void;
  onGradeChange: (value: GradeOption) => void;
  onToggleTarget: (value: TargetSubject) => void;
  onDifficultyChange: (value: DifficultyLevel) => void;
  onSave: () => void;
}

export function AccountProfileCard({
  fullName,
  school,
  grade,
  targets,
  difficulty,
  isSaving,
  onNameChange,
  onSchoolChange,
  onGradeChange,
  onToggleTarget,
  onDifficultyChange,
  onSave,
}: AccountProfileCardProps) {
  return (
    <GlassCard className="p-6 sm:p-7">
      <div className="mb-5 space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Akun &amp; Profil Pelajar
        </h2>
        <p className="text-xs text-slate-500">
          Data ini ditampilkan di Dasbor dan digunakan untuk menyesuaikan rekomendasi belajar.
        </p>
      </div>

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="settings-name"
            label="Nama Lengkap"
            leftIcon={<User className="h-4 w-4" />}
            value={fullName}
            onChange={(e) => onNameChange(e.target.value)}
          />
          <FormInput
            id="settings-school"
            label="Asal Sekolah"
            leftIcon={<GraduationCap className="h-4 w-4" />}
            value={school}
            onChange={(e) => onSchoolChange(e.target.value)}
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-slate-700">Kelas</legend>
          <div className="flex flex-wrap gap-2">
            {GRADE_OPTIONS.map((item) => (
              <SelectableChip
                key={item}
                label={item}
                selected={grade === item}
                onClick={() => onGradeChange(item)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-slate-700">Target Belajar</legend>
          <div className="flex flex-wrap gap-2">
            {TARGET_SUBJECT_OPTIONS.map((item) => (
              <SelectableChip
                key={item}
                label={item}
                selected={targets.includes(item)}
                onClick={() => onToggleTarget(item)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-slate-700">Tingkat Kesulitan</legend>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTY_OPTIONS.map((item) => (
              <SelectableChip
                key={item.value}
                label={item.title}
                selected={difficulty === item.value}
                onClick={() => onDifficultyChange(item.value)}
              />
            ))}
          </div>
        </fieldset>

        <div className="pt-1">
          <Button type="button" onClick={onSave} disabled={isSaving}>
            {isSaving ? "Menyimpan..." : "Simpan Profil"}
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
