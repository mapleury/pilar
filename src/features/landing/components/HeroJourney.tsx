"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MicroSlats from "../../../../components/ui/MicroSlats";
import { StepStack, type Step } from "../../../../components/ui/step-stack";
import { SMOOTH } from "../motion";

const TRIANGLES = ["M20 0H380L200 270Z", "M420 0H600V280Z", "M400 40L590 325H210Z", "M200 325L390 610H10Z", "M220 345H590L405 620Z"];
const MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop/><stop offset="1" stop-opacity="0"/></linearGradient><linearGradient id="u" x1="0" y1="1" x2="0" y2="0"><stop/><stop offset="1" stop-opacity="0"/></linearGradient></defs>${TRIANGLES.map((d, i) => `<path d="${d}" fill="url(#${i === 2 || i === 3 ? "u" : "d"})"/>`).join("")}</svg>`,
)}")`;

const FACES = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];

function SoftCube({ calm }: { calm: boolean }) {
  return (
    <div style={{ perspective: 900 }}>
      <motion.div className="relative h-56 w-56 [transform-style:preserve-3d]" initial={{ rotateX: -20, rotateY: 30 }} animate={calm ? undefined : { rotateY: 390, rotateX: [-20, 12, -20] }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }}>
        {FACES.map((face) => (
          <span key={face} className="absolute inset-0 rounded-3xl border border-white/70" style={{ transform: `${face} translateZ(112px)`, background: "linear-gradient(140deg,rgba(255,255,255,.92),rgba(147,167,255,.82) 50%,rgba(65,92,216,.85))", boxShadow: "inset 0 0 36px rgba(255,255,255,.6)" }} />
        ))}
      </motion.div>
    </div>
  );
}

const SHAPES = [
  { style: "h-10 w-10 rounded-full bg-gradient-to-br from-white to-[#FF9962]", x: -120, y: -60 },
  { style: "h-14 w-14 rounded-full border-[10px] border-[#FFB489]", x: 130, y: 40 },
  { style: "h-10 w-10 bg-gradient-to-b from-[#FFC4A3] to-[#F97316] [clip-path:polygon(50%_0,100%_100%,0_100%)]", x: 80, y: -110 },
  { style: "h-7 w-7 rotate-45 rounded-md bg-[#FF9962]", x: -90, y: 100 },
];

const LINES = [
  ["Lihat", "Putar bangun, gaya, dan molekul dalam 3D."],
  ["Coba", "Geser variabelnya, amati apa yang berubah."],
  ["Paham", "Latihan dengan penjelasan di setiap jawaban."],
];

