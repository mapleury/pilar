"use client";

import { useMemo, useState } from "react";
import type { Subject } from "@/lib/data";
import { QuestionCard } from "./QuestionCard";
import { motion } from "framer-motion";
import GlassButton from "./ui/glass-button";
import { SubjectViz } from "./viz";
import { PageHeader, Tabs, panel } from "./PageKit";

const btn = "rounded-full border border-line px-4 py-2 text-sm transition hover:border-accent hover:text-accent disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink";

function WorkedExample({ example }: { example: { problem: string; steps: string[] } }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wider text-muted">Contoh soal</p>
      <p className="mt-2 text-sm font-medium">{example.problem}</p>
      <ol className="mt-3 space-y-2 text-sm">
        {example.steps.slice(0, shown).map((s, i) => (<li key={i} className="flex gap-2"><span className="text-accent">{i + 1}.</span><span>{s}</span></li>))}
      </ol>
      <div className="mt-3 flex gap-3 text-xs">
        {shown < example.steps.length && <button onClick={() => setShown(shown + 1)} className="text-accent hover:underline">{shown === 0 ? "Lihat langkah pertama" : "Langkah berikutnya"}</button>}
        {shown > 0 && <button onClick={() => setShown(0)} className="text-muted hover:underline">Ulangi</button>}
      </div>
    </div>
  );
}

function KnowledgeCheck({ subject, topic }: { subject: Subject; topic: number }) {
  const pool = useMemo(() => { const m = subject.questions.filter((q) => q.topic === topic); return m.length ? m : subject.questions; }, [subject, topic]);
  const [i, setI] = useState(0);
  const q = pool[i % pool.length];
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">Cek pemahaman · {i % pool.length + 1} dari {pool.length}</p>
      </div>
      <QuestionCard key={`${subject.id}-${topic}-${i % pool.length}`} q={q} footer={pool.length > 1 ? <button onClick={() => setI(i + 1)} className={btn}>Soal lainnya →</button> : undefined} />
    </div>
  );
}

export function Workspace({ subject, topic, onTopic, onBack, onQuiz }: { subject: Subject; topic: number; onTopic: (i: number) => void; onBack: () => void; onQuiz: () => void }) {
  const t = subject.topics[topic];
  return (
    <div>
      <PageHeader title={subject.title} sub={`Topik ${topic + 1} dari ${subject.topics.length}: ${t.title}`} color={subject.id === "physics" ? "#F97316" : "#3B5BDB"}>
        <button onClick={onBack} className="chip">← Semua materi</button>
      </PageHeader>
      <div data-tour="lesson-nav" className="mt-3"><Tabs label="Topik" value={String(topic)} items={subject.topics.map((x, i) => ({ id: String(i), label: x.title }))} onChange={(i) => onTopic(Number(i))} /></div>
      <div className="mt-3 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section data-tour="model" aria-label="Model 3D" className={`${panel} !p-3`}><SubjectViz subject={subject.id} topic={topic} /></section>
        <motion.aside key={topic} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
          <div className={panel}>
            <h2 className="text-xl font-semibold tracking-tight">{t.title}</h2>
            <div className="mt-2 space-y-2 text-base leading-relaxed text-muted">
              <p>{t.explain[0]}</p>
              {t.explain.length > 1 && (
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-accent">Baca selengkapnya</summary>
                  {t.explain.slice(1).map((p) => <p key={p} className="mt-2">{p}</p>)}
                </details>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Rumus</p>
            <ul className="mt-2 space-y-1 text-sm">{t.formulas.map((f) => <li key={f} className="font-mono text-[13px]">{f}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-sun/50 bg-sun/10 p-4 text-sm"><p className="text-xs font-medium uppercase tracking-wider text-ink">Coba ini</p><p className="mt-1.5">{t.instructions}</p></div>
          <WorkedExample key={`${subject.id}-${topic}`} example={t.example} />
        </motion.aside>
      </div>
      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <KnowledgeCheck subject={subject} topic={topic} />
        <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">Topik {topic + 1} dari {subject.topics.length}</p>
          <div className="flex gap-2">
            <button className={`${btn} flex-1`} disabled={topic === 0} onClick={() => onTopic(topic - 1)}>← Sebelumnya</button>
            <button className={`${btn} flex-1`} disabled={topic === subject.topics.length - 1} onClick={() => onTopic(topic + 1)}>Berikutnya →</button>
          </div>
          <div data-tour="quiz" className="self-center"><GlassButton className="kuis-glass" onClick={onQuiz}>Mulai Kuis</GlassButton></div>
        </div>
      </div>
    </div>
  );
}