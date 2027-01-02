"use client";

import { useRouter } from "next/navigation";
import GlassButton from "../../../../components/ui/glass-button";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { PixelWave } from "../../../../components/dashboard/PixelWave";
import { CANVAS, SMOOTH } from "../motion";
import { TESTIMONIALS } from "../../../data/testimonials";

const LAVENDER = "#E4E0FF";
const INK = "#111827";
const BOOKS = [
  { title: "Matematika", bg: "#415CD8", ink: "#fff", band: "#C9D6FF", w: "82%", x: "8%", r: -1 },
  { title: "Fisika", bg: "#FF9962", ink: INK, band: "#FFF1E8", w: "88%", x: "2%", r: 0.8 },
  { title: "Kimia", bg: LAVENDER, ink: INK, band: "#8B7CE0", w: "92%", x: "0%", r: -0.6 },
  { title: "Lab 3D", bg: "#FFFFFF", ink: INK, band: "#FF9962", w: "84%", x: "9%", r: 0.5 },
  { title: "Kuis & TKA", bg: "#5B74E6", ink: "#fff", band: "#E4E0FF", w: "94%", x: "1%", r: 1 },
  { title: "Rumus & Video", bg: "#FFFFFF", ink: INK, band: "#415CD8", w: "100%", x: "0%", r: 0 },
];
const spine = (bg: string) => ({ background: bg, boxShadow: "inset 0 5px 0 rgba(255,255,255,.35), inset 0 -8px 0 rgba(0,0,0,.14)" });

function Book({ b, i, progress, calm }: { b: (typeof BOOKS)[number]; i: number; progress: MotionValue<number>; calm: boolean }) {
  const start = 0.14 + (BOOKS.length - 1 - i) * 0.07; // bottom book lands first
  const y = useTransform(progress, [start, start + 0.18], [-520, 0]);
  const rotate = useTransform(progress, [start, start + 0.18], [i % 2 ? 9 : -9, b.r]);
  const opacity = useTransform(progress, [start, start + 0.1], [0, 1]);
  return (
    <motion.li className="flex h-11 items-stretch overflow-hidden rounded-xl shadow-lg shadow-blue-950/10 sm:h-14" style={{ ...spine(b.bg), ...(calm ? { rotate: b.r } : { y, rotate, opacity }), color: b.ink, width: b.w, marginLeft: b.x }}>
      <span className="grid w-12 place-items-center font-bold" style={{ background: i % 2 ? "transparent" : b.band, color: i % 2 ? b.band : INK }}>{i + 1}</span>
      <span className="flex flex-1 items-center justify-center font-semibold sm:text-lg">{b.title}</span>
      <span aria-hidden className="mr-4 w-6 sm:w-10" style={{ background: b.band }} />
    </motion.li>
  );
}

/* A wall of white slats that grows with scroll until the screen is plain white. */
const SLATS = Array.from({ length: 14 * 7 }, (_, i) => ({ col: i % 14, row: Math.floor(i / 14) }));

