"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function GameStage({
  title,
  subtitle,
  accent = "#385DD6",
  icon,
  onBack,
  backLabel = "← Kembali ke Game",
  children,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
  icon: string;
  onBack: () => void;
  backLabel?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-13rem)] w-full max-w-2xl flex-col justify-center py-2">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-[#F8FAFF] via-white to-[#FFF7F1] shadow-[0_20px_55px_rgba(30,58,138,0.10)]"
      >
        {/* Top accent stripe */}
        <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${accent}, #FB732A)` }} />

        {/* Soft ambient glows */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-15 blur-3xl"
          style={{ backgroundColor: accent }}
        />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#FB732A]/10 blur-3xl" />

        {/* Stage header */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-b border-line/70 bg-white/60 px-5 py-3.5 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-lg shadow-sm"
              style={{ backgroundColor: `${accent}15`, color: accent }}
            >
              {icon}
            </span>
            <div>
              <h2 className="text-base font-semibold leading-tight text-[#1E3A8A]">{title}</h2>
              {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
            </div>
          </div>
          <button
            onClick={onBack}
            className="rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs font-medium text-muted transition hover:border-accent hover:text-[#1E3A8A]"
          >
            {backLabel}
          </button>
        </div>

        {/* Stage body */}
        <div className="relative z-10 p-5 sm:p-7">{children}</div>
      </motion.div>
    </div>
  );
}
