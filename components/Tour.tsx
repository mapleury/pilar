"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { hasSeen, markSeen, tourSteps, type TourId } from "@/lib/tour";

interface Box { top: number; left: number; width: number; height: number }
const find = (target?: string) => (target ? document.querySelector<HTMLElement>(`[data-tour="${target}"]`) : null);

/** Short tutorial. A soft blue ring pulses around the target while a card at the bottom explains it. The ? button replays it. */
export function Tour({ id }: { id: TourId }) {
  const steps = tourSteps[id];
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const step = steps[i];

  useEffect(() => { if (!hasSeen(id)) setOpen(true); }, [id]);

  const measure = useCallback(() => {
    const el = find(step.target);
    if (!el) return setBox(null);
    const r = el.getBoundingClientRect();
    setBox({ top: r.top - 8, left: r.left - 8, width: r.width + 16, height: r.height + 16 });
  }, [step]);

  useEffect(() => {
    if (!open) return;
    find(step.target)?.scrollIntoView({ block: "center", behavior: "smooth" });
    measure();
    const t = window.setTimeout(measure, 450); // after the smooth scroll settles
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => { window.clearTimeout(t); window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure, true); };
  }, [open, step, measure]);

  const close = useCallback(() => { markSeen(id); setOpen(false); setI(0); setBox(null); }, [id]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const last = i === steps.length - 1;
  return (
    <>
      {open && box && <div aria-hidden className="tour-ring pointer-events-none fixed z-40 rounded-3xl transition-all duration-300" style={box} />}
      <AnimatePresence>
        {open && (
          <motion.div key={i} role="dialog" aria-label="Tutorial" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
            className="glass fixed bottom-4 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl p-5">
            <div className="flex items-center gap-1.5" aria-hidden>
              {steps.map((_, n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= i ? "bg-accent" : "bg-line"}`} />)}
            </div>
            <h2 className="mt-3 text-base font-semibold">{step.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
            <div className="mt-4 flex items-center justify-between">
              <button onClick={close} className="text-sm text-muted hover:text-ink">Lewati</button>
              <button onClick={() => (last ? close() : setI(i + 1))} className="btn-primary rounded-full px-5 py-2 text-sm font-medium">{last ? "Selesai" : "Lanjut"}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!open && <button onClick={() => setOpen(true)} aria-label="Putar ulang tutorial" className="glass fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full text-base font-semibold text-accent transition hover:scale-105">?</button>}
    </>
  );
}