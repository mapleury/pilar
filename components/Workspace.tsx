"use client";

import { useMemo, useState } from "react";
import type { Subject } from "@/lib/data";
import { QuestionCard } from "./QuestionCard";
import { SubjectViz } from "./viz";

const btn = "rounded-full border border-line px-4 py-2 text-sm transition hover:border-accent hover:text-accent disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink";

function WorkedExample({ example }: { example: { problem: string; steps: string[] } }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="glass rounded-2xl p-4">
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
    <div className="glass rounded-3xl p-5 sm:p-6">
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
      <button onClick={onBack} className="text-sm text-muted hover:text-ink">← Semua materi</button>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{subject.title}</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[210px_minmax(0,1fr)_320px]">
        <nav data-tour="lesson-nav" aria-label="Topik" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {subject.topics.map((x, i) => (
            <button key={x.title} onClick={() => onTopic(i)} className={`shrink-0 rounded-2xl border px-4 py-3 text-left text-sm transition ${i === topic ? "border-accent bg-white font-medium" : "border-transparent bg-white/50 text-muted hover:text-ink"}`}>
              <span className="text-xs text-accent">0{i + 1}</span><br />{x.title}
            </button>
          ))}
        </nav>
        <section data-tour="model" aria-label="Model 3D"><SubjectViz subject={subject.id} topic={topic} /></section>
        <aside className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">{t.title}</h2>
            <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">{t.explain.map((p, i) => <p key={i}>{p}</p>)}</div>
          </div>
          <div className="glass rounded-2xl p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Rumus</p>
            <ul className="mt-2 space-y-1 text-sm">{t.formulas.map((f) => <li key={f} className="font-mono text-[13px]">{f}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-sun/50 bg-sun/10 p-4 text-sm"><p className="text-xs font-medium uppercase tracking-wider text-ink">Coba ini</p><p className="mt-1.5">{t.instructions}</p></div>
          <WorkedExample key={`${subject.id}-${topic}`} example={t.example} />
        </aside>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <KnowledgeCheck subject={subject} topic={topic} />
        <div className="glass flex flex-col gap-3 rounded-3xl p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">Topik {topic + 1} dari {subject.topics.length}</p>
          <div className="flex gap-2">
            <button className={`${btn} flex-1`} disabled={topic === 0} onClick={() => onTopic(topic - 1)}>← Sebelumnya</button>
            <button className={`${btn} flex-1`} disabled={topic === subject.topics.length - 1} onClick={() => onTopic(topic + 1)}>Berikutnya →</button>
          </div>
          <button data-tour="quiz" onClick={onQuiz} className="btn-primary rounded-full px-5 py-2.5 text-sm font-medium">Mulai Kuis</button>
        </div>
      </div>
    </div>
  );
}