const STEPS: Step[] = LINES.map(([title, line], i) => {
  const [folder, ink, glow] = [["#EAF0FF", "#2F4AC2", "#C9D6FF"], ["#FFF1E8", "#C2540A", "#FFD2B5"], ["#F0EEFF", "#5B4BC4", "#D9D3FF"]][i];
  return {
    label: `Langkah ${i + 1}: ${title}. ${line}`,
    content: (
      <div className="relative h-full w-full rounded-[inherit] border border-slate-200 bg-[var(--step-bg,#fff)] [container-type:size]">
        <span aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(70% 45% at 75% 20%, ${glow}99, transparent)` }} />
        <span className="absolute left-[9cqw] top-[10cqw] text-[28cqw] font-light leading-none" style={{ color: ink }}>0{i + 1}</span>
        <div className="absolute inset-x-[5cqw] bottom-[5cqw] top-[48%] rounded-b-[6cqw] p-[7cqw]" style={{ background: folder, clipPath: "polygon(0 6cqw,3cqw 0,56% 0,66% 13cqw,100% 13cqw,100% 100%,0 100%)" }}>
          <h3 className="text-[9cqw] font-semibold leading-none" style={{ color: ink }}>{title}</h3>
          <hr className="my-[6cqw] border-slate-300" />
          <p className="text-[5.4cqw] leading-snug text-slate-600">{line}</p>
        </div>
      </div>
    ),
  };
});

export function HeroJourney() {
  const calm = !!useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const update = () => setSmall(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, SMOOTH);
  const stops = [0, 0.25, 0.45, 0.65, 0.85, 1];
  const left = useTransform(p, stops, small ? ["72%", "15%", "85%", "15%", "85%", "50%"] : ["72%", "16%", "83%", "16%", "83%", "50%"]);
  const top = useTransform(p, stops, small ? ["25%", "18%", "82%", "18%", "82%", "15%"] : ["52%", "35%", "64%", "36%", "64%", "18%"]);
  const scale = useTransform(p, stops, small ? [0.5, 0.3, 0.35, 0.3, 0.35, 0.25] : [0.8, 0.5, 0.55, 0.5, 0.55, 0.4]);
  const spin = useTransform(p, [0, 1], [0, 360]);
  const fade = useTransform(p, [0.68, 0.92], [1, 0]);

  return (
    <div ref={track} className="relative bg-[#F7F8FC]">
      {/* one sticky layer carries the cube across the hero and the three steps */}
      <motion.div aria-hidden style={{ opacity: fade }} className="pointer-events-none sticky top-0 z-[1] -mb-[100svh] h-svh overflow-hidden">
        <motion.div className="absolute h-0 w-0" style={{ left, top }}>
          <motion.div style={{ scale }}>
            <div className="absolute -left-28 -top-28"><SoftCube calm={calm} /></div>
            <motion.div style={{ rotate: calm ? 0 : spin }} className="absolute">
              {SHAPES.map((s) => <motion.span key={s.style} className={`absolute block ${s.style}`} style={{ left: s.x * 1.5, top: s.y * 1.5 }} animate={calm ? undefined : { y: [0, -14, 0] }} transition={{ duration: 3 + Math.abs(s.x) / 60, repeat: Infinity }} />)}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      <section className="relative isolate flex min-h-svh items-end overflow-hidden px-6 pb-12 pt-28 lg:items-center">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[55%] opacity-70 lg:left-[32%] lg:h-full" style={{ maskImage: MASK, WebkitMaskImage: MASK, maskSize: "cover", WebkitMaskSize: "cover" }}>
          <MicroSlats color="#2F66E8" glintColor="#FFFFFF" backgroundColor="#E8F0FF" slatWidth={22} slatHeight={62} gap={8} roundness={0.45} paused={calm} />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-full max-w-7xl sm:pl-10 lg:pl-20">
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#2B3A86] sm:text-5xl xl:text-6xl">Sains yang bisa <br className="hidden sm:block" />kamu putar.</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-slate-500 sm:text-lg">Perkuat Fondasi Matematika, Fisika, dan Kimia SMA/SMK Lewat Visual 3D yang Menyenangkan.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/daftar" className="inline-flex items-center gap-2 rounded-full bg-[#415CD8] px-6 py-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] font-semibold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5">Mulai Belajar <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/masuk" className="rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:bg-[#DBE3FF]">Masuk</Link>
          </div>
        </motion.div>
      </section>

      <div id="tentang" className={`relative z-[2] ${calm ? "" : "-mt-[28svh]"}`}>
        <StepStack steps={STEPS} length={calm ? 1.2 : 3.4} curl={60} bounce={0.05} radius={24} aspect={1.3} tint="#DBE3FF" tintInk="#1E2C73" marquee="Lihat. Coba. Paham." marqueeClassName="text-[clamp(3rem,8vw,7rem)] font-bold leading-none tracking-tight text-[#2B3A86]/10">
          {/* once every card has landed, all three steps are readable together */}
          <dl className="absolute inset-x-4 bottom-4 mx-auto grid max-w-4xl gap-2 sm:grid-cols-3" style={{ opacity: "calc((var(--p) - 0.78) * 9)" }}>
            {LINES.map(([title, line]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white px-4 py-2 sm:py-3">
                <dt className="text-sm font-semibold text-[#2B3A86]">{title}</dt>
                <dd className="text-xs text-slate-600">{line}</dd>
              </div>
            ))}
          </dl>
</StepStack>
      </div>
    </div>
  );
}
