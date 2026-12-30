"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { GameStage } from "./GameStage";

const G = 9.8;

function rangeOf(v0: number, deg: number): number {
  const rad = (deg * Math.PI) / 180;
  return (v0 * v0 * Math.sin(2 * rad)) / G;
}

export function PhysicsChallengeGame({
  onFinish,
  onBack,
}: {
  onFinish: (score: number, won: boolean) => void;
  onBack: () => void;
}) {
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(() => 18 + Math.floor(Math.random() * 28));
  const [v0, setV0] = useState(18);
  const [angle, setAngle] = useState(45);
  const [score, setScore] = useState(0);
  const [lastShot, setLastShot] = useState<{ x: number; ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);

  const landing = useMemo(() => rangeOf(v0, angle), [v0, angle]);

  const pathD = useMemo(() => {
    const rad = (angle * Math.PI) / 180;
    const tFlight = (2 * v0 * Math.sin(rad)) / G;
    const pts: string[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * tFlight;
      const x = v0 * Math.cos(rad) * t;
      const y = v0 * Math.sin(rad) * t - 0.5 * G * t * t;
      const sx = 28 + Math.min(310, (x / 65) * 310);
      const sy = 132 - Math.max(0, (y / 32) * 112);
      pts.push(`${i === 0 ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [v0, angle]);

  const fire = () => {
    const diff = Math.abs(landing - target);
    let pts = 0;
    if (diff <= 1.5) pts = 40;
    else if (diff <= 3.5) pts = 25;
    else if (diff <= 6.5) pts = 10;

    const nextScore = score + pts;
    setScore(nextScore);
    setLastShot({
      x: landing,
      ok: pts >= 25,
      text: `Jarak jatuh: ${landing.toFixed(1)} m (Target: ${target} m) → +${pts} poin`,
    });

    if (round >= 5) {
      setDone(true);
      onFinish(nextScore, nextScore >= 80);
    } else {
      setRound((r) => r + 1);
      setTarget(14 + Math.floor(Math.random() * 38));
    }
  };

  if (done) {
    const won = score >= 80;
    return (
      <GameStage title="Tantangan Fisika" subtitle="Hasil Permainan" icon="◎" accent="#0EA5E9" onBack={onBack}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-3xl">
            {won ? "🎯" : "💪"}
          </div>
          <p className="text-4xl font-bold tracking-tight text-[#1E3A8A]">{score} / 200 poin</p>
          <p className="mx-auto max-w-sm text-sm text-muted">
            {won ? "Bidikkan proyektilmu sangat akurat! Lencana Ahli Fisika terbuka." : "Capai minimal 80 poin dari 5 ronde untuk menang."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button onClick={() => { setRound(1); setScore(0); setLastShot(null); setDone(false); setTarget(24); }} className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold">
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

  const targetX = 28 + Math.min(310, (target / 65) * 310);
  const lastX = lastShot ? 28 + Math.min(310, (lastShot.x / 65) * 310) : null;

  return (
    <GameStage title="Tantangan Fisika" subtitle="Gerak Parabola & Proyektil" icon="◎" accent="#0EA5E9" onBack={onBack} backLabel="Keluar">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span className="rounded-full bg-sky-50 px-3.5 py-1 text-[#0369A1]">Ronde {round} / 5 • Skor: {score}</span>
          <span className="rounded-full bg-orange-50 px-3.5 py-1 text-sun">🎯 Target: {target} m</span>
        </div>

        {/* Rich SVG Range */}
        <svg viewBox="0 0 360 156" className="w-full rounded-2xl border border-blue-100 shadow-inner">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <rect width="360" height="156" fill="url(#skyGrad)" />
          {/* Distance grid ticks */}
          {[10, 20, 30, 40, 50, 60].map((m) => {
            const gx = 28 + (m / 65) * 310;
            return (
              <g key={m}>
                <line x1={gx} y1="14" x2={gx} y2="132" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                <text x={gx} y="148" textAnchor="middle" fontSize="9" fill="#64748B">{m}m</text>
              </g>
            );
          })}
          {/* Ground turf */}
          <rect x="0" y="132" width="360" height="24" fill="#E0F2FE" opacity="0.55" />
          <line x1="12" y1="132" x2="348" y2="132" stroke="#385DD6" strokeWidth="2" opacity="0.4" />
          {/* Trajectory */}
          <path d={pathD} fill="none" stroke="#385DD6" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* Launcher */}
          <circle cx="28" cy="132" r="7" fill="#1E3A8A" />
          <circle cx="28" cy="132" r="3" fill="#60A5FA" />
          {/* Previous shot marker */}
          {lastX !== null && <circle cx={lastX} cy="132" r="4.5" fill={lastShot?.ok ? "#10B981" : "#94A3B8"} />}
          {/* Target bullseye */}
          <circle cx={targetX} cy="132" r="10" fill="#FB732A" opacity="0.22" />
          <circle cx={targetX} cy="132" r="6" fill="#FB732A" />
          <circle cx={targetX} cy="132" r="2.5" fill="#FFFFFF" />
          <text x={targetX} y="116" textAnchor="middle" fontSize="10" fontWeight="600" fill="#C2410C">{target}m</text>
        </svg>

        <div className="grid gap-4 rounded-2xl border border-line/70 bg-white/80 p-4 sm:grid-cols-2 text-sm">
          <label className="block">
            <span className="flex justify-between text-xs font-medium text-muted">
              <span>Kecepatan awal (v₀)</span>
              <b className="font-mono text-[#1E3A8A]">{v0} m/s</b>
            </span>
            <input type="range" min={8} max={28} step={1} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="mt-2 w-full accent-[#385DD6]" />
          </label>
          <label className="block">
            <span className="flex justify-between text-xs font-medium text-muted">
              <span>Sudut elevasi (θ)</span>
              <b className="font-mono text-[#1E3A8A]">{angle}°</b>
            </span>
            <input type="range" min={15} max={75} step={1} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="mt-2 w-full accent-[#FB732A]" />
          </label>
        </div>

        {lastShot && (
          <div className={`rounded-2xl px-4 py-2 text-center text-xs font-semibold ${lastShot.ok ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
            {lastShot.text}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={fire}
          className="w-full rounded-full bg-gradient-to-r from-[#385DD6] to-[#0EA5E9] py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
        >
          🚀 Tembakkan Proyektil!
        </motion.button>
      </div>
    </GameStage>
  );
}
