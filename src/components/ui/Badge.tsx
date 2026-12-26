import type { ReactNode } from "react";

type BadgeTone = "blue" | "orange" | "slate" | "emerald";

const TONE_CLASSES: Record<BadgeTone, string> = {
  blue: "border-[#3B5BDB]/20 bg-[#3B5BDB]/10 text-[#3B5BDB]",
  orange: "border-[#F97316]/25 bg-[#F97316]/10 text-[#EA580C]",
  slate: "border-slate-200 bg-white/90 text-slate-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "blue", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
