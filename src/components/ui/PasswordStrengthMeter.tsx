import type { PasswordStrength } from "../../utils/validation";

interface PasswordStrengthMeterProps {
  strength: PasswordStrength | null;
}

export function PasswordStrengthMeter({
  strength,
}: PasswordStrengthMeterProps) {
  if (!strength) return null;

  return (
    <div className="space-y-1 pt-0.5" aria-live="polite">
      <div className="grid grid-cols-3 gap-1.5">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1.5 rounded-full transition-colors ${
              step <= strength.score ? strength.barClass : "bg-slate-200"
            }`}
          />
        ))}
      </div>
      <p className={`text-xs font-medium ${strength.textClass}`}>
        Kekuatan kata sandi: {strength.label}
      </p>
    </div>
  );
}
