"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Question } from "@/lib/data";
import { isPassed, passMark, pickQuestions, toFlashcards } from "@/lib/learn";
import { Flashcards } from "./Flashcards";
import { QuestionCard } from "./QuestionCard";

type Phase = "quiz" | "result" | "review";
const cta = "btn-primary tour-ring relative rounded-full px-6 py-2.5 text-sm font-medium";

/** Scored mini quiz. Passing unlocks the next step. Failing shows recall cards, then a reshuffled retry. */
export function Checkpoint({ topicQuestions, subjectQuestions, size, final, alreadyPassed, onPass }: {
  topicQuestions: Question[]; subjectQuestions: Question[]; size: number; final: boolean; alreadyPassed: boolean; onPass: () => void;
}) {
  const draw = () => pickQuestions(topicQuestions, subjectQuestions, Math.min(size, Math.max(topicQuestions.length, 3))) // stay on topic when it has only 3;
  const [questions, setQuestions] = useState(draw);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Question[]>([]);
  const [phase, setPhase] = useState<Phase>("quiz");

  const total = questions.length;
  const passed = isPassed(score, total);
  const retry = () => { setQuestions(draw()); setRound(round + 1); setIndex(0); setScore(0); setMissed([]); setPhase("quiz"); };
  const record = (q: Question) => (correct: boolean) => (correct ? setScore((s) => s + 1) : setMissed((m) => [...m, q]));
  const advance = () => (index + 1 < total ? setIndex(index + 1) : setPhase("result"));

  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">{final ? "Ujian akhir topik" : "Titik cek"}</span>
        <span className="text-xs text-muted">Lulus jika benar minimal {passMark(total)} dari {total} soal</span>
        {alreadyPassed && <button onClick={onPass} className="ml-auto text-xs text-accent hover:underline">Lewati, sudah pernah lulus</button>}
      </div>

      {phase === "quiz" && (
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Soal {index + 1} dari {total}</p>
          <QuestionCard
            key={`${round}-${index}`}
            q={questions[index]}
            onResult={record(questions[index])}
            footer={<button onClick={advance} className={cta}>{index + 1 < total ? "Soal berikutnya" : "Lihat hasil"}</button>}
          />
        </div>
      )}

      {phase === "result" && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <p className="text-5xl font-semibold tracking-tight">{score}<span className="text-2xl text-muted"> / {total}</span></p>
          <p className="mt-3 text-lg font-medium">{passed ? "Lulus. Kamu siap lanjut." : "Belum lulus. Tidak apa-apa, ayo ingat lagi."}</p>
          <p className="mt-1 text-sm text-muted">{passed ? "Langkah berikutnya sudah terbuka." : "Pelajari kartu ingatan dari soal yang salah, lalu coba lagi dengan soal yang diacak."}</p>
          <button onClick={passed ? onPass : () => setPhase("review")} className={`${cta} mt-6`}>{passed ? "Lanjutkan" : "Buka kartu ingatan"}</button>
        </motion.div>
      )}

      {phase === "review" && <Flashcards cards={toFlashcards(missed)} doneLabel="Coba lagi" onDone={retry} />}
    </div>
  );
}