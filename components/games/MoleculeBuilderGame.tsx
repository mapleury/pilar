"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { CPK, molecules, type El, type Molecule } from "@/lib/molecules";
import { GameStage } from "./GameStage";

const POOL = molecules.slice(0, 9);
const ELEMENTS: El[] = ["H", "C", "N", "O", "F", "B", "Cl"];

function targetCounts(m: Molecule): Partial<Record<El, number>> {
  const counts: Partial<Record<El, number>> = {};
  for (const a of m.atoms) counts[a.el] = (counts[a.el] ?? 0) + 1;
  return counts;
}

export function MoleculeBuilderGame({
  onFinish,
  onBack,
}: {
  onFinish: (score: number, won: boolean) => void;
  onBack: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [counts, setCounts] = useState<Partial<Record<El, number>>>({});
  const [shape, setShape] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);

  const target = POOL[idx];
  const expected = useMemo(() => targetCounts(target), [target]);
  const shapes = useMemo(() => [...new Set(POOL.map((m) => m.shape))], []);

  const adjust = (el: El, delta: number) => {
    setCounts((prev) => ({ ...prev, [el]: Math.max(0, (prev[el] ?? 0) + delta) }));
  };

  const selectedAtoms = ELEMENTS.flatMap((el) => Array.from({ length: counts[el] ?? 0 }, (_, i) => ({ el, key: `${el}-${i}` })));

  const submit = () => {
    const atomsMatch = ELEMENTS.every((el) => (counts[el] ?? 0) === (expected[el] ?? 0));
    const shapeMatch = shape === target.shape;
    let pts = 0;
    if (atomsMatch && shapeMatch) pts = 30;
    else if (atomsMatch) pts = 15;

    const nextScore = score + pts;
    setScore(nextScore);
    setMsg({
      ok: pts === 30,
      text:
        atomsMatch && shapeMatch
          ? `Tepat! ${target.name} (${target.formula}) selesai. +30 poin`
          : atomsMatch
            ? `Komposisi benar, tapi bentuknya ${target.shape}. +15 poin`
            : `Belum tepat. ${target.formula} tersusun dari ${Object.entries(expected).map(([k, v]) => `${v}${k}`).join(", ")}.`,
    });

    if (idx + 1 >= 5) {
      setDone(true);
      onFinish(nextScore, nextScore >= 75);
    } else {
      setIdx((i) => i + 1);
      setCounts({});
      setShape("");
    }
  };

  if (done) {
    const won = score >= 75;
    return (
      <GameStage title="Rakit Molekul" subtitle="Hasil Permainan" icon="⬡" accent="#FB732A" onBack={onBack}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-3xl">
            {won ? "⚗️" : "💪"}
          </div>
          <p className="text-4xl font-bold tracking-tight text-[#1E3A8A]">{score} / 150 poin</p>
          <p className="mx-auto max-w-sm text-sm text-muted">
            {won ? "Keren! Kamu menguasai komposisi dan bentuk VSEPR molekul." : "Capai minimal 75 poin untuk menang."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button onClick={() => { setIdx(0); setScore(0); setCounts({}); setShape(""); setMsg(null); setDone(false); }} className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold">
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
    <GameStage title="Rakit Molekul" subtitle="Komposisi Atom & Bentuk VSEPR" icon="⬡" accent="#FB732A" onBack={onBack} backLabel="Keluar">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span className="rounded-full bg-orange-50 px-3.5 py-1 text-sun">Molekul {idx + 1} / 5 • Skor: {score}</span>
          <span className="rounded-full bg-blue-50 px-3.5 py-1 font-mono text-[#1E3A8A]">{target.formula}</span>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-white/90 p-4 text-center shadow-sm">
          <p className="text-lg font-semibold text-[#1E3A8A]">Rakit: {target.name} ({target.formula})</p>
          <div className="mt-3 flex min-h-[42px] flex-wrap items-center justify-center gap-2 rounded-xl bg-soft/70 p-2">
            {selectedAtoms.length === 0 ? (
              <span className="text-xs text-muted">Klik + untuk menambahkan atom ke wadah molekul</span>
            ) : (
              selectedAtoms.map((a) => (
                <motion.span
                  key={a.key}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 text-[11px] font-bold shadow-sm"
                  style={{
                    backgroundColor: CPK[a.el],
                    color: a.el === "C" || a.el === "N" || a.el === "O" ? "#FFFFFF" : "#111111",
                  }}
                >
                  {a.el}
                </motion.span>
              ))
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {ELEMENTS.map((el) => (
            <div key={el} className="flex items-center justify-between rounded-2xl border border-line bg-white px-3 py-2 text-sm shadow-sm">
              <span className="flex items-center gap-1.5 font-semibold">
                <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: CPK[el] }} />
                {el}
              </span>
              <div className="flex items-center gap-1.5">
                <button onClick={() => adjust(el, -1)} className="h-6 w-6 rounded-full bg-soft text-xs font-bold transition hover:bg-red-100">-</button>
                <span className="w-4 text-center font-mono text-xs font-bold">{counts[el] ?? 0}</span>
                <button onClick={() => adjust(el, 1)} className="h-6 w-6 rounded-full bg-soft text-xs font-bold transition hover:bg-blue-100">+</button>
              </div>
            </div>
          ))}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#1E3A8A]">Bentuk Molekul (VSEPR)</label>
          <select value={shape} onChange={(e) => setShape(e.target.value)} className="w-full rounded-2xl border border-line bg-white p-3 text-sm shadow-sm focus:border-accent focus:outline-none">
            <option value="">Pilih bentuk…</option>
            {shapes.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {msg && (
          <div className={`rounded-2xl px-4 py-2 text-center text-xs font-semibold ${msg.ok ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
            {msg.text}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={submit}
          className="w-full rounded-full bg-gradient-to-r from-[#FB732A] to-[#FC9F6E] py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105"
        >
          Periksa Molekul →
        </motion.button>
      </div>
    </GameStage>
  );
}
