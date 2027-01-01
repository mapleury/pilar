"use client";

import { useState, type ReactNode } from "react";
import { useReducedMotionConfig } from "framer-motion";
import PixelBlast from "./ui/PixelBlast";
import { FlameEdges } from "./ui/FlameEdges";

export const panel = "min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm";

/** Same banner language as the subject pages: pixel particles fading into white. */
export function PageHeader({ title, sub, color = "#3B5BDB", art, children }: { title: string; sub: string; color?: string; art?: string; children?: ReactNode }) {
  const calm = useReducedMotionConfig();
  return (
    <header className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-80">
        <PixelBlast key={color} color={color} pixelSize={4} speed={calm ? 0 : 0.5} enableRipples={!calm} transparent />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-white via-white/80 to-white/10 px-5 py-4 sm:px-7">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted">{sub}</p>
        </div>
        {children ?? (art && <img src={art} alt="" className="hidden h-20 sm:block" />)}
      </div>
    </header>
  );
}

/** A clickable card with flame particles on hover or focus. */
export function SparkCard({ onClick, className = "", children }: { onClick: () => void; className?: string; children: ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <button type="button" onClick={onClick} onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)} onFocus={() => setOn(true)} onBlur={() => setOn(false)} className={`card relative isolate overflow-hidden text-left ${className}`}>
      {on && <FlameEdges />}
      <span className="relative block">{children}</span>
    </button>
  );
}

export function Tabs({ items, value, onChange, label }: { items: { id: string; label: string; note?: string }[]; value: string; onChange: (id: string) => void; label: string }) {
  return (
    <nav aria-label={label} className="no-scrollbar flex gap-2 overflow-x-auto py-1">
      {items.map((x) => (
        <button key={x.id} type="button" aria-current={x.id === value} onClick={() => onChange(x.id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition active:scale-95 ${x.id === value ? "border-[#3B5BDB] bg-[#3B5BDB] text-white" : "border-slate-200 bg-white text-slate-600 hover:border-[#3B5BDB]/50"}`}>
          {x.label}{x.note && <span className="ml-2 text-xs opacity-70">{x.note}</span>}
        </button>
      ))}
    </nav>
  );
}
