"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { subjects, type SubjectId } from "@/lib/data";
import { subjectUi } from "./subjectRegistry";

export function Carousel({ active, scores, onSelect }: { active: SubjectId; scores: Partial<Record<SubjectId, string>>; onSelect: (id: SubjectId) => void }) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const idx = subjects.findIndex((s) => s.id === active);
  useEffect(() => { refs.current[active]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); }, [active]);
  const step = (d: number) => onSelect(subjects[(idx + d + subjects.length) % subjects.length].id);

  return (
    <section aria-label="Materi">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted">{idx + 1} dari {subjects.length}</p>
        <div className="flex gap-2">
          {[["Materi sebelumnya", -1, "←"], ["Materi berikutnya", 1, "→"]].map(([label, d, ch]) => (
            <button key={label as string} aria-label={label as string} onClick={() => step(d as number)} className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition hover:border-accent hover:text-accent">{ch}</button>
          ))}
        </div>
      </div>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-2 sm:mx-0 sm:px-1">
        {subjects.map((s, i) => {
          const on = s.id === active;
          return (
            <motion.button key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} ref={(el) => { refs.current[s.id] = el; }} onClick={() => onSelect(s.id)} aria-pressed={on}
              className={`w-[270px] shrink-0 snap-center glass rounded-3xl p-6 text-left transition-colors duration-300 sm:w-[300px] ${on ? "!border-accent !bg-white/90" : "hover:border-accent"}`}>
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${on ? "bg-accent text-white" : "bg-white text-ink"}`}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{subjectUi[s.id].icon}</svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">{s.blurb}</p>
              <p className="mt-4 text-xs text-muted">{s.topics.length} topik · {s.questions.length} soal{scores[s.id] ? ` · Terbaik ${scores[s.id]}` : ""}</p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}