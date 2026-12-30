"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  DAILY_MISSIONS,
  dailyFeaturedGame,
  levelFromXp,
  todayKey,
  type GamificationState,
} from "@/lib/gamification";
import { MathPuzzleGame } from "./MathPuzzleGame";
import { PhysicsChallengeGame } from "./PhysicsChallengeGame";
import { MoleculeBuilderGame } from "./MoleculeBuilderGame";
import { BossChallengeGame } from "./BossChallengeGame";
import { TimedMissionGame } from "./TimedMissionGame";

type Mode = "hub" | "math" | "physics" | "molecule" | "timed" | "boss";
type Category = "all" | "timed" | "lab" | "boss";

interface GameCardDef {
  id: Exclude<Mode, "hub">;
  title: string;
  desc: string;
  badge: string;
  badgeId: string;
  category: Exclude<Category, "all">;
  subject: string;
  duration: string;
  accent: string;
  icon: string;
}

const CARDS: GameCardDef[] = [
  { id: "math", title: "Teka-teki Matematika", desc: "Selesaikan persamaan aljabar, barisan, dan fungsi dalam 45 detik.", badge: "Jagoan Matematika", badgeId: "math_wiz", category: "timed", subject: "Matematika", duration: "45 detik", accent: "#385DD6", icon: "∑" },
  { id: "timed", title: "Misi Berwaktu", desc: "Kejar target jawaban benar lintas Matematika, Fisika, dan Kimia dalam 60 detik.", badge: "Pelari Cepat", badgeId: "timed_runner", category: "timed", subject: "Campuran", duration: "60 detik", accent: "#1E3A8A", icon: "⏱" },
  { id: "physics", title: "Tantangan Fisika", desc: "Atur sudut dan kecepatan proyektil untuk mengenai target secara akurat.", badge: "Ahli Fisika", badgeId: "physics_ace", category: "lab", subject: "Fisika", duration: "5 ronde", accent: "#0EA5E9", icon: "◎" },
  { id: "molecule", title: "Rakit Molekul", desc: "Susun jumlah atom dan tebak bentuk VSEPR dari molekul kimia.", badge: "Perakit Molekul", badgeId: "molecule_master", category: "lab", subject: "Kimia", duration: "5 ronde", accent: "#FB732A", icon: "⬡" },
  { id: "boss", title: "Boss Challenge", desc: "Lawan Boss STEM dengan soal gabungan Matematika, Fisika, dan Kimia.", badge: "Penakluk Boss", badgeId: "boss_slayer", category: "boss", subject: "Arena STEM", duration: "10 soal", accent: "#DC2626", icon: "⚔" },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: "all", label: "Semua Game" },
  { id: "timed", label: "Berwaktu" },
  { id: "lab", label: "Eksperimen" },
  { id: "boss", label: "Boss" },
];

