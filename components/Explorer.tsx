"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { subjectById, subjects, type SubjectId } from "@/lib/data";
import { Carousel } from "./Carousel";
import { Header } from "./Header";
import { Quiz } from "./Quiz";
import { StepLearn } from "./StepLearn";
import { StepTitle } from "./StepTitle";
import { Tour } from "./Tour";
import { SubjectViz } from "./viz";
import { Workspace } from "./Workspace";
import { firstTopics } from "@/lib/topicState";
import { clearProgress, loadProgress, saveProgress } from "@/lib/storage";

type View = "home" | "learn" | "path" | "quiz";
const TOTAL = subjects.reduce((n, s) => n + s.topics.length, 0) + subjects.length;

export function Explorer() {
  const [view, setView] = useState<View>("home");
  const [id, setId] = useState<SubjectId>("geometry");
  const [topics, setTopics] = useState<Record<SubjectId, number>>(firstTopics);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [best, setBest] = useState<Partial<Record<SubjectId, { score: number; total: number }>>>({});

  const [last, setLast] = useState<{ subject: SubjectId; topic: number } | undefined>();
  const [hydrated, setHydrated] = useState(false);

  // Restore saved progress after mount (kept out of the first render so server and client HTML match).
  useEffect(() => {
    const saved = loadProgress();
    if (saved) {
      const valid = (sid: SubjectId, t: number) => subjects.some((x) => x.id === sid && Number.isInteger(t) && t >= 0 && t < x.topics.length);
      setTopics((p) => Object.fromEntries(subjects.map((x) => [x.id, valid(x.id, saved.topics?.[x.id]) ? saved.topics[x.id] : p[x.id]])) as Record<SubjectId, number>);
      setVisited(new Set((saved.visited ?? []).filter((k) => { const [sid, t] = [k.slice(0, k.lastIndexOf("-")) as SubjectId, Number(k.slice(k.lastIndexOf("-") + 1))]; return valid(sid, t); })));
      setBest(Object.fromEntries(Object.entries(saved.best ?? {}).filter(([k, v]) => subjects.some((x) => x.id === k) && v && v.total > 0)));
      if (saved.last && valid(saved.last.subject, saved.last.topic)) setLast(saved.last);
      if (subjects.some((x) => x.id === saved.id)) setId(saved.id);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveProgress({ id, topics, visited: [...visited], best, last });
  }, [hydrated, id, topics, visited, best, last]);

  const reset = () => {
    if (!window.confirm("Hapus semua progres dan skor kuis yang tersimpan?")) return;
    clearProgress();
    setTopics(firstTopics());
    setVisited(new Set()); setBest({}); setLast(undefined); setId("geometry"); setView("home");
  };

  const subject = subjectById(id);
  const topic = topics[id];
  const idx = subjects.findIndex((s) => s.id === id);

  const progress = Math.round(((visited.size + Object.keys(best).length) / TOTAL) * 100);
  const bestText = Object.fromEntries(Object.entries(best).map(([k, v]) => [k, `${v.score}/${v.total}`])) as Partial<Record<SubjectId, string>>;
  const quizSummary = Object.keys(best).length ? Object.entries(best).map(([k, v]) => `${subjectById(k as SubjectId).title} ${v.score}/${v.total}`).join(" · ") : "Belum ada kuis yang dikerjakan";

  const mark = (sid: SubjectId, t: number) => { setVisited((p) => new Set(p).add(`${sid}-${t}`)); setLast({ subject: sid, topic: t }); };
  const go = (v: View, sid: SubjectId = id) => { setView(v); if (v === "learn" || v === "path") mark(sid, topics[sid]); window.scrollTo({ top: 0 }); };
  const pick = (sid: SubjectId) => { setId(sid); if (view !== "home") go(view === "quiz" ? "learn" : view, sid); };
  const setTopic = (t: number) => { setTopics((p) => ({ ...p, [id]: t })); mark(id, t); };

  return (
    <MotionConfig reducedMotion="user">
      <Header active={id} showActive={view !== "home"} progress={progress} quizSummary={quizSummary} onSelect={pick} onHome={() => go("home")} />
      <AnimatePresence mode="wait">
        <motion.main key={view === "home" ? "home" : `${view}-${id}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
          {view === "home" && (
            <div className="space-y-16">
              <div className="max-w-2xl">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Jelajah STEM</h1>
                <p className="mt-3 text-lg leading-relaxed text-muted">Lihat konsepnya sebelum menghitung. Putar dan ubah model 3D, pelajari contoh soal, lalu uji pemahamanmu.</p>
              </div>
              {last && (
                <button onClick={() => { setId(last.subject); setTopics((p) => ({ ...p, [last.subject]: last.topic })); setView("learn"); window.scrollTo({ top: 0 }); }} className="flex w-full items-center justify-between glass rounded-3xl p-4 text-left transition hover:border-accent sm:max-w-xl">
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wider text-muted">Lanjutkan belajarmu</span>
                    <span className="mt-1 block text-sm font-medium">{subjectById(last.subject).title} · {subjectById(last.subject).topics[last.topic].title}</span>
                  </span>
                  <span className="text-accent" aria-hidden>→</span>
                </button>
              )}
              <div data-tour="subjects" className="space-y-5">
                <StepTitle n={1} title="Pilih materi" />
                <Carousel active={id} scores={bestText} onSelect={setId} />
              </div>
              <div className="space-y-5">
              <StepTitle n={2} title="Pilih topik" hint="Setiap topik punya model 3D sendiri." />
              <section className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]" aria-label={`Ringkasan ${subject.title}`}>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{subject.title}</h3>
                  <div data-tour="topics" className="mt-4 space-y-3">
                    {subject.topics.map((t, i) => (
                      <motion.button key={`${id}-${t.title}`} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} onClick={() => setTopics((p) => ({ ...p, [id]: i }))} className={`glass w-full rounded-2xl p-4 text-left transition ${i === topic ? "!border-accent !bg-white" : "hover:border-accent"}`}>
                        <span className="text-sm font-medium">{t.title}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{t.summary}</span>
                      </motion.button>
                    ))}
                  </div>
                  <div data-tour="start" className="mt-8 flex flex-wrap gap-3">
                    <button onClick={() => go("path")} className="btn-primary rounded-full px-6 py-3 text-sm font-medium">Belajar Bertahap</button>
                    <button onClick={() => go("learn")} className="glass rounded-full px-6 py-3 text-sm font-medium transition hover:border-accent hover:text-accent">Lihat Semua Materi</button>
                    <button onClick={() => go("quiz")} className="glass rounded-full px-6 py-3 text-sm font-medium transition hover:border-accent hover:text-accent">Mulai Kuis</button>
                  </div>
                </div>
                <SubjectViz subject={id} topic={topic} />
              </section>
              </div>
            </div>
          )}
          {view === "path" && <StepLearn key={`${id}-${topic}`} subject={subject} topic={topic} onTopic={setTopic} onBack={() => go("home")} />}
          {view === "learn" && <Workspace subject={subject} topic={topic} onTopic={setTopic} onBack={() => go("home")} onQuiz={() => go("quiz")} />}
          {view === "quiz" && (
            <Quiz
              subject={subject}
              onBack={() => go("learn")}
              onNext={() => pick(subjects[(idx + 1) % subjects.length].id)}
              onFinish={(score, total) => setBest((p) => (!p[id] || score / total >= p[id]!.score / p[id]!.total ? { ...p, [id]: { score, total } } : p))}
            />
          )}
        </motion.main>
      </AnimatePresence>
      {hydrated && (view === "home" || view === "learn") && <Tour key={view} id={view} />}
      <footer className="flex items-center justify-center gap-4 border-t border-line px-4 py-6 text-xs text-muted"><span>Pilar · prototipe interaktif</span>{(visited.size > 0 || Object.keys(best).length > 0) && <button onClick={reset} className="underline-offset-2 hover:text-ink hover:underline">Hapus progres</button>}</footer>
    </MotionConfig>
  );
}