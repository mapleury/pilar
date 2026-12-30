"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { subjects, type SingleQuestion } from "@/lib/data";
import { GameStage } from "./GameStage";

type Tier = { label: string; target: number; seconds: number; accent: string; desc: string };
const TIERS: Tier[] = [
  { label: "Mudah", target: 5, seconds: 60, accent: "#10B981", desc: "Pemanasan cepat" },
  { label: "Sedang", target: 8, seconds: 60, accent: "#385DD6", desc: "Kecepatan TKA" },
  { label: "Sulit", target: 10, seconds: 60, accent: "#FB732A", desc: "Mode juara" },
];

const LETTERS = ["A", "B", "C", "D"];

export function TimedMissionGame({
  onFinish,
  onBack,
}: {
  onFinish: (score: number, won: boolean) => void;
  onBack: () => void;
}) {
  const pool = useMemo(() => {
    const all: SingleQuestion[] = [];
    for (const s of subjects) {
      for (const q of s.questions) {
        if (!q.type || q.type === "single") all.push(q);
      }
    }
    return all.sort(() => Math.random() - 0.5);
  }, []);

  const [tier, setTier] = useState<Tier | null>(null);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!tier || done) return;
    if (timeLeft <= 0) {
      setDone(true);
      onFinish(correct * 20, correct >= tier.target);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [tier, timeLeft, done, correct, onFinish]);

  if (!tier) {
    return (
      <GameStage title="Misi Berwaktu" subtitle="Sprint 60 Detik Lintas Mapel" icon="⏱" accent="#1E3A8A" onBack={onBack}>
        <div className="space-y-5 text-center">
          <p className="text-sm text-muted">Pilih target jawaban benar dari soal acak Matematika, Fisika, dan Kimia.</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {TIERS.map((t) => (
              <motion.button
                key={t.label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setTier(t); setTimeLeft(t.seconds); setIdx(0); setCorrect(0); setDone(false); setFeedback(null); }}
                className="rounded-2xl border border-line bg-white p-5 text-left shadow-sm transition hover:border-accent"
              >
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.accent }} />
                <p className="mt-2 text-lg font-bold text-[#1E3A8A]">{t.label}</p>
                <p className="mt-1 text-xs font-medium text-ink">Target: {t.target} benar</p>
                <p className="text-xs text-muted">{t.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </GameStage>
    );
  }

  if (done) {
    const won = correct >= tier.target;
    const score = correct * 20;
    return (
      <GameStage title="Misi Berwaktu" subtitle="Hasil Misi" icon="⏱" accent="#1E3A8A" onBack={onBack}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl">
            {won ? "🏅" : "⏰"}
          </div>
          <p className="text-4xl font-bold tracking-tight text-[#1E3A8A]">{correct} / {tier.target} benar</p>
          <p className="mx-auto max-w-sm text-sm text-muted">
            Skor: {score} poin. {won ? "Target tercapai! Bonus XP dan lencana Pelari Cepat terbuka." : "Sedikit lagi! Coba lagi untuk mencapai target."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button onClick={() => setTier(null)} className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold">Main lagi</button>
            <button onClick={onBack} className="rounded-full border border-line bg-white px-6 py-2.5 text-sm font-medium hover:border-accent">Kembali ke Game</button>
          </div>
        </div>
      </GameStage>
    );
  }

  const q = pool[idx % pool.length];
  const answer = (choice: number) => {
    const isRight = choice === q.answer;
    const nextCorrect = isRight ? correct + 1 : correct;
    setCorrect(nextCorrect);
    setFeedback({ ok: isRight, text: isRight ? "Benar! +20 poin" : `Kurang tepat. Jawaban: ${q.options[q.answer]}` });
    if (nextCorrect >= tier.target) {
      setDone(true);
      onFinish(nextCorrect * 20, true);
    } else {
      setIdx((i) => i + 1);
    }
  };

  const pct = Math.min(100, Math.round((correct / tier.target) * 100));

  return (
    <GameStage title={`Misi Berwaktu · ${tier.label}`} subtitle={`Target ${tier.target} jawaban benar`} icon="⏱" accent={tier.accent} onBack={onBack} backLabel="Keluar">
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="rounded-full bg-blue-50 px-3.5 py-1 text-[#1E3A8A]">Progres: {correct}/{tier.target} benar</span>
          <span className={`rounded-full px-3.5 py-1 font-mono ${timeLeft <= 10 ? "animate-pulse bg-red-100 text-red-700" : "bg-soft text-[#1E3A8A]"}`}>
            ⏱ {timeLeft}s
          </span>
        </div>

        <div className="h-2.5 overflow-hidden rounded-full bg-blue-100/70">
          <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct}%`, backgroundColor: tier.accent }} />
        </div>

        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-blue-100 bg-white/90 p-5 shadow-sm"
        >
          <p className="text-base font-semibold leading-relaxed text-[#1E3A8A]">{q.prompt}</p>
        </motion.div>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => (
            <motion.button
              key={`${idx}-${opt}`}
              whileTap={{ scale: 0.98 }}
              whileHover={{ x: 3 }}
              onClick={() => answer(i)}
              className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3.5 text-left text-sm shadow-sm transition hover:border-accent hover:bg-blue-50/50"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-soft text-xs font-bold text-[#1E3A8A]">
                {LETTERS[i] ?? i + 1}
              </span>
              <span className="text-ink">{opt}</span>
            </motion.button>
          ))}
        </div>

        {feedback && (
          <div className={`rounded-2xl px-4 py-2 text-center text-xs font-semibold ${feedback.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            {feedback.text}
          </div>
        )}
      </div>
    </GameStage>
  );
}