export function GamesHub({
  gamification,
  onGameResult,
}: {
  gamification: GamificationState;
  onGameResult: (gameId: string, score: number, won: boolean, isDaily?: boolean) => void;
}) {
  const [mode, setMode] = useState<Mode>("hub");
  const [category, setCategory] = useState<Category>("all");
  const [isDailyRun, setIsDailyRun] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const lvl = levelFromXp(gamification.xp);
  const today = todayKey();
  const featuredId = dailyFeaturedGame(today);
  const featured = CARDS.find((c) => c.id === featuredId) ?? CARDS[0];
  const dailyDone = gamification.dailyGameDate === today;

  const finishGame = (gameId: string, score: number, won: boolean) => {
    const baseXp = won ? 60 : 25;
    const bonus = isDailyRun && !dailyDone ? 2 : 1;
    onGameResult(gameId, score, won, isDailyRun);
    setToast(`+${baseXp * bonus} XP diraih${bonus === 2 ? " (Bonus Harian 2x!)" : ""}`);
    setIsDailyRun(false);
    setTimeout(() => setToast(null), 4000);
  };

  const launch = (id: Exclude<Mode, "hub">, daily = false) => {
    setIsDailyRun(daily);
    setMode(id);
  };

  if (mode === "math") return <MathPuzzleGame onBack={() => setMode("hub")} onFinish={(s, w) => finishGame("math", s, w)} />;
  if (mode === "physics") return <PhysicsChallengeGame onBack={() => setMode("hub")} onFinish={(s, w) => finishGame("physics", s, w)} />;
  if (mode === "molecule") return <MoleculeBuilderGame onBack={() => setMode("hub")} onFinish={(s, w) => finishGame("molecule", s, w)} />;
  if (mode === "timed") return <TimedMissionGame onBack={() => setMode("hub")} onFinish={(s, w) => finishGame("timed", s, w)} />;
  if (mode === "boss") return <BossChallengeGame onBack={() => setMode("hub")} onFinish={(s, w) => finishGame("boss", s, w)} />;

  const visible = category === "all" ? CARDS : CARDS.filter((c) => c.category === category);

  return (
    <div className="space-y-6">
      {toast && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-xl rounded-2xl border border-accent/30 bg-gradient-to-r from-[#EEF4FF] to-[#FFF6EF] px-5 py-3 text-center text-sm font-semibold text-[#1E3A8A] shadow-sm"
        >
          🎉 {toast}
        </motion.div>
      )}

      {/* Featured Daily Mini-Game Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-[#385DD6] via-[#1E3A8A] to-[#0F2460] p-6 text-white shadow-[0_18px_45px_rgba(30,58,138,0.22)]">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#FB732A]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-10 h-44 w-44 rounded-full bg-[#60A5FA]/25 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl backdrop-blur-md">
              {featured.icon}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FB732A] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Mini-Game Harian
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${dailyDone ? "bg-emerald-400/20 text-emerald-200 border border-emerald-300/30" : "bg-white/15 text-blue-100 border border-white/20"}`}>
                  {dailyDone ? "Sudah diklaim hari ini ✓" : "Bonus 2x XP"}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{featured.title}</h2>
              <p className="mt-1 max-w-lg text-sm text-blue-100/90">{featured.desc}</p>
            </div>
          </div>

          <button
            onClick={() => launch(featured.id, true)}
            className="shrink-0 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#1E3A8A] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            {dailyDone ? "Main lagi" : "Mainkan (2x XP) →"}
          </button>
        </div>
      </section>

      {/* Top status */}
      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-3xl border border-white/80 bg-gradient-to-br from-[#F8FAFF] to-white p-5 shadow-sm md:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted">Level {lvl.level}</p>
              <p className="text-3xl font-semibold tracking-tight text-[#1E3A8A]">{gamification.xp} XP</p>
            </div>
            <span className="rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#385DD6] shadow-sm">
              {gamification.gamesPlayed} game dimainkan
            </span>
          </div>
          <div className="mt-3.5 h-2.5 overflow-hidden rounded-full bg-blue-100/70">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${lvl.progressPct}%` }}
              transition={{ duration: 0.5 }}
              className="h-full rounded-full bg-gradient-to-r from-[#385DD6] to-[#FB732A]"
            />
          </div>
          <p className="mt-2 text-xs text-muted">
            {Math.max(0, lvl.nextLevelXp - gamification.xp)} XP lagi menuju Level {lvl.level + 1}
          </p>
        </section>

        <section className="rounded-3xl border border-white/80 bg-gradient-to-br from-[#FFF7F1] to-white p-5 shadow-sm">
          <h2 className="mb-3 flex items-center justify-between text-sm font-semibold text-[#1E3A8A]">
            <span>Misi Harian</span>
            <span className="text-[11px] font-normal text-muted">Reset harian</span>
          </h2>
          <ul className="space-y-2 text-xs">
            {DAILY_MISSIONS.map((m) => {
              const prog = Math.min(m.target, gamification.missionProgress[m.id] ?? 0);
              const done = prog >= m.target;
              return (
                <li key={m.id} className="flex items-center justify-between gap-2">
                  <span className={`flex items-center gap-2 ${done ? "line-through text-muted" : "text-ink"}`}>
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] ${done ? "bg-emerald-500 text-white" : "border border-line bg-white"}`}>
                      {done ? "✓" : ""}
                    </span>
                    {m.title}
                  </span>
                  <span className="font-mono text-muted">{prog}/{m.target}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setCategory(f.id)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              category === f.id
                ? "border-accent bg-accent text-white shadow-sm"
                : "border-line bg-white/80 text-muted hover:border-accent hover:text-[#1E3A8A]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Playable game cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((c) => {
          const hs = gamification.highScores[c.id] ?? 0;
          const badgeEarned = gamification.badges.includes(c.badgeId);
          return (
            <div key={c.id} className="card flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.accent }} />
                    <h2 className="text-lg font-semibold">{c.title}</h2>
                  </div>
                  <span className="rounded-full bg-soft px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    {c.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted">{c.desc}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span>{badgeEarned ? "🏅" : "🔒"} {c.badge}</span>
                  {hs > 0 && <span className="rounded-full bg-soft px-2 py-0.5 font-medium text-ink">Terbaik: {hs}</span>}
                </div>
                <button onClick={() => launch(c.id, false)} className="btn-primary rounded-full px-4 py-1.5 text-sm">
                  Mainkan
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
