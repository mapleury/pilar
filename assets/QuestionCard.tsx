"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import type { Question } from "@/lib/data";
import { levelLabel } from "@/lib/data";
import { saveAnswer } from "@/lib/answers";
import { isComplete, isCorrect, questionId, statementLabels, typeLabel, typeOf, type Response } from "@/lib/question";

const levelStyle = { Easy: "bg-soft text-ink", Medium: "bg-accent text-white", Hard: "bg-sun text-ink" } as const;
const shuffle = (n: number) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const RIGHT = "border-[#2E9E6B] bg-[#EEF8F3]", WRONG = "border-[#D9534F] bg-[#FCF1F0]";
const IDLE = "border-line hover:border-accent hover:bg-soft", CHOSEN = "border-accent bg-soft";

/** One question of any type, with hint, instant feedback and explanations. Remount (key) for each new question. */
export function QuestionCard({ q, onResult, footer }: { q: Question; onResult?: (correct: boolean, hinted: boolean, response: Response) => void; footer?: ReactNode }) {
  const type = typeOf(q);
  const order = useMemo(() => shuffle(q.type === "statements" ? q.statements.length : q.options.length), [q]);
  const [response, setResponse] = useState<Response>([]); // by original index
  const [answered, setAnswered] = useState(false);
  const [hint, setHint] = useState(false);
  const picked = response as number[];
  const correct = answered && isCorrect(q, response);

  const submit = (r: Response) => { if (answered || !isComplete(q, r)) return; setResponse(r); setAnswered(true); saveAnswer({ id: questionId(q), type, response: r, correct: isCorrect(q, r), hinted: hint, at: Date.now() }); onResult?.(isCorrect(q, r), hint, r); };
  const toggle = (i: number) => setResponse(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i]);
  const judge = (i: number, value: boolean) => setResponse((r) => { const next = [...r] as (boolean | null)[]; next[i] = value; return next; });

  return (
    <div>
      <div className="flex items-center gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${levelStyle[q.level]}`}>{levelLabel[q.level]}</span>
        <span className="text-xs text-muted">{typeLabel[type]}</span>
        {!answered && (
          <button onClick={() => setHint(true)} disabled={hint} className="ml-auto text-xs text-accent underline-offset-4 hover:underline disabled:no-underline disabled:opacity-60">{hint ? "Petunjuk ditampilkan" : "Lihat petunjuk"}</button>
        )}
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug">{q.prompt}</h3>
      {hint && !answered && <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex gap-2 rounded-2xl bg-orange-50 px-4 py-3 text-sm text-slate-700"><Lightbulb className="h-5 w-5 shrink-0" />{q.hint}</motion.p>}

      {q.type === "statements" ? (
        <div className="mt-4 grid gap-2.5">
          {order.map((i) => {
            const s = q.statements[i];
            const chosen = response[i];
            return (
              <div key={i} role="radiogroup" aria-label={s.text} className={`rounded-2xl border px-4 py-3 text-sm ${!answered ? "border-line" : chosen === s.correct ? RIGHT : WRONG}`}>
                <p>{s.text}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[true, false].map((value, n) => (
                    <button key={n} role="radio" aria-checked={chosen === value} disabled={answered} onClick={() => judge(i, value)} className={`rounded-full border px-4 py-1 text-xs font-medium transition ${chosen === value ? "border-accent bg-accent text-white" : "border-line hover:border-accent"}`}>{statementLabels(q)[n]}</button>
                  ))}
                </div>
                {answered && <p className="mt-2 text-muted">Jawaban: {statementLabels(q)[s.correct ? 0 : 1]}. {s.why}</p>}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 grid gap-2.5" role={type === "multi" ? "group" : "radiogroup"}>
          {order.map((i, pos) => {
            const isRight = q.type === "multi" ? q.answers.includes(i) : i === q.answer, isPicked = picked.includes(i);
            const state = !answered ? (isPicked ? CHOSEN : IDLE) : isRight ? RIGHT : isPicked ? WRONG : "border-line opacity-60";
            return (
              <button key={i} role={type === "multi" ? "checkbox" : "radio"} aria-checked={isPicked} disabled={answered} onClick={() => (type === "multi" ? toggle(i) : submit([i]))} className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-base transition active:scale-[0.99] ${state}`}>
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center border border-current text-xs ${type === "multi" ? "rounded-md" : "rounded-full"}`}>{answered && isRight ? "✓" : answered && isPicked ? "✕" : String.fromCharCode(65 + pos)}</span>
                <span>{q.options[i]}</span>
              </button>
            );
          })}
        </div>
      )}

      {!answered && type !== "single" && (
        <button onClick={() => submit(response)} disabled={!isComplete(q, response)} className="btn-primary mt-4 rounded-full px-6 py-2.5 text-sm font-medium disabled:opacity-50">Periksa jawaban</button>
      )}

      {answered && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-2 rounded-2xl border border-line bg-soft p-4 text-sm leading-relaxed" aria-live="polite">
          <p className="font-medium">{correct ? "Benar." : "Belum tepat."}</p>
          {(q.type === undefined || q.type === "single") && (
            <>
              {!correct && <p><span className="font-medium">Jawabanmu:</span> {q.why[picked[0]]}</p>}
              <p><span className="font-medium">Mengapa {q.options[q.answer]} benar:</span> {q.why[q.answer]}</p>
            </>
          )}
          {q.type === "multi" && order.map((i) => <p key={i}><span className="font-medium">{q.options[i]}:</span> {q.why[i]}</p>)}
        </motion.div>
      )}
      {answered && footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}
