import { GlassCard } from "../../../components/ui/GlassCard";
import { SelectableChip } from "../../../components/ui/SelectableChip";
import type { AccessibilitySettings } from "../../../types/auth";

interface AccessibilityCardProps {
  accessibility: AccessibilitySettings;
  onUpdate: (patch: Partial<AccessibilitySettings>) => void;
}

export function AccessibilityCard({
  accessibility,
  onUpdate,
}: AccessibilityCardProps) {
  return (
    <GlassCard className="p-6 sm:p-7">
      <div className="mb-5 space-y-1">
        <h2 className="text-lg font-bold text-slate-900">Aksesibilitas</h2>
        <p className="text-xs text-slate-500">
          Perubahan diterapkan langsung di seluruh tampilan Pilar.
        </p>
      </div>

      <div className="space-y-5">
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-slate-700">
            Ukuran Teks
          </legend>
          <div className="flex gap-2">
            <SelectableChip
              label="Normal"
              selected={accessibility.fontScale === "normal"}
              onClick={() => onUpdate({ fontScale: "normal" })}
            />
            <SelectableChip
              label="Besar"
              selected={accessibility.fontScale === "large"}
              onClick={() => onUpdate({ fontScale: "large" })}
            />
          </div>
        </fieldset>

        <div className="space-y-3 border-t border-slate-100 pt-4">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">Kurangi Animasi</p>
              <p className="text-xs text-slate-500">
                Meminimalkan transisi dan pergerakan antarmuka.
              </p>
            </div>
            <input
              type="checkbox"
              checked={accessibility.reducedMotion}
              onChange={(e) => onUpdate({ reducedMotion: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-[#3B5BDB] focus:ring-[#3B5BDB]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">Kontras Tinggi</p>
              <p className="text-xs text-slate-500">
                Memperjelas ketajaman warna teks dan batas elemen.
              </p>
            </div>
            <input
              type="checkbox"
              checked={accessibility.highContrast}
              onChange={(e) => onUpdate({ highContrast: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-[#3B5BDB] focus:ring-[#3B5BDB]"
            />
          </label>
        </div>
      </div>
    </GlassCard>
  );
}
