"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";
import { THEME, useTilt } from "./shared";

const SIZE = 130;
const FACES = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];

/** Drag or use arrow keys to rotate. Click or press Enter to open. */
export function Cube3D({ calm, onOpen }: { calm: boolean; onOpen: () => void }) {
  const rx = useMotionValue(-22);
  const ry = useMotionValue(38);
  const transform = useTransform([rx, ry], ([x, y]) => `rotateX(${x}deg) rotateY(${y}deg)`);
  const drag = useRef({ active: false, moved: 0, x: 0, y: 0 });

  useAnimationFrame((_, delta) => {
    if (!calm && !drag.current.active) ry.set(ry.get() + delta * 0.012);
  });

  const rotate = (dx: number, dy: number) => {
    ry.set(ry.get() + dx);
    rx.set(Math.max(-80, Math.min(80, rx.get() - dy)));
  };
  const start = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { active: true, moved: 0, x: e.clientX, y: e.clientY };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    rotate(dx * 0.6, dy * 0.6);
    d.moved += Math.abs(dx) + Math.abs(dy);
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const stop = () => { drag.current.active = false; };
  const key = (e: KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] };
    if (!step[e.key]) return;
    e.preventDefault();
    rotate(...step[e.key]);
  };

  return (
    <button
      type="button"
      aria-label="Kubus 3D. Seret untuk memutar, klik untuk membuka Lab 3D."
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
      onKeyDown={key}
      onClick={(e) => (e.detail === 0 || drag.current.moved < 6) && onOpen()}
      className="grid h-56 w-full cursor-grab touch-none place-items-center rounded-2xl active:cursor-grabbing"
      style={{ perspective: 700 }}
    >
      <motion.span className="relative block" style={{ width: SIZE, height: SIZE, transform, transformStyle: "preserve-3d" }}>
        {FACES.map((face) => (
          <span
            key={face}
            className="absolute inset-0 rounded-2xl border border-white/70"
            style={{
              transform: `${face} translateZ(${SIZE / 2}px)`,
              background: "linear-gradient(140deg, rgba(160,185,255,.85), rgba(59,91,219,.75))",
              boxShadow: "inset 0 0 24px rgba(255,255,255,.55)",
            }}
          />
        ))}
      </motion.span>
    </button>
  );
}

interface FolderProps {
  id: keyof typeof THEME;
  title: string;
  caption: string;
  progress: number;
  selected: boolean;
  onClick: () => void;
}

/** Folder that tilts with the pointer and opens on hover, focus or selection. */
export function Folder({ id, title, caption, progress, selected, onClick }: FolderProps) {
  const { style, bind } = useTilt(22);
  const t = THEME[id];
  const spring = { type: "spring", stiffness: 260, damping: 18 } as const;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      initial="closed"
      animate={selected ? "open" : "closed"}
      whileHover="open"
      whileFocus="open"
      whileTap={{ scale: 0.97 }}
      className={`flex min-h-52 flex-col items-center rounded-2xl border px-2 py-4 ${selected ? "border-[#3B5BDB] bg-[#EEF2FF]" : "border-slate-200/90 bg-white"}`}
    >
      <motion.span {...bind} style={style} className="relative block h-28 w-full max-w-[9.5rem]">
        <span className="absolute inset-x-1 bottom-2 top-4 rounded-xl" style={{ background: t.back }} />
        {[-5, 6].map((angle, i) => (
          <motion.span
            key={angle}
            className="absolute top-2 h-16 w-[42%] rounded-lg bg-white shadow"
            style={{ left: i ? "48%" : "12%" }}
            variants={{ closed: { y: 0, rotate: 0 }, open: { y: -14, rotate: angle } }}
            transition={spring}
          />
        ))}
        <motion.span
          className="absolute inset-x-0 bottom-0 flex h-[4.5rem] origin-bottom items-center justify-between rounded-xl px-4 text-lg font-bold shadow-md"
          style={{ background: t.front, color: t.ink, transformPerspective: 500 }}
          variants={{ closed: { rotateX: 0 }, open: { rotateX: -24 } }}
          transition={spring}
        >
          <span aria-hidden>{t.icon}</span>
          <span className="tabular-nums">{progress}%</span>
        </motion.span>
      </motion.span>
      <span className="mt-2 font-bold text-slate-900">{title}</span>
      <span className="text-sm text-slate-500">{caption}</span>
    </motion.button>
  );
}

export function Flask3D() {
  const { style, bind } = useTilt(30);
  return (
    <motion.div {...bind} style={style} aria-hidden className="w-40 shrink-0 self-center sm:w-52">
      <svg viewBox="0 0 200 240" className="w-full">
        <defs>
          <linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3B5BDB" />
            <stop offset="1" stopColor="#3B5BDB" stopOpacity=".1" />
          </linearGradient>
        </defs>
        <path d="M65 55h28v60l52 100q5 15-12 15H25q-17 0-12-15l52-100Z" fill="url(#liquid)" />
        <rect x="118" y="58" width="68" height="160" rx="30" fill="url(#liquid)" opacity=".75" />
        <path d="M80 55l8-35" stroke="#24409A" strokeWidth="9" />
        <circle cx="90" cy="16" r="11" fill="#F97316" />
        <path d="M145 90h14M145 140h14" stroke="#F97316" strokeWidth="4" />
      </svg>
    </motion.div>
  );
}
