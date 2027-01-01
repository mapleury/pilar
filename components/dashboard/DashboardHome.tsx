"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bell, ChevronLeft, ChevronRight, Gamepad2, Lightbulb, Sigma, Timer } from "lucide-react";
import { subjectById, type SubjectId } from "@/lib/data";
import { daysUntil, groups, type GroupId, type Settings } from "@/lib/groups";
import { computeStreak, levelFromXp, todayKey, type GamificationState } from "@/lib/gamification";
import type { Stats } from "@/components/Dashboard";
import { useAuth } from "@/src/features/auth/context/AuthContext";
import { getDaysUntilTka, profileService } from "@/src/services/profileService";
import { useDashboardMetrics } from "@/src/features/dashboard/hooks/useDashboardMetrics";
import { Cube3D, Flask3D, Folder } from "./Interactive3D";
import { card, percent, use3DView } from "./shared";
import { PixelWave } from "./PixelWave";
import { useAvatarColor } from "../avatar";
import { Home } from "../Pages";
import { TodoNote } from "./TodoNote";

const CHIP = "transition hover:bg-gradient-to-r hover:from-indigo-50 hover:to-orange-50";

const REWARDS = [
  { name: "Tema pulau", xp: 500 },
  { name: "Lencana Fisika", xp: 800 },
  { name: "Pohon sakura", xp: 1200 },
];

interface Props {
  gamification: GamificationState;
  stats: Stats;
  settings: Settings;
  go: (route: string) => void;
  last?: { subject: SubjectId; topic: number };
}

