"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { subjectById, type SubjectId } from "@/lib/data";
import type { Stats } from "@/components/Dashboard";

export const card = "rounded-3xl border border-slate-200/70 bg-white p-5";

export const THEME = {
  math: { icon: "∑", back: "#24409A", front: "linear-gradient(#5B7CF0,#3B5BDB)", ink: "#fff" },
  physics: { icon: "⚛", back: "#D95D0B", front: "linear-gradient(#FF9A57,#F97316)", ink: "#111827" },
  chemistry: { icon: "⚗", back: "#A9B8EC", front: "linear-gradient(#F4F6FF,#D7DEFA)", ink: "#24409A" },
} as const;

export function percent(ids: SubjectId[], s: Stats) {
  const visited = [...s.visited];
  let done = 0;
  let total = 0;
  for (const id of ids) {
    total += subjectById(id).topics.length + 1;
    done += visited.filter((k) => k.startsWith(`${id}-`)).length + (s.best[id] ? 1 : 0);
  }
  return total ? Math.round((done / total) * 100) : 0;
}

/** Tilts an element toward the pointer. Spread `bind`, apply `style`. */
export function useTilt(max = 14) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 200, damping: 18 });
  const rotateY = useSpring(y, { stiffness: 200, damping: 18 });
  const reset = () => { x.set(0); y.set(0); };
  return {
    style: { rotateX, rotateY, transformPerspective: 600 },
    bind: {
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(-((e.clientY - r.top) / r.height - 0.5) * max);
        y.set(((e.clientX - r.left) / r.width - 0.5) * max);
      },
      onPointerLeave: reset,
    },
  };
}

/** On/off state for the 3D dashboard look, remembered on this device. */
export function use3DView() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(localStorage.getItem("pilar:3d-view") === "1");
    read();
    window.addEventListener("pilar:3d-view-change", read);
    return () => window.removeEventListener("pilar:3d-view-change", read);
  }, []);
  const toggle = () => {
    setOn((v) => {
      const next = !v;
      localStorage.setItem("pilar:3d-view", next ? "1" : "0");
      window.dispatchEvent(new Event("pilar:3d-view-change"));
      return next;
    });
  };
  return [on, toggle] as const;
}
