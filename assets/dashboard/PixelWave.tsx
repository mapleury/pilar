"use client";

import { useEffect, useRef } from "react";

const CELL = 7;

/** Flowing pixel field. Small squares swell and shrink as two waves pass through. */
export function PixelWave({ calm, colors = ["#FF9962", "rgba(255,238,228,.9)"] }: { calm: boolean; colors?: [string, string] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let frame = 0;
    const draw = (ms: number) => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
      ctx.clearRect(0, 0, w, h);
      const t = ms / 900;
      for (let x = 0; x < w; x += CELL) {
        for (let y = 0; y < h; y += CELL) {
          const wave = Math.sin(x / 38 + t + Math.sin(y / 29 - t * 0.7) * 1.6) + Math.sin((x + y) / 53 - t * 1.3);
          // denser toward the bottom, fading out at the top
          const size = Math.max(0, (wave + 2) / 4) * (y / h) * CELL;
          ctx.fillStyle = wave > 0.6 ? colors[1] : colors[0];
          ctx.fillRect(x + (CELL - size) / 2, y + (CELL - size) / 2, size, size);
        }
      }
      if (!calm) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [calm, colors[0], colors[1]]);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
