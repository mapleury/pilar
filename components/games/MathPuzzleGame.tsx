"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GameStage } from "./GameStage";

interface Puzzle {
  prompt: string;
  options: number[];
  answer: number;
}

function makePuzzle(round: number): Puzzle {
  const kind = round % 3;
  let prompt = "";
  let ans = 0;
  if (kind === 0) {
    const a = 2 + (round % 5);
    const x = 1 + Math.floor(Math.random() * 9);
    const b = 3 + Math.floor(Math.random() * 10);
    const c = a * x + b;
    prompt = `Jika ${a}x + ${b} = ${c}, berapakah nilai x?`;
    ans = x;
  } else if (kind === 1) {
    const a = 2 + Math.floor(Math.random() * 6);
    const d = 2 + Math.floor(Math.random() * 5);
    const n = 4 + (round % 5);
    prompt = `Barisan aritmetika: suku pertama ${a}, beda ${d}. Suku ke-${n} adalah...`;
    ans = a + (n - 1) * d;
  } else {
    const x = 2 + Math.floor(Math.random() * 6);
    const b = 1 + Math.floor(Math.random() * 5);
    prompt = `Nilai dari f(${x}) untuk f(x) = x² + ${b}x adalah...`;
    ans = x * x + b * x;
  }
  const set = new Set<number>([ans]);
  while (set.size < 4) {
    const delta = (Math.floor(Math.random() * 7) - 3) || 4;
    set.add(ans + delta);
  }
  return { prompt, options: [...set].sort(() => Math.random() - 0.5), answer: ans };
}

const LETTERS = ["A", "B", "C", "D"];

export function MathPuzzleGame({
  onFinish,
  onBack,
}: {
  onFinish: (score: number, won: boolean) => void;
  onBack: () => void;
}) {
  const [timeLeft, setTimeLeft] = useState(45);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [puzzle, setPuzzle] = useState<Puzzle>(() => makePuzzle(0));
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (timeLeft <= 0) {
      setDone(true);
      onFinish(score, score >= 60);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, done, score, onFinish]);

  const pick = (val: number) => {
    if (done) return;
    if (val === puzzle.answer) {
      const nextCombo = combo + 1;
      const pts = 20 + Math.min(30, (nextCombo - 1) * 5);
      setScore((s) => s + pts);
      setCombo(nextCombo);
      setFeedback({ ok: true, text: `Benar! +${pts} poin${nextCombo > 1 ? ` (Kombo x${nextCombo})` : ""}` });
    } else {
      setCombo(0);
      setFeedback({ ok: false, text: `Kurang tepat — jawabannya ${puzzle.answer}` });
    }
    const nextRound = round + 1;
    setRound(nextRound);
    setPuzzle(makePuzzle(nextRound));
  };

  if (done) {
    const won = score >= 60;
    return (
      <GameStage title="Teka-teki Matematika" subtitle="Hasil Permainan" icon="∑" accent="#385DD6" onBack={onBack}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl">
            {won ? "🏆" : "💪"}
          </div>
          <p className="text-4xl font-bold tracking-tight text-[#1E3A8A]">{score} poin</p>
          <p className="mx-auto max-w-sm text-sm text-muted">
            {won ? "Hebat! Kamu meraih skor minimal 60 dan membuka bonus XP." : "Capai minimal 60 poin untuk menang. Yuk coba lagi!"}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => { setTimeLeft(45); setRound(0); setScore(0); setCombo(0); setFeedback(null); setDone(false); setPuzzle(makePuzzle(0)); }}
              className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Main lagi
            </button>
            <button onClick={onBack} className="rounded-full border border-line bg-white px-6 py-2.5 text-sm font-medium hover:border-accent">
              Kembali ke Game
            </button>
          </div>
        </div>
      </GameStage>
    );
  }

  return (
    <GameStage title="Teka-teki Matematika" subtitle="Aljabar, Barisan & Fungsi" icon="∑" accent="#385DD6" onBack={onBack} backLabel="Keluar">
      <div className="space-y-5">
        {/* HUD */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#1E3A8A]">
              Skor: {score}
            </span>
            {combo > 1 && (
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-sun">
                🔥 Kombo x{combo}
              </span>
            )}
          </div>
          <span className={`rounded-full px-3.5 py-1 font-mono text-xs font-bold ${timeLeft <= 10 ? "animate-pulse bg-red-100 text-red-700" : "bg-soft text-[#1E3A8A]"}`}>
            ⏱ {timeLeft}s
          </span>
        </div>

        {/* Time bar */}
        <div className="h-2 overflow-hidden rounded-full bg-blue-100/70">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${timeLeft <= 10 ? "bg-red-500" : "bg-gradient-to-r from-[#385DD6] to-[#60A5FA]"}`}
            style={{ width: `${(timeLeft / 45) * 100}%` }}
          />
        </div>

        {/* Question box */}
        <motion.div
          key={round}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-blue-100 bg-white/90 p-5 text-center shadow-sm"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Soal #{round + 1}</p>
          <p className="mt-2 text-lg font-semibold text-[#1E3A8A] sm:text-xl">{puzzle.prompt}</p>
        </motion.div>

        {/* Tactile option buttons */}
        <div className="grid grid-cols-2 gap-3">
          {puzzle.options.map((opt, idx) => (
            <motion.button
              key={`${round}-${opt}`}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -2 }}
              onClick={() => pick(opt)}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 text-left shadow-sm transition hover:border-accent hover:bg-blue-50/50"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-soft text-xs font-bold text-[#1E3A8A]">
                {LETTERS[idx]}
              </span>
              <span className="font-mono text-base font-semibold text-ink">{opt}</span>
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
