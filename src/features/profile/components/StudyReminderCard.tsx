import { Bell, Calendar } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SelectableChip } from "../../../components/ui/SelectableChip";
import { getDaysUntilTka } from "../../../services/profileService";
import type { ProfileSettings } from "../../../types/auth";

const STUDY_DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

interface StudyReminderCardProps {
  settings: ProfileSettings;
  isSaving: boolean;
  onChange: (next: ProfileSettings) => void;
  onSave: () => void;
}

export function StudyReminderCard({
  settings,
  isSaving,
  onChange,
  onSave,
}: StudyReminderCardProps) {
  const remainingDays = getDaysUntilTka(settings.tkaTargetDate);

  const toggleDay = (day: string) => {
    const current = settings.studyReminder.days;
    const nextDays = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day];
    onChange({
      ...settings,
      studyReminder: { ...settings.studyReminder, days: nextDays },
    });
  };

  return (
    <GlassCard className="p-6 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Target TKA &amp; Pengingat Belajar
          </h2>
          <p className="text-xs text-slate-500">
            Hitung mundur TKA akan otomatis tampil di halaman Dasbor.
          </p>
        </div>
        {remainingDays !== null && (
          <Badge tone="orange">H-{remainingDays} menuju TKA</Badge>
        )}
      </div>

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="tka-date"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Calendar className="h-4 w-4 text-[#3B5BDB]" />
              Tanggal Target TKA
            </label>
            <input
              id="tka-date"
              type="date"
              value={settings.tkaTargetDate}
              onChange={(e) =>
                onChange({ ...settings, tkaTargetDate: e.target.value })
              }
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#3B5BDB] focus:outline-none focus:ring-4 focus:ring-[#3B5BDB]/15"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reminder-time"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Bell className="h-4 w-4 text-[#F97316]" />
              Jam Pengingat Harian
            </label>
            <input
              id="reminder-time"
              type="time"
              value={settings.studyReminder.time}
              disabled={!settings.studyReminder.enabled}
              onChange={(e) =>
                onChange({
                  ...settings,
                  studyReminder: {
                    ...settings.studyReminder,
                    time: e.target.value,
                  },
                })
              }
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 disabled:opacity-50 focus:border-[#3B5BDB] focus:outline-none focus:ring-4 focus:ring-[#3B5BDB]/15"
            />
          </div>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={settings.studyReminder.enabled}
            onChange={(e) =>
              onChange({
                ...settings,
                studyReminder: {
                  ...settings.studyReminder,
                  enabled: e.target.checked,
                },
              })
            }
            className="h-4 w-4 rounded border-slate-300 text-[#3B5BDB] focus:ring-[#3B5BDB]"
          />
          Aktifkan pengingat belajar harian
        </label>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-slate-700">Hari Belajar</legend>
          <div className="flex flex-wrap gap-2">
            {STUDY_DAYS.map((day) => (
              <SelectableChip
                key={day}
                label={day}
                selected={settings.studyReminder.days.includes(day)}
                onClick={() => toggleDay(day)}
              />
            ))}
          </div>
        </fieldset>

        <div className="pt-1">
          <Button type="button" onClick={onSave} disabled={isSaving}>
            {isSaving ? "Menyimpan..." : "Simpan Target & Pengingat"}
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
