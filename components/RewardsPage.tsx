"use client";

import dynamic from "next/dynamic";
import {
  BADGES,
  ISLAND_ITEMS,
  buildLeaderboard,
  type GamificationState,
} from "@/lib/gamification";
import { Bar, widgets } from "./Dashboard";

const ProductivityIsland3D = dynamic(() => import("./viz/ProductivityIsland3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] items-center justify-center rounded-3xl border border-white/80 bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#FFF6EF] text-sm text-[#1E3A8A]">
      Memuat Pulau Produktivitas 3D…
    </div>
  ),
});

export function RewardsPage({
  gamification,
  userName,
  calm,
  go,
}: {
  gamification: GamificationState;
  userName: string;
  calm: boolean;
  go: (r: string) => void;
}) {
  const w = widgets(go, gamification);
  const leaderboard = buildLeaderboard(userName, gamification.xp);

  return (
    <div className="space-y-6">
      <ProductivityIsland3D xp={gamification.xp} calm={calm} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="grid">{w.xp}</div>
        <div className="grid">{w.streak}</div>
        <div className="grid">{w.missions}</div>
      </div>

      {/* Island Items */}
      <section className="card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Elemen Pulau Virtual</h2>
          <span className="text-xs text-muted">Terbuka otomatis sesuai total XP</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ISLAND_ITEMS.map((item) => {
            const unlocked = gamification.xp >= item.minXp;
            const pct = Math.min(100, Math.round((gamification.xp / item.minXp) * 100));
            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-3.5 text-sm transition ${unlocked ? "border-accent/40 bg-soft/60" : "border-line bg-white"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{item.label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${unlocked ? "bg-accent text-white" : "bg-soft text-muted"}`}>
                    {unlocked ? "Terbuka" : `${item.minXp} XP`}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">{item.desc}</p>
                {!unlocked && (
                  <div className="mt-2.5">
                    <Bar v={pct} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Badge Gallery */}
        <section className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">Galeri Lencana</h2>
            <span className="text-xs text-muted">{gamification.badges.length}/{BADGES.length} diraih</span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {BADGES.map((b) => {
              const earned = gamification.badges.includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`rounded-2xl border p-3 text-xs ${earned ? "border-accent/40 bg-accent/5" : "border-line opacity-60"}`}
                >
                  <p className="font-semibold text-ink">{earned ? "🏅 " : "🔒 "}{b.label}</p>
                  <p className="mt-0.5 text-muted">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Leaderboard */}
        <section className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">Papan Peringkat</h2>
            <span className="text-xs text-muted">Minggu ini (simulasi lokal)</span>
          </div>
          <ul className="space-y-2 text-sm">
            {leaderboard.map((entry) => (
              <li
                key={`${entry.name}-${entry.rank}`}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-2 ${
                  entry.isUser ? "border-accent bg-accent/10 font-semibold text-[#1E3A8A]" : "border-line bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${entry.rank <= 3 ? "bg-sun/20 text-sun" : "bg-soft text-muted"}`}>
                    {entry.rank}
                  </span>
                  <span>{entry.name}{entry.isUser ? " (Kamu)" : ""}</span>
                </div>
                <span className="font-mono text-xs">{entry.xp} XP</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
