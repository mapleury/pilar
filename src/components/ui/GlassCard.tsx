import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-3xl border border-slate-200/90 bg-white/80 shadow-sm backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}
