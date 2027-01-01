"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { levelLabel, levelOrder, type Level, type Subject } from "@/lib/data";
import { QuestionCard } from "./QuestionCard";

type Filter = "All" | Level;
const filterName = (f: Filter) => (f === "All" ? "Campuran" : levelLabel[f]);
const btn = "rounded-full px-5 py-2.5 text-sm font-medium transition";

export function Quiz({ subject, onBack, onNext, onFinish }: { subject: Subject; onBack: () => void; onNext: () => void; onFinish: (score: number, total: number) => void }) {
  const [filter, setFilter] = useState<Filter | null>(null);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const list = useMemo(() => (filter ? subject.questions.filter((q) => filter === "All" || q.level === filter).sort((a, b) => levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level)) : []), [subject, filter]);
  const reset = () => { setFilter(null); setIdx(0); setScore(0); setDone(false); };

  if (!filter) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-11rem)] w-full max-w-2xl flex-col justify-center py-4">
        <button onClick={onBack} className="self-start text-sm text-muted hover:text-ink">← Kembali belajar</button>
        <h2 className="mt-4 text-4xl font-bold tracking-tight">Kuis {subject.title}</h2>
        <p className="mt-2 text-muted">Pilih tingkat. Setiap jawaban disertai penjelasan.</p>
        <div className="mt-6 grid gap-3">
          {(["All", ...levelOrder] as Filter[]).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className="glass flex items-center justify-between p-5 text-left">
              <span className="font-medium">{f === "All" ? "Campuran: semua tingkat" : levelLabel[f]}</span>
              <span className="flex items-center gap-2 text-sm text-muted">{subject.questions.filter((q) => f === "All" || q.level === f).length} soal<ArrowRight className="h-4 w-4" /></span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((score / list.length) * 100);
    return (
      <div className="mx-auto flex min-h-[calc(100vh-11rem)] w-full max-w-2xl flex-col justify-center py-4 text-center">
        <p className="text-sm text-muted">{subject.title} · {filterName(filter)}</p>
        <p className="mt-3 text-6xl font-semibold tracking-tight">{score}<span className="text-muted">/{list.length}</span></p>
        <p className="mt-3 text-muted">{pct >= 80 ? "Pemahamanmu sangat baik. Coba tingkat yang lebih sulit." : pct >= 50 ? "Kemajuan yang bagus. Lihat lagi model 3D untuk soal yang salah." : "Luangkan waktu lagi dengan model 3D, lalu coba lagi."}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className={`${btn} border border-line hover:border-accent`}>Coba tingkat lain</button>
          <button onClick={onBack} className={`${btn} border border-line hover:border-accent`}>Kembali belajar</button>
          <button onClick={onNext} className={`${btn} btn-primary`}>Materi berikutnya →</button>
        </div>
      </div>
    );
  }

  const q = list[idx];
  const last = idx === list.length - 1;
  return (
    <div className="mx-auto flex min-h-[calc(100vh-11rem)] w-full max-w-2xl flex-col justify-center py-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <button onClick={onBack} className="hover:text-ink">← Keluar</button>
        <span>Soal {idx + 1} dari {list.length} · Skor {score}</span>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuenow={idx} aria-valuemax={list.length}><div className="h-full bg-accent transition-all duration-500" style={{ width: `${(idx / list.length) * 100}%` }} /></div>
      <motion.div key={idx} initial={{ opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="glass mt-6 p-5 sm:p-8">
        <QuestionCard
          key={`${filter}-${idx}`}
          q={q}
          onResult={(ok) => ok && setScore((s) => s + 1)}
          footer={<button onClick={() => { if (last) { onFinish(score, list.length); setDone(true); } else setIdx(idx + 1); }} className={`${btn} btn-primary`}>{last ? "Lihat hasil" : "Soal berikutnya →"}</button>}
        />
      </motion.div>
    </div>
  );
}