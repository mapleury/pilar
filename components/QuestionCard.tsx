"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { Question } from "@/lib/data";
import { levelLabel } from "@/lib/data";

const levelStyle = { Easy: "bg-soft text-ink", Medium: "bg-accent text-white", Hard: "bg-sun text-ink" } as const;
const shuffle = (n: number) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** One multiple-choice question with hint, instant feedback and explanations. Remount (key) for each new question. */
export function QuestionCard({ q, onResult, footer }: { q: Question; onResult?: (correct: boolean, hinted: boolean) => void; footer?: ReactNode }) {
  const order = useMemo(() => shuffle(q.options.length), [q]);
  const [picked, setPicked] = useState<number | null>(null); // original option index
  const [hint, setHint] = useState(false);
  const answered = picked !== null;
  const choose = (i: number) => { if (answered) return; setPicked(i); onResult?.(i === q.answer, hint); };

  return (
    <div>
      <div className="flex items-center gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${levelStyle[q.level]}`}>{levelLabel[q.level]}</span>
        {!answered && (
          <button onClick={() => setHint(true)} disabled={hint} className="ml-auto text-xs text-accent underline-offset-4 hover:underline disabled:no-underline disabled:opacity-60">{hint ? "Petunjuk ditampilkan" : "Lihat petunjuk"}</button>
        )}
      </div>
      <h3 className="mt-3 text-lg font-medium leading-snug">{q.prompt}</h3>
      {hint && !answered && <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-xl bg-soft px-4 py-3 text-sm text-muted">💡 {q.hint}</motion.p>}
      <div className="mt-4 grid gap-2.5" role="radiogroup">
        {order.map((i, pos) => {
          const isRight = i === q.answer, isPicked = i === picked;
          const state = !answered ? "border-line hover:border-accent hover:bg-soft" : isRight ? "border-[#2E9E6B] bg-[#EEF8F3]" : isPicked ? "border-[#D9534F] bg-[#FCF1F0]" : "border-line opacity-60";
          return (
            <button key={i} role="radio" aria-checked={isPicked} disabled={answered} onClick={() => choose(i)} className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${state}`}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">{answered && isRight ? "✓" : answered && isPicked ? "✕" : "ABCD"[pos]}</span>
              <span>{q.options[i]}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-2 rounded-2xl border border-line bg-soft p-4 text-sm leading-relaxed" aria-live="polite">
          <p className="font-medium">{picked === q.answer ? "Benar." : "Belum tepat."}</p>
          {picked !== q.answer && <p><span className="font-medium">Jawabanmu:</span> {q.why[picked!]}</p>}
          <p><span className="font-medium">Mengapa {q.options[q.answer]} benar:</span> {q.why[q.answer]}</p>
        </motion.div>
      )}
      {answered && footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}