export function BookShelf() {
  const calm = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const progress = useSpring(raw, SMOOTH);
  const tint = useTransform(arrive, [0.1, 0.9], [0, 1]);
  const frame = useTransform(arrive, [0.2, 1], ["inset(6% 5% 0% 5% round 32px)", "inset(0% 0% 0% 0% round 0px)"]);
  const quote = useTransform(progress, [0.04, 0.2], [0, 1]);
  const lift = useTransform(progress, [0.04, 0.2], [24, 0]);
  const wipe = useTransform(progress, [0.7, 0.96], [0, 1]);

  return (
    <section ref={ref} id="keunggulan" className={`relative text-white ${calm ? "py-24" : "h-[320svh]"}`} style={{ background: CANVAS }}>
      <div className={`flex items-center overflow-hidden px-6 ${calm ? "relative py-16" : "sticky top-0 h-svh"}`}>
        <motion.div aria-hidden className="absolute inset-0" style={{ ...(calm ? {} : { opacity: tint, clipPath: frame }), background: "radial-gradient(120% 90% at 50% 30%, #7B93F5, #415CD8 70%)" }}>
          <div className="absolute inset-0 opacity-60"><PixelWave calm={calm} colors={["#A9B8FF", "#E4E0FF"]} /></div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(255,153,98,.35),transparent)]" />
        </motion.div>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.3fr]">
          <motion.blockquote style={calm ? {} : { opacity: quote, y: lift }}>
            <span className="text-base font-medium text-blue-100">Visi Pilar</span>
            <p className="mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">“Setiap pelajar Indonesia berhak melihat sains, bukan sekadar menghafalnya.”</p>
          </motion.blockquote>
          <ol className="flex flex-col gap-1.5 text-slate-900">
            {BOOKS.map((b, i) => <Book key={b.title} b={b} i={i} progress={progress} calm={calm} />)}
          </ol>
        </div>
        {!calm && <motion.div aria-hidden style={{ "--p": wipe } as MotionStyle} className="pointer-events-none absolute inset-0 grid grid-cols-[repeat(14,1fr)] grid-rows-[repeat(7,1fr)]">
          {SLATS.map(({ col, row }) => (
            <span key={`${col}-${row}`} className="rounded-xl" style={{ background: CANVAS, transform: `scale(clamp(0, calc((var(--p) - ${((6 - row) * 0.07 + ((col * 5) % 14) * 0.012).toFixed(3)}) * 3), 1.25))` }} />
          ))}
        </motion.div>}
      </div>
    </section>
  );
}

const PAPERS = [
  { pos: "left-[2%] top-2 -rotate-12", bg: "#9DB2FF", d: "M20 22h40v36H20zM30 34h2M48 34h2M30 48h20M40 22V10M36 10h8" },
  { pos: "right-[4%] top-6 rotate-6", bg: "#FFD2B5", d: "M32 14h16M36 14v20L20 64h40L44 34V14M26 52h28" },
  { pos: "left-[44%] -bottom-4 rotate-3", bg: "#FFF6EC", d: "M10 40q30-26 60 0q-30 26-60 0M25 18q40 10 30 44M55 18q-40 10-30 44M40 40h1" },
  { pos: "right-[38%] -top-3 -rotate-6", bg: "#C9D6FF", d: "M12 60h56M18 68V14M18 56q22-60 44 0" },
];

function Note({ t, i, progress }: { t: (typeof TESTIMONIALS)[number]; i: number; progress: MotionValue<number> }) {
  const calm = !!useReducedMotion();
  const range = [i * 0.14, i * 0.14 + 0.45];
  const y = useTransform(progress, range, [60, i % 2 ? 28 : 0]);
  const opacity = useTransform(progress, range, [0, 1]);
  const rotate = useTransform(progress, range, [0, i % 2 ? 4 : -4]);
  return (
    <motion.figure style={calm ? {} : { y, opacity, rotate }}>
      <div className="relative h-full rounded-3xl border border-white/70 bg-white/90 p-2 shadow-xl backdrop-blur-xl transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:rotate-2 hover:scale-105 hover:shadow-2xl sm:p-3">
      <span aria-hidden className="absolute -top-4 left-1/2 h-7 w-7 -translate-x-1/2 rounded-full bg-[#1E2C73] shadow-lg ring-4 ring-white" />
      <div className="rounded-2xl bg-[#EAF0FF] p-3 pt-5 sm:p-4 sm:pt-6">
        <span className="text-xl italic text-[#3B5BDB]">0{i + 1}</span>
        <blockquote className="mt-2 text-xs font-medium text-slate-800 sm:text-sm">{t.text}</blockquote>
        <figcaption className="mt-4 text-xs text-slate-600"><b className="block text-sm text-slate-900">{t.name}</b>{t.role}</figcaption>
      </div>
      </div>
    </motion.figure>
  );
}

