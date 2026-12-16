"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { Subject } from "@/lib/data";
import { buildSteps, percent, topicFlashcards, type Card } from "@/lib/learn";
import { loadPath, pathKey, savePath, type PathStore } from "@/lib/pathStore";
import { Checkpoint } from "./Checkpoint";
import { Flashcards } from "./Flashcards";
import { MathLines } from "./MathText";
import { SubjectViz } from "./viz";

const cta = "btn-primary tour-ring relative rounded-full px-6 py-2.5 text-sm font-medium disabled:opacity-40 disabled:shadow-none disabled:[animation:none] disabled:before:hidden";
const chipStyle: Record<Card["type"], string> = { concept: "bg-accent text-white", intuition: "bg-accent text-white", formula: "bg-accent text-white", try: "bg-sun text-ink", example: "bg-sun text-ink", trap: "bg-[#E5484D] text-white" };

function ExampleSteps({ steps, shown, onShow }: { steps: string[]; shown: number; onShow: () => void }) {
  return (
    <div>
      <ol className="mt-3 space-y-2 text-sm">
        {steps.slice(0, shown).map((s, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2"><span className="font-medium text-accent">{i + 1}.</span><span>{s}</span></motion.li>
        ))}
      </ol>
      {shown < steps.length && <button onClick={onShow} className="mt-3 text-sm font-medium text-accent hover:underline">{shown === 0 ? "Lihat langkah pertama" : "Langkah berikutnya"}</button>}
    </div>
  );
}

function CardView({ card, subject, topic, onNext }: { card: Card; subject: Subject; topic: number; onNext: () => void }) {
  const [shown, setShown] = useState(0);
  const exampleSteps = card.example?.steps ?? [];
  const canContinue = card.type !== "example" || shown >= exampleSteps.length;

  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${chipStyle[card.type]}`}>{card.label}</span>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight">{card.title}</h2>
      {card.paragraph && <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-muted">{card.paragraph}</p>}
      {card.items && <MathLines className="mt-4 rounded-2xl bg-soft p-4" lines={card.items} />}
      {card.type === "try" && <div className="mt-5"><SubjectViz subject={subject.id} topic={topic} /></div>}
      {card.example && (
        <div>
          <p className="mt-3 text-sm font-medium">{card.example.problem}</p>
          <ExampleSteps steps={exampleSteps} shown={shown} onShow={() => setShown(shown + 1)} />
        </div>
      )}
      <div className="mt-8 flex items-center gap-3">
        <button onClick={onNext} disabled={!canContinue} className={cta}>Lanjut</button>
        {!canContinue && <span className="text-xs text-muted">Buka semua langkah dulu</span>}
      </div>
    </div>
  );
}

function Completion({ hasNext, onNext, onRestart, onBack }: { hasNext: boolean; onNext: () => void; onRestart: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-8 text-center">
      <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-white">✓</p>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight">Topik selesai</h2>
      <p className="mt-2 text-muted">Kamu lulus semua titik cek. Lanjut ke topik berikutnya atau ulangi untuk memantapkan.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button onClick={hasNext ? onNext : onBack} className={cta}>{hasNext ? "Topik berikutnya" : "Kembali ke beranda"}</button>
        <button onClick={onRestart} className="glass rounded-full px-6 py-2.5 text-sm font-medium transition hover:border-accent hover:text-accent">Ulangi dari awal</button>
      </div>
    </motion.div>
  );
}

/** One topic as small steps: cards, then a scored checkpoint. The next step stays locked until the checkpoint is passed. */
export function StepLearn({ subject, topic, onTopic, onBack }: { subject: Subject; topic: number; onTopic: (i: number) => void; onBack: () => void }) {
  const steps = useMemo(() => buildSteps(subject.topics[topic]), [subject, topic]);
  const topicQuestions = useMemo(() => subject.questions.filter((q) => q.topic === topic), [subject, topic]);
  const flashcards = useMemo(() => topicFlashcards(subject.topics[topic], topicQuestions), [subject, topic, topicQuestions]);
  const key = pathKey(subject.id, topic);
  const [store, setStore] = useState<PathStore>({});
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadPath();
    setStore(saved);
    setIndex(Math.min(saved[key] ?? 0, steps.length));
    setReady(true);
  }, [key, steps.length]);

  const done = store[key] ?? 0;
  const advance = () => {
    const next = index + 1;
    if (next > done) { const updated = { ...store, [key]: next }; setStore(updated); savePath(updated); }
    setIndex(next);
  };
  const step = steps[index];
  const hasNextTopic = topic < subject.topics.length - 1;
  if (!ready) return null;

  return (
    <div className="mx-auto max-w-3xl">
      <button onClick={onBack} className="text-sm text-muted hover:text-ink">← Semua materi</button>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{subject.title}</h1>

      <nav aria-label="Topik" className="no-scrollbar mt-5 flex gap-2 overflow-x-auto">
        {subject.topics.map((t, i) => (
          <button key={t.title} onClick={() => onTopic(i)} className={`shrink-0 rounded-2xl border px-4 py-2 text-left text-sm transition ${i === topic ? "border-accent bg-white font-medium" : "border-transparent bg-white/50 text-muted hover:text-ink"}`}>
            {t.title}<span className="ml-2 text-xs text-accent">{percent(store[pathKey(subject.id, i)] ?? 0, buildSteps(t).length)}%</span>
          </button>
        ))}
      </nav>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{percent(done, steps.length)}% selesai</span>
          <span className="text-muted">Langkah {Math.min(index + 1, steps.length)} dari {steps.length}</span>
        </div>
        <div role="progressbar" aria-valuenow={percent(done, steps.length)} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-2.5 overflow-hidden rounded-full bg-soft">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-accent to-[#7B96F0]" initial={false} animate={{ width: `${percent(done, steps.length)}%` }} transition={{ duration: 0.5 }} />
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {steps.map((s, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${i === index ? "bg-accent" : i < done ? "bg-accent/40" : s.kind === "check" ? "bg-sun/40" : "bg-line"}`} />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          <motion.div key={`${key}-${index}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
            {!step && <Completion hasNext={hasNextTopic} onNext={() => onTopic(topic + 1)} onRestart={() => setIndex(0)} onBack={onBack} />}
            {step?.kind === "card" && <CardView card={step.card} subject={subject} topic={topic} onNext={advance} />}
            {step?.kind === "flash" && <div className="glass rounded-3xl p-5 sm:p-8"><Flashcards cards={flashcards} doneLabel="Lanjut ke titik cek akhir" onDone={advance} /></div>}
            {step?.kind === "check" && <Checkpoint topicQuestions={topicQuestions} subjectQuestions={subject.questions} size={step.size} final={step.final} alreadyPassed={index < done} onPass={advance} />}
          </motion.div>
        </AnimatePresence>
        {index > 0 && <button onClick={() => setIndex(index - 1)} className="mt-4 text-sm text-muted hover:text-ink">← Langkah sebelumnya</button>}
      </div>
    </div>
  );
}