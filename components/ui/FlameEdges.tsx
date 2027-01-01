"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** Flame-like particles rising along the left and right edges of its parent. */
export function FlameEdges() {
  const ref = useRef<HTMLCanvasElement>(null);
  const calm = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const sparks = Array.from({ length: 44 }, (_, i) => ({ right: i % 2, life: Math.random(), drift: Math.random(), speed: 0.5 + Math.random() }));
    let frame = 0;
    let before = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(now - before, 50) / 1000;
      before = now;
      const { clientWidth: w, clientHeight: h } = canvas;
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
      ctx.clearRect(0, 0, w, h);
      for (const s of sparks) {
        s.life += dt * s.speed;
        if (s.life > 1) Object.assign(s, { life: 0, drift: Math.random() });
        const inward = s.drift * 16 * (1 - s.life * 0.5) + Math.sin(s.life * 9 + s.drift * 6) * 2;
        const x = s.right ? w - 2 - inward : 2 + inward;
        const size = (1 - s.life) * 4 + 1;
        ctx.globalAlpha = (1 - s.life) * 0.75;
        ctx.fillStyle = s.drift > 0.75 ? "#3B5BDB" : s.drift > 0.4 ? "#FF9962" : "#F97316";
        ctx.fillRect(x - size / 2, h - s.life * h - size / 2, size, size);
      }
      if (!calm) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [calm]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
