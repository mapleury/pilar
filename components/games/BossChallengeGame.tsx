"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { subjects, type SingleQuestion } from "@/lib/data";
import { GameStage } from "./GameStage";

const LETTERS = ["A", "B", "C", "D"];

export function BossChallengeGame({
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
    return all.sort(() => Math.random() - 0.5).slice(0, 10);
  }, []);

  const [idx, setIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [hitKey, setHitKey] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);

  const q = pool[idx];

  const answer = (choice: number) => {
    if (done || !q) return;
    let nextHp = bossHp;
    let nextHearts = hearts;
    let nextScore = score;

    if (choice === q.answer) {
      nextHp = Math.max(0, bossHp - 25);
      nextScore += 30;
      setHitKey((k) => k + 1);
      setMsg({ ok: true, text: "⚔️ Serangan telak! Boss kehilangan 25 HP." });
    } else {
      nextHearts = Math.max(0, hearts - 1);
      setMsg({ ok: false, text: `Meleset! Jawaban benar: ${q.options[q.answer]}` });
    }

    setBossHp(nextHp);
    setHearts(nextHearts);
    setScore(nextScore);

    if (nextHp <= 0 || nextHearts <= 0 || idx + 1 >= pool.length) {
      setDone(true);
      onFinish(nextScore, nextHp <= 0);
    } else {
      setIdx((i) => i + 1);
    }
  };

  if (done || !q) {
    const won = bossHp <= 0;
    return (
      <GameStage title="Boss Challenge" subtitle="Hasil Pertarungan" icon="⚔" accent="#DC2626" onBack={onBack}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">
            {won ? "👑" : "🛡️"}
          </div>
          <h3 className="text-2xl font-bold text-[#1E3A8A]">{won ? "Boss Dikalahkan!" : "Tantangan Boss Berakhir"}</h3>
          <p className="text-3xl font-bold text-accent">{score} poin</p>
          <p className="mx-auto max-w-sm text-sm text-muted">
            {won ? "Luar biasa! Kamu menaklukkan Boss STEM dan membuka lencana Penakluk Boss." : "Nyawa habis sebelum Boss kalah. Pelajari lagi materinya lalu coba kembali!"}
          </p>
          <div className="flex justify-center pt-2">
            <button onClick={onBack} className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold">Kembali ke Game</button>
          </div>
        </div>
      </GameStage>
    );
  }

  return (
    <GameStage title="Boss Challenge" subtitle="Arena Lintas STEM" icon="⚔" accent="#DC2626" onBack={onBack} backLabel="Kabur">
      <div className="space-y-5">
        {/* Boss Arena Bar */}
        <div className="rounded-2xl border border-red-100 bg-gradient-to-r from-red-50/80 via-white to-orange-50/80 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <motion.div
                key={hitKey}
                animate={hitKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                transition={{ duration: 0.35 }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#FB732A] text-2xl text-white shadow-md"
              >
                👾
              </motion.div>
              <div>
                <p className="text-sm font-bold text-[#1E3A8A]">Boss STEM</p>
                <p className="text-xs text-muted">HP {bossHp} / 100 • Soal {idx + 1}/10</p>
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm shadow-sm" aria-label={`Nyawa ${hearts}`}>
              {"❤️".repeat(hearts)}{"🤍".repeat(3 - hearts)}
            </div>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-red-100">
            <motion.div
              animate={{ width: `${bossHp}%` }}
              transition={{ duration: 0.35 }}
              className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#FB732A]"
            />
          </div>
        </div>

        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-line bg-white/95 p-5 shadow-sm"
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
              className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3.5 text-left text-sm shadow-sm transition hover:border-red-400 hover:bg-red-50/40"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-xs font-bold text-red-700">
                {LETTERS[i] ?? i + 1}
              </span>
              <span className="text-ink">{opt}</span>
            </motion.button>
          ))}
        </div>

        {msg && (
          <div className={`rounded-2xl px-4 py-2 text-center text-xs font-semibold ${msg.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            {msg.text}
          </div>
        )}
      </div>
    </GameStage>
  );
}