export function DashboardHome({ stats, settings, go, last, gamification }: Props) {
  const router = useRouter();
  const { user } = useAuth();
  const { subjectMastery, weakTopics } = useDashboardMetrics();
  const level = levelFromXp(gamification.xp);
  const g = {
    xp: gamification.xp,
    level: level.level,
    nextLevelXp: level.nextLevelXp,
    levelProgressPercent: level.progressPct,
    streakDays: computeStreak(gamification.activeDays),
    // last 7 days, oldest first
    streakBoxes: Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - 6 + i);
      return gamification.activeDays.includes(todayKey(d));
    }),
  };
  const [avatar] = useAvatarColor(user?.id);
  const reduced = useReducedMotion();
  const calm = settings.calm || !!reduced;
  const [view3D, toggle3D] = use3DView();
  const [date, setDate] = useState(() => new Date());
  const [bell, setBell] = useState(false);
  const [tkaDate, setTkaDate] = useState("");
  const [groupId, setGroupId] = useState<GroupId>(
    () => groups.find((x) => last && x.subjects.includes(last.subject))?.id ?? "math",
  );

  useEffect(() => {
    let active = true;
    setTkaDate("");
    if (user) profileService.getSettings(user.id).then((s) => active && setTkaDate(s.tkaTargetDate));
    return () => { active = false; };
  }, [user]);

  const target = tkaDate || settings.tka;
  const days = target ? getDaysUntilTka(target) : daysUntil(settings.tka);
  const name = user?.fullName || settings.name || "Pelajar";
  const group = groups.find((x) => x.id === groupId)!;
  const weak = weakTopics[0];
  const reward = REWARDS.find((r) => r.xp > g.xp);
  const shiftDay = (n: number) => setDate((d) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));

  const actions = [
    { label: "Quiz", icon: <Timer />, run: () => go("practice") },
    { label: "Game", icon: <Gamepad2 />, run: () => go("games") },
    { label: "Rumus", icon: <Sigma />, run: () => router.push("/rumus-video") },
  ];

  const header = (
    <header className="flex flex-wrap items-center justify-between gap-3">
      {!view3D && <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Halo, {name}
      </h1>}
      <div className="relative ml-auto flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <span suppressHydrationWarning>
          {date.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
        </span>
        <IconButton label="Hari sebelumnya" onClick={() => shiftDay(-1)}><ChevronLeft className="h-4 w-4" /></IconButton>
        <IconButton label="Hari berikutnya" onClick={() => shiftDay(1)}><ChevronRight className="h-4 w-4" /></IconButton>
        <button
          type="button"
          role="switch"
          aria-checked={view3D}
          onClick={toggle3D}
          className="ml-3 mr-2 flex h-10 items-center gap-2.5 rounded-full border border-slate-200 bg-white pl-4 pr-2.5 text-sm font-semibold"
        >
          3D
          <span className={`flex h-6 w-11 rounded-full p-0.5 ${view3D ? "justify-end bg-[#3B5BDB]" : "justify-start bg-slate-300"}`}>
            <motion.span layout className="h-5 w-5 rounded-full bg-white" />
          </span>
        </button>
        <span className="mr-2 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white"><IconButton label="Notifikasi" onClick={() => setBell((v) => !v)}><Bell className="h-5 w-5" /></IconButton></span>
        <Link href="/pengaturan" aria-label="Profil" className="grid h-10 w-10 place-items-center rounded-full font-bold text-white" style={{ background: avatar }}>
          {name.charAt(0).toUpperCase()}
        </Link>
        <AnimatePresence>
          {bell && (
            <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`${card} absolute right-0 top-12 z-20 w-56 shadow-lg`}>
              Belum ada notifikasi.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </header>
  );

  // 3D on: the original Beranda with SolarSystemHub, under the same header controls
  if (view3D) {
    return (
      <div className="space-y-5 pt-6 sm:pt-10">
        {header}
        <Home stats={stats} settings={settings} go={go} last={last} gamification={gamification} />
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-6 text-slate-900 sm:pt-10">
      {header}

      <div className="grid gap-4 lg:grid-cols-2">
        <section data-tour="tka" className={`${card} relative overflow-hidden !bg-transparent bg-gradient-to-t from-blue-100 via-blue-50 to-white flex flex-col-reverse justify-between gap-3 sm:flex-row sm:!p-7`}>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-20 [mask-image:linear-gradient(to_top,#000,transparent)]">
            <PixelWave calm={calm} colors={["#6C8CFF", "#A9BCFF"]} />
          </div>
          <div className="relative flex min-w-0 flex-1 flex-col justify-between gap-6">
            <Link href="/pengaturan" className="block">
              <span className="text-base text-slate-800">hari sebelum TKA</span>
              <span className="block text-5xl font-extrabold tracking-tight text-slate-900">{days ?? "?"}</span>
            </Link>
            <div>
              <h2 className="mb-2 text-sm font-bold">Rekomendasi</h2>
              <motion.div whileHover={{ x: 4 }}>
                <Link href={weak?.actionHref ?? "/riwayat"} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-xs font-semibold">
                  <Lightbulb className="h-5 w-5 shrink-0 text-[#F97316]" />
                  <span className="flex-1">
                    {weak ? `Kamu lemah di ${weak.topic} (${weak.accuracy}%)` : "Kerjakan kuis untuk mendapat rekomendasi"}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" />
                </Link>
              </motion.div>
            </div>
          </div>
          <Flask3D />
        </section>

        <div className="grid content-start gap-4 sm:grid-cols-2">
          {/* Two identical halves make the loop seamless. */}
          <div className={`${card} min-w-0 overflow-hidden !px-0 !py-3 sm:col-span-2`}>
            <style>{`@keyframes slide{to{transform:translateX(-50%)}}@keyframes shake{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}.marquee:hover,.marquee:focus-within{animation-play-state:paused}.shaker:hover>span{animation:shake .35s ease-in-out 2}`}</style>
            <div className="marquee flex w-max" style={{ animation: calm ? "none" : "slide 18s linear infinite" }}>
              {[...actions, ...actions, ...actions, ...actions].map((a, i) => (
                <button key={i} type="button" onClick={a.run} tabIndex={i < 3 ? 0 : -1} aria-hidden={i >= 3} className={`shaker mr-3 flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-5 text-sm font-bold ${CHIP}`}>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-900 text-white [&>svg]:h-4 [&>svg]:w-4 [&>svg]:stroke-[2.75]">{a.icon}</span>
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <section className={card}>
            <Row left="Streak" right={`${g.streakDays} hari`} />
            <div className="my-3 flex gap-1">
              {g.streakBoxes.map((done, i) => (
                <span key={i} className={`h-2 flex-1 rounded-full ${done ? "bg-[#F97316]" : "bg-slate-200"}`} />
              ))}
            </div>
            <hr className="mb-3 border-slate-200" />
            <Row left={`Level ${g.level}`} right={`${g.xp} / ${g.nextLevelXp} XP`} />
            <div className="my-3 h-1.5 rounded-full bg-slate-200">
              <motion.div className="h-full rounded-full bg-[#3B5BDB]" initial={{ width: 0 }} animate={{ width: `${g.levelProgressPercent}%` }} />
            </div>
            <p className="text-slate-500">
              {reward ? `Hadiah berikutnya: ${reward.name}, ${reward.xp} XP` : "Semua hadiah sudah terbuka"}
            </p>
          </section>

          <TodoNote storageKey={`pilar:todo:${user?.id ?? "guest"}:${date.toDateString()}`} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[2.7fr_1fr]">
        <section data-tour="subjects" className={card}>
          <h2 className="mb-3 font-bold">Mata pelajaran</h2>
          <div className="grid grid-cols-3 gap-1 sm:gap-6">
            {groups.map((x) => {
              const accuracy = subjectMastery.find((m) => String(m.subject) === x.title)?.accuracyPercent ?? 0;
              return (
                <Folder
                  key={x.id}
                  id={x.id}
                  title={x.title}
                  caption={`Akurasi kuis ${accuracy}%`}
                  progress={percent(x.subjects, stats)}
                  selected={x.id === groupId}
                  // first click selects, second click opens
                  onClick={() => (x.id === groupId ? go(`subject/${x.id}`) : setGroupId(x.id))}
                />
              );
            })}
          </div>
          <motion.div key={groupId} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
            {group.subjects.map((id) => (
              <button key={id} type="button" onClick={() => go(`learn/${id}`)} className={`rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold sm:text-sm ${CHIP}`}>
                {subjectById(id).title}
              </button>
            ))}
            <span className="text-sm text-slate-500">{percent(group.subjects, stats)}%</span>
          </motion.div>
        </section>

        <section className={`${card} group relative overflow-hidden`}>
          <h2 className="text-lg font-bold">3D Lab</h2>
          <Cube3D calm={calm} onOpen={() => go(`lab/${groupId}`)} />
          <button
            type="button"
            onClick={() => go(`lab/${groupId}`)}
            className="absolute inset-x-0 bottom-0 flex h-1/2 items-end justify-center pb-6 text-xl font-extrabold text-white opacity-0 backdrop-blur-md transition duration-500 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
            // the mask fades both the colour and the blur, so no rectangle edge shows
            style={{ background: "linear-gradient(to top, #FF9962 20%, rgba(255,153,98,.55) 60%, transparent)", maskImage: "linear-gradient(to top, #000 45%, transparent)", WebkitMaskImage: "linear-gradient(to top, #000 45%, transparent)" }}
          >
            <PixelWave calm={calm} />
            <span className="relative flex items-center gap-2 [text-shadow:0_1px_8px_rgba(124,45,18,.7)]">
              Buka Lab!
              <ArrowRight className="h-5 w-5 drop-shadow-md" strokeWidth={3} />
            </span>
          </button>
        </section>
      </div>
    </div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="rounded-lg p-1.5 hover:bg-slate-100">
      {children}
    </button>
  );
}

function Row({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex justify-between text-lg">
      <span className="font-bold">{left}</span>
      <span className="font-semibold tabular-nums">{right}</span>
    </div>
  );
}
