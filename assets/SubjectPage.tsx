"use client";

import { motion, useReducedMotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { subjectById } from "@/lib/data";
import { groups, type GroupId } from "@/lib/groups";
import GlassButton from "./ui/glass-button";
import PixelBlast from "./ui/PixelBlast";

const BANNER: Record<GroupId, { art: string; color: string }> = {
  math: { art: "/assets/banner-math.svg", color: "#3B5BDB" },
  physics: { art: "/assets/banner-physics.svg", color: "#FF9962" },
  chemistry: { art: "/assets/banner.svg", color: "#3B5BDB" },
};
const rise = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export function SubjectPage({ group, go }: { group: GroupId; go: (r: string) => void }) {
  const g = groups.find((x) => x.id === group)!;
  const calm = useReducedMotionConfig();
  const { art, color } = BANNER[group];

  return (
    <div className="space-y-6">
      <header className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-40">
          <PixelBlast key={group} color={color} pixelSize={4} speed={calm ? 0 : 0.5} enableRipples={!calm} transparent />
        </div>
        <div className="pointer-events-none flex items-center justify-between gap-4 bg-gradient-to-r from-white via-white/80 to-transparent p-6 sm:p-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{g.title}</h1>
            <p className="mt-2 text-base text-muted">Arahkan atau ketuk kartu untuk melihat daftar topik.</p>
          </div>
          <motion.img src={art} alt="" className="h-28 shrink-0 sm:h-44" animate={calm ? undefined : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {g.subjects.map((id, n) => {
          const s = subjectById(id);
          return (
            <motion.div key={id} {...rise} transition={{ delay: n * 0.07 }} tabIndex={0} className={`group relative h-64 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm ${g.subjects.length === 1 ? "sm:col-span-2 xl:col-span-4" : ""}`}>
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="mt-1 text-sm text-muted">{s.topics.length} topik · {s.questions.length} soal</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.blurb}</p>
              {/* same soft, blurred fade as the "Buka Lab!" hover */}
              <div className="invisible absolute inset-0 flex translate-y-4 flex-col justify-end opacity-0 backdrop-blur-md transition-all duration-500 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100" style={{ background: "linear-gradient(to top, #FF9962, rgba(255,153,98,.75) 45%, rgba(59,91,219,.3))" }}>
                <ul className="max-h-full space-y-1.5 overflow-y-auto p-4">
                  {s.topics.map((t, i) => (
                    <li key={t.title}>
                      <button type="button" onClick={() => go(`learn/${id}/${i}`)} className="flex w-full items-center justify-between gap-2 rounded-full bg-white/90 px-4 py-1.5 text-left text-sm font-semibold hover:bg-white">
                        {t.title}<ArrowRight className="h-4 w-4 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>

      {g.subjects.map((id) => (
        <section key={id} className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">{subjectById(id).title}</h2>
            <GlassButton size="sm" className="kuis-glass" onClick={() => go(`quiz/${id}`)}>Kuis</GlassButton>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {subjectById(id).topics.map((t, i) => (
              <motion.article key={t.title} {...rise} transition={{ delay: (i % 3) * 0.06 }} className="card flex flex-col">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-[#3B5BDB] text-sm font-extrabold text-white">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{t.title}</h3>
                <p className="mb-4 mt-1 flex-1 text-sm leading-relaxed text-muted">{t.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {([["Bertahap", `path/${id}/${i}`], ["Materi", `learn/${id}/${i}`], ["Lab 3D", `lab/${group}/${id}/${i}`]] as const).map(([label, to]) => (
                    <button key={label} type="button" onClick={() => go(to)} className="chip">{label}</button>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
