"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { subjectById, type SubjectId } from "@/lib/data";
import { groups, type GroupId } from "@/lib/groups";
import GlassButton from "./ui/glass-button";
import PixelBlast from "./ui/PixelBlast";

const BANNER: Record<GroupId, { art: string; color: string }> = {
  math: { art: "/assets/banner-math.svg", color: "#3B5BDB" },
  physics: { art: "/assets/banner-physics.svg", color: "#F97316" },
  chemistry: { art: "/assets/banner.svg", color: "#3B5BDB" },
};
const rise = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

/** Invisible until hovered, focused or tapped; then shows a faint Pixel Blast. */
function HoverBox({ color, calm, children }: { color: string; calm: boolean; children: ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <section
      onPointerEnter={() => setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOn(false)}
      className={`relative isolate overflow-hidden rounded-3xl border p-4 transition-colors duration-500 sm:p-6 ${on ? "border-slate-200 bg-white/60 shadow-sm" : "border-transparent"}`}
    >
      {/* mounted only while active, so only one WebGL canvas runs per hovered box */}
      {on && (
        <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: color === BANNER.physics.color ? 0.55 : 0.3 }} className="pointer-events-none absolute inset-0 -z-10">
          <PixelBlast color={color} pixelSize={4} speed={calm ? 0 : 0.5} enableRipples={false} transparent />
        </motion.div>
      )}
      <div className="space-y-4">{children}</div>
    </section>
  );
}

interface Props {
  group: GroupId;
  go: (r: string) => void;
  visited: Set<string>;
  last?: { subject: SubjectId; topic: number };
}

export function SubjectPage({ group, go, visited, last }: Props) {
  const g = groups.find((x) => x.id === group)!;
  const calm = useReducedMotionConfig();
  const { art, color } = BANNER[group];
  const keys = g.subjects.flatMap((id) => subjectById(id).topics.map((_, i) => `${id}-${i}`));
  const done = keys.filter((k) => visited.has(k)).length;
  const percent = Math.round((done / keys.length) * 100);
  // the last lesson if it is in this group, otherwise the newest first visit here
  const fallback = [...visited].reverse().find((k) => keys.includes(k));
  const resume = last && g.subjects.includes(last.subject)
    ? last
    : fallback
      ? { subject: fallback.slice(0, fallback.lastIndexOf("-")) as SubjectId, topic: Number(fallback.slice(fallback.lastIndexOf("-") + 1)) }
      : undefined;

  return (
    <div className="space-y-6">
      <header className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ opacity: group === "physics" ? 1 : 0.8 }}>
          <PixelBlast key={group} color={color} pixelSize={4} speed={calm ? 0 : 0.5} enableRipples={!calm} transparent />
        </div>
        <div className="pointer-events-none relative flex items-center justify-between gap-4 bg-gradient-to-r from-white via-white/60 to-transparent px-5 py-4 sm:px-8 min-h-[9rem] sm:min-h-[11rem]">
          <div className="relative z-10 max-w-[60%]">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{g.title}</h1>
            <p className="mt-2 text-base text-muted">Pilih topik dan lanjutkan belajarmu.</p>
          </div>
          <motion.img src={art} alt="" className="absolute -bottom-10 -right-6 h-48 max-w-none sm:-bottom-16 sm:right-2 sm:h-72" animate={calm ? undefined : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      </header>

      <div className="card flex flex-wrap items-center gap-4 !py-4">
        <div className="min-w-0 flex-1 basis-56">
          <div className="flex justify-between gap-3 text-sm">
            <span className="truncate font-semibold">{resume ? `Terakhir: ${subjectById(resume.subject).topics[resume.topic].title}` : "Belum mulai belajar"}</span>
            <span className="shrink-0 text-muted">{done}/{keys.length} topik</span>
          </div>
          <div role="progressbar" aria-label="Progres topik" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-[#F97316] to-[#FFC4A3]" initial={{ width: 0 }} animate={{ width: `${percent}%` }} />
          </div>
        </div>
        {resume && <button type="button" onClick={() => go(`learn/${resume.subject}/${resume.topic}`)} className="chip">Lanjutkan</button>}
      </div>

      {g.subjects.map((id) => (
        <HoverBox key={id} color={color} calm={!!calm}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">{subjectById(id).title}</h2>
            <GlassButton className="kuis-glass kuis-medium" contentClassName="!px-5 !py-2.5 text-center font-bold !tracking-normal" onClick={() => go(`quiz/${id}`)}>Mulai Kuis →</GlassButton>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {subjectById(id).topics.map((t, i) => (
              <motion.article key={t.title} {...rise} transition={{ delay: (i % 3) * 0.06 }} className="card flex flex-col">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-[#3B5BDB] text-sm font-extrabold text-white">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{t.title}</h3>
                <p className="mb-4 mt-1 flex-1 text-sm leading-relaxed text-muted">{t.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {([["Belajar", `path/${id}/${i}`], ["Ringkasan", `learn/${id}/${i}`], ["Lab", `lab/${group}/${id}/${i}`]] as const).map(([label, to]) => (
                    <button key={label} type="button" onClick={() => go(to)} className="chip">{label}</button>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </HoverBox>
      ))}
    </div>
  );
}