export function Board() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start 0.95", "start 0.25"] });
  const progress = useSpring(raw, SMOOTH);
  const calm = !!useReducedMotion();
  return (
    <section id="fitur" className={`relative z-10 px-4 pb-56 pt-16 sm:px-6 sm:pb-72 ${calm ? "" : "-mt-[45svh]"}`}>
      <motion.div className="mx-auto max-w-6xl" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-center text-3xl font-semibold tracking-tight text-[#2B3A86] sm:text-4xl">Testimoni Pengguna</h2>
        <div ref={ref} data-board className="relative mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-[#5B74E6] p-4 shadow-xl shadow-blue-900/10 sm:p-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px), linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px), radial-gradient(90% 80% at 50% 0%, rgba(228,224,255,.55), transparent)", backgroundSize: "40px 40px, 40px 40px, 100% 100%" }}>
          {PAPERS.map((p) => (
            <svg key={p.d} aria-hidden viewBox="0 0 80 80" className={`absolute hidden h-24 w-20 p-2 shadow-md md:block ${p.pos}`} style={{ background: "#fff" }} fill="none" stroke="#3B5BDB" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={p.d} /></svg>
          ))}
          {["-left-10 bottom-14 -rotate-45", "-right-14 top-1/2 rotate-[70deg]"].map((pos) => (
            <span key={pos} aria-hidden className={`absolute hidden h-9 w-56 rounded bg-[#DBE3FF] shadow md:block ${pos}`} style={{ backgroundImage: "repeating-linear-gradient(90deg,#2B3A86 0 1px,transparent 1px 10px)", backgroundSize: "100% 35%", backgroundRepeat: "no-repeat" }} />
          ))}
          <div className="relative grid grid-cols-2 gap-4 py-6 sm:gap-8 md:py-16 lg:grid-cols-4">
            {TESTIMONIALS.map((t, i) => <Note key={t.name} t={t} i={i} progress={progress} />)}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function CallToAction() {
  const router = useRouter();
  const calm = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.6"] });
  const p = useSpring(scrollYProgress, SMOOTH);
  // heading, line and button settle one after another as you scroll
  const titleY = useTransform(p, [0.1, 0.7], [70, 0]);
  const titleScale = useTransform(p, [0.1, 0.7], [0.88, 1]);
  const titleOpacity = useTransform(p, [0.1, 0.6], [0, 1]);
  const lineY = useTransform(p, [0.3, 0.85], [60, 0]);
  const lineOpacity = useTransform(p, [0.3, 0.75], [0, 1]);
  const buttonY = useTransform(p, [0.5, 1], [50, 0]);
  const buttonOpacity = useTransform(p, [0.5, 0.9], [0, 1]);

  return (
    <section ref={ref} className="flex min-h-[26rem] flex-col items-center justify-center bg-white px-6 py-16 text-center">
      <motion.h2 style={calm ? {} : { y: titleY, scale: titleScale, opacity: titleOpacity }} className="text-4xl font-semibold tracking-[-0.035em] text-[#2B3A86] sm:text-5xl">Sains, jadi nyata</motion.h2>
      <motion.p style={calm ? {} : { y: lineY, opacity: lineOpacity }} className="mt-4 text-base text-slate-500 sm:text-lg">Mulai perjalanan belajarmu bersama Pilar.</motion.p>
      <motion.div style={calm ? {} : { y: buttonY, opacity: buttonOpacity }} className="mt-10">
        <div className="relative">
          {!calm && <motion.span aria-hidden className="absolute inset-0 rounded-full bg-[#FF9962]" animate={{ scale: [1, 1.35], opacity: [0.45, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }} />}
          <motion.div className="relative" animate={calm ? undefined : { scale: [1, 1.04, 1] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
            <GlassButton className="kuis-glass" contentClassName="font-bold" onClick={() => router.push("/daftar")}>Mulai Belajar →</GlassButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
