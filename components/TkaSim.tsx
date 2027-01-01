"use client";

import { useEffect, useRef, useState } from "react";
import { subjectById, subjects, type Level, type SubjectId } from "@/lib/data";
import { groups } from "@/lib/groups";
import { isComplete, isCorrect, statementLabels, typeLabel, typeOf, type Response } from "@/lib/question";
import { panel } from "./PageKit";
import { FlameEdges } from "./ui/FlameEdges";
import GlassButton from "./ui/glass-button";

export const TKA_KEY = "pilar:tka";
const SECONDS_PER_QUESTION = 90;
const WEIGHT: Record<Level, number> = { Easy: 1, Medium: 1.5, Hard: 2 };

interface Exam { user: string; title: string; ids: [SubjectId, number][]; answers: Response[]; flags: number[]; at: number; endAt: number; left: number; done: boolean }

const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function load(user: string): Exam | null {
  try {
    const e: Exam = JSON.parse(sessionStorage.getItem(TKA_KEY) ?? "null");
    // coming back to a running exam (reload or navigation) counts as leaving
    return e && e.user === user && !e.done ? { ...e, left: e.left + 1 } : null;
  } catch { return null; }
}

const packs = [...groups.map((g) => ({ title: g.title, ids: g.subjects })), { title: "Campuran", ids: subjects.map((s) => s.id) }];

function build(user: string, title: string, sids: SubjectId[]): Exam {
  // take turns between subjects so the mix stays balanced
  const pools = sids.map((id) => shuffle(subjectById(id).questions.map((_, i) => [id, i] as [SubjectId, number])));
  const ids: [SubjectId, number][] = [];
  for (let n = 0; ids.length < 30 && pools.some((p) => n < p.length); n++) pools.forEach((p) => p[n] && ids.length < 30 && ids.push(p[n]));
  return { user, title, ids, answers: ids.map(() => []), flags: [], at: 0, endAt: Date.now() + ids.length * SECONDS_PER_QUESTION * 1000, left: 0, done: false };
}

