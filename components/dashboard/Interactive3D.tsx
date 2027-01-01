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
      // detail === 0 means a keyboard click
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
      className={`flex flex-col items-center min-w-0 rounded-2xl border px-1 py-4 sm:px-2 ${selected ? "border-[#3B5BDB] bg-[#EEF2FF]" : "border-transparent"}`}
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
          >
            {["w-4/5", "w-full", "w-3/5"].map((w) => <span key={w} className={`mx-1.5 mt-1.5 block h-0.5 rounded-full bg-slate-300 ${w === "w-4/5" ? "max-w-[70%]" : w === "w-full" ? "max-w-[80%]" : "max-w-[50%]"}`} />)}
          </motion.span>
        ))}
        <motion.span
          className="absolute inset-x-0 bottom-0 flex h-[4.5rem] origin-bottom items-center justify-between rounded-xl px-1.5 text-sm sm:px-4 sm:text-lg font-bold shadow-md"
          style={{ background: t.front, color: t.ink, transformPerspective: 500 }}
          variants={{ closed: { rotateX: 0 }, open: { rotateX: -24 } }}
          transition={spring}
        >
          <span aria-hidden className={id === "chemistry" ? "text-black" : "text-white"}><t.Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.75} /></span>
          <span className="tabular-nums">{progress}%</span>
        </motion.span>
      </motion.span>
      <span className="mt-2 text-sm font-bold text-slate-900 sm:text-base">{title}</span>
      <span className="text-center text-xs text-slate-500 sm:text-sm">{caption}</span>
    </motion.button>
  );
}

export function Flask3D() {
  const { style, bind } = useTilt(30);
  return (
    <motion.div {...bind} style={style} aria-hidden className="w-32 shrink-0 self-center sm:w-44">
      {/* file lives in public/banner.svg */}
      <img src="/assets/banner.svg" alt="" draggable={false} className="w-full" />
    </motion.div>
  );
}
