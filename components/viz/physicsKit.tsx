"use client";

import { useEffect, useRef, useState } from "react";

export const ORANGE = "#FB732A";
export const GREEN = "#2E9E6B";
export const RED = "#E5484D";
export const SKY = "#7B96F0";
export const YELLOW = "#F5B700";
export type P3 = [number, number, number];

/** Moves t forward in real time while playing. Stops at `max`; pressing Play at the end restarts from 0. */
export function usePlayer(t: number, max: number, setT: (v: number) => void) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef({ t, max });
  ref.current = { t, max };
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const next = ref.current.t + 0.04;
      if (next >= ref.current.max) { setT(ref.current.max); setPlaying(false); } else setT(next);
    }, 40);
    return () => clearInterval(id);
  }, [playing, setT]);
  const toggle = () => { if (!playing && t >= max - 1e-6) setT(0); setPlaying((p) => !p); };
  return { playing, toggle, stop: () => setPlaying(false) };
}

/** A clock that always runs (seconds), for scenes with continuous motion such as gas particles or flowing water. */
export function useClock(speed = 1) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 0.04 * speed), 40);
    return () => clearInterval(id);
  }, [speed]);
  return t;
}

/** Triangle wave 0..1..0 with period 1, for particles bouncing between walls. */
export const tri = (u: number) => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
/** Blend two #rrggbb colours, f in 0..1. */
export function mix(a: string, b: string, f: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((x, i) => Math.round(x + (pb[i] - x) * clamp(f, 0, 1)).toString(16).padStart(2, "0")).join("");
}