export function TkaSim({ userKey, onExit }: { userKey: string; onExit: () => void }) {
  const [exam, setExam] = useState<Exam | null>(() => load(userKey));
  const [now, setNow] = useState(Date.now());
  const [warn, setWarn] = useState(() => !!exam);
  const [confirm, setConfirm] = useState(false);
  const lastLeave = useRef(0);
  const running = !!exam && !exam.done;
  const patch = (p: Partial<Exam>) => setExam((e) => e && { ...e, ...p });

  useEffect(() => {
    if (!exam) return;
    if (exam.done) sessionStorage.removeItem(TKA_KEY);
    else sessionStorage.setItem(TKA_KEY, JSON.stringify(exam));
  }, [exam]);

  useEffect(() => {
    if (!running) return;
    const leave = () => {
      if (Date.now() - lastLeave.current < 1500) return;
      lastLeave.current = Date.now();
      setExam((e) => e && { ...e, left: e.left + 1 });
      setWarn(true);
      try { if (Notification.permission === "granted") new Notification("Peringatan Simulasi TKA", { body: "Kamu meninggalkan layar ujian. Segera kembali." }); } catch { /* not supported */ }
    };
    const hidden = () => document.hidden && leave();
    const full = () => !document.fullscreenElement && leave();
    const unload = (ev: BeforeUnloadEvent) => { ev.preventDefault(); ev.returnValue = ""; };
    const timer = setInterval(() => setNow(Date.now()), 500);
    document.addEventListener("visibilitychange", hidden);
    document.addEventListener("fullscreenchange", full);
    window.addEventListener("blur", leave);
    window.addEventListener("beforeunload", unload);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", hidden);
      document.removeEventListener("fullscreenchange", full);
      window.removeEventListener("blur", leave);
      window.removeEventListener("beforeunload", unload);
    };
  }, [running]);

  const finish = () => {
    sessionStorage.removeItem(TKA_KEY);
    patch({ done: true });
    setWarn(false);
    setConfirm(false);
    if (document.fullscreenElement) void document.exitFullscreen();
  };
  const remaining = exam ? Math.max(0, Math.ceil((exam.endAt - now) / 1000)) : 0;
  useEffect(() => { if (running && remaining === 0) finish(); });

  const start = async (title: string, ids: SubjectId[]) => {
    try { await Notification.requestPermission(); } catch { /* not supported */ }
    try { await document.documentElement.requestFullscreen(); } catch { /* not supported, e.g. iPhone */ }
    setNow(Date.now());
    setExam(build(userKey, title, ids));
  };

  if (!exam) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <button onClick={onExit} className="chip">← Kembali</button>
        <div className={panel}>
          <h1 className="text-2xl font-bold">Simulasi TKA</h1>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
            <li>Maksimal 30 soal, 90 detik per soal. Jawaban terkirim otomatis saat waktu habis.</li>
            <li>Tanpa petunjuk dan tanpa pembahasan selama ujian.</li>
            <li>Berpindah tab, aplikasi, atau keluar layar penuh akan memunculkan peringatan dan dicatat.</li>
          </ul>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {packs.map((p) => (
              <button key={p.title} onClick={() => start(p.title, p.ids)} className="card !p-4 text-left">
                <b>{p.title}</b>
                <span className="block text-xs text-muted">{Math.min(30, p.ids.reduce((n, id) => n + subjectById(id).questions.length, 0))} soal</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const qs = exam.ids.map(([s, i]) => subjectById(s).questions[i]);
  const answered = qs.filter((q, i) => isComplete(q, exam.answers[i])).length;

  if (exam.done) {
    const right = qs.map((q, i) => isCorrect(q, exam.answers[i]));
    const total = qs.reduce((n, q) => n + WEIGHT[q.level], 0);
    const score = Math.round((qs.reduce((n, q, i) => n + (right[i] ? WEIGHT[q.level] : 0), 0) / total) * 100);
    const by = [...new Set(exam.ids.map((x) => x[0]))];
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <div className={`${panel} relative isolate overflow-hidden text-center`}>
          <FlameEdges />
          <p className="text-sm text-muted">Perkiraan skor, {exam.title}</p>
          <p className="text-6xl font-extrabold text-[#F97316]">{score}<span className="text-2xl text-muted">/100</span></p>
          <p className="mt-2 text-sm">{right.filter(Boolean).length} benar dari {qs.length}. Keluar layar {exam.left} kali.</p>
          <p className="mt-1 text-xs text-muted">Dibobot menurut tingkat soal. Ini bukan skor resmi TKA.</p>
        </div>
        <div className={`${panel} space-y-3`}>
          {by.map((id) => {
            const own = exam.ids.flatMap((x, i) => (x[0] === id ? [right[i]] : []));
            const pct = Math.round((own.filter(Boolean).length / own.length) * 100);
            return (
              <div key={id} className="text-sm">
                <p className="flex justify-between"><span>{subjectById(id).title}</span><span className="text-muted">{pct}%</span></p>
                <div className="mt-1 h-2 rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#3B5BDB]" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center gap-3">
          <button className="chip" onClick={() => setExam(null)}>Coba lagi</button>
          <button className="btn-primary rounded-full px-5 py-2 text-sm" onClick={onExit}>Selesai</button>
        </div>
      </div>
    );
  }

  const at = exam.at, q = qs[at], r = exam.answers[at], type = typeOf(q);
  const set = (next: Response) => patch({ answers: exam.answers.map((a, i) => (i === at ? next : a)) });
  const pick = (i: number) => {
    const p = r as number[];
    set(type === "multi" ? (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]) : [i]);
  };
  const choice = (on: boolean) => `rounded-2xl border px-4 py-3 text-left transition active:scale-[0.99] ${on ? "border-[#3B5BDB] bg-indigo-50" : "border-slate-200 hover:border-[#3B5BDB]/50"}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F6F8FC] p-3 sm:p-5">
      <div className="mx-auto max-w-5xl space-y-3">
        <div className={`${panel} sticky top-0 z-10 flex items-center justify-between gap-3 !py-3`}>
          <div className="text-sm"><b>Simulasi TKA {exam.title}</b><span className="block text-xs text-muted">{answered}/{qs.length} terjawab{exam.left > 0 && `, keluar ${exam.left} kali`}</span></div>
          <span role="timer" className={`rounded-full px-4 py-1.5 text-lg font-bold tabular-nums ${remaining < 300 ? "bg-rose-600 text-white" : "bg-orange-50 text-[#EA580C]"}`}>{clock(remaining)}</span>
        </div>
        <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className={panel}>
            <p className="text-xs text-muted">Soal {at + 1} dari {qs.length}. {typeLabel[type]}</p>
            <h2 className="mt-2 text-lg font-semibold leading-snug">{q.prompt}</h2>
            <div className="mt-4 grid gap-2">
              {q.type === "statements"
                ? q.statements.map((s, i) => (
                  <div key={i} className="rounded-2xl border border-slate-200 p-3 text-sm">
                    <p className="mb-2">{s.text}</p>
                    {[true, false].map((v, n) => (
                      <button key={n} aria-pressed={r[i] === v} onClick={() => { const next = qs[at].type === "statements" ? q.statements.map((_, k) => (r[k] ?? null) as boolean | null) : []; next[i] = v; set(next); }} className={`${choice(r[i] === v)} mr-2 !py-1.5 text-xs`}>{statementLabels(q)[n]}</button>
                    ))}
                  </div>
                ))
                : q.options.map((o, i) => (
                  <button key={i} aria-pressed={(r as number[]).includes(i)} onClick={() => pick(i)} className={choice((r as number[]).includes(i))}><b className="mr-3">{String.fromCharCode(65 + i)}</b>{o}</button>
                ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button className="chip disabled:opacity-40" disabled={at === 0} onClick={() => patch({ at: at - 1 })}>← Sebelumnya</button>
              <button className="chip" aria-pressed={exam.flags.includes(at)} onClick={() => patch({ flags: exam.flags.includes(at) ? exam.flags.filter((x) => x !== at) : [...exam.flags, at] })}>{exam.flags.includes(at) ? "Hapus tanda" : "Tandai ragu"}</button>
              <button className="btn-primary ml-auto rounded-full px-5 py-2 text-sm" onClick={() => (at === qs.length - 1 ? setConfirm(true) : patch({ at: at + 1 }))}>{at === qs.length - 1 ? "Kumpulkan" : "Berikutnya →"}</button>
            </div>
          </div>
          <div className={panel}>
            <div className="grid grid-cols-6 gap-1.5">
              {qs.map((x, i) => (
                <button key={i} aria-label={`Soal ${i + 1}`} onClick={() => patch({ at: i })} className={`h-8 rounded-lg text-xs font-semibold ${exam.flags.includes(i) ? "bg-[#F97316] text-white" : isComplete(x, exam.answers[i]) ? "bg-[#3B5BDB] text-white" : "bg-slate-100"} ${i === at ? "ring-2 ring-slate-900" : ""}`}>{i + 1}</button>
              ))}
            </div>
            <div className="mt-4 flex justify-center"><GlassButton size="sm" className="kuis-glass" onClick={() => setConfirm(true)}>Kumpulkan jawaban</GlassButton></div>
          </div>
        </div>
      </div>
      {(warn || confirm) && (
        <div role="alertdialog" aria-modal className="fixed inset-0 z-[60] grid place-items-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className={`${panel} max-w-sm text-center`}>
            <h3 className="text-lg font-bold">{warn ? "Kamu meninggalkan layar ujian" : "Kumpulkan sekarang?"}</h3>
            <p className="mt-2 text-sm text-muted">{warn ? `Sudah ${exam.left} kali tercatat. Waktu tetap berjalan.` : `${qs.length - answered} soal belum dijawab.`}</p>
            <div className="mt-4 flex justify-center gap-2">
              {!warn && <button className="chip" onClick={() => setConfirm(false)}>Lanjut mengerjakan</button>}
              <button className="btn-primary rounded-full px-5 py-2 text-sm" onClick={() => { if (!warn) return finish(); setWarn(false); document.documentElement.requestFullscreen?.().catch(() => {}); }}>{warn ? "Kembali ke ujian" : "Kumpulkan"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
