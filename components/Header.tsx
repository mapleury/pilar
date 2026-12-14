"use client";

import { useState } from "react";
import { subjects, type SubjectId } from "@/lib/data";
import { subjectUi } from "./subjectRegistry";

export function Header({ active, showActive, progress, quizSummary, onSelect, onHome }: { active: SubjectId; showActive: boolean; progress: number; quizSummary: string; onSelect: (id: SubjectId) => void; onHome: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-white/80 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-8">
        <button onClick={onHome} className="flex items-center gap-2" aria-label="Beranda Pilar">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white">∑</span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">Pilar</span>
        </button>
        <span className="hidden text-sm text-muted sm:inline">/</span>
        <button onClick={onHome} className="text-sm font-medium">STEM</button>
        <nav className="no-scrollbar ml-2 hidden gap-1 overflow-x-auto md:flex" aria-label="Materi">
          {subjects.map((s) => (
            <button key={s.id} onClick={() => onSelect(s.id)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition ${showActive && active === s.id ? "bg-accent text-white" : "text-muted hover:bg-soft hover:text-ink"}`}>{subjectUi[s.id].label}</button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden items-center gap-2 sm:flex" title="Topik yang dibuka dan kuis yang selesai">
            <span className="text-xs text-muted">Progres</span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-soft"><div className="h-full bg-sun transition-all duration-500" style={{ width: `${progress}%` }} /></div>
            <span className="w-8 text-xs tabular-nums">{progress}%</span>
          </div>
          <div className="relative">
            <button onClick={() => setOpen((o) => !o)} aria-label="Profil pengguna" className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-soft text-sm font-medium transition hover:border-accent">G</button>
            {open && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-line bg-white p-4 text-sm shadow-lg">
                <p className="font-medium">Pelajar tamu</p>
                <p className="mt-1 text-muted">Progres belajar: {progress}%</p>
                <p className="mt-1 text-muted">{quizSummary}</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <nav className="no-scrollbar flex gap-1 overflow-x-auto border-t border-line px-4 py-2 md:hidden" aria-label="Materi">
        {subjects.map((s) => (
          <button key={s.id} onClick={() => onSelect(s.id)} className={`whitespace-nowrap rounded-full px-3 py-1 text-xs ${showActive && active === s.id ? "bg-accent text-white" : "text-muted"}`}>{subjectUi[s.id].label}</button>
        ))}
      </nav>
    </header>
  );
}