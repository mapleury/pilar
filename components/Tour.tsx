"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { hasSeen, markSeen, tourSteps, type TourId } from "@/lib/tour";

interface Box { top: number; left: number; width: number; height: number }
const find = (t?: string) => Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${t}"]`)).find((e) => e.getBoundingClientRect().width > 0);

/** Locking tutorial: everything outside the highlighted element is blurred, unclickable and unscrollable. */
export function Tour({ id }: { id: TourId }) {
  const steps = tourSteps[id];
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const step = steps[i];
  useEffect(() => { if (!hasSeen(id)) setOpen(true); }, [id]);
  const close = useCallback(() => { markSeen(id); setOpen(false); setI(0); setBox(null); }, [id]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const measure = () => {
      const r = find(step.target)?.getBoundingClientRect();
      setBox(r ? { top: r.top - 8, left: r.left - 8, width: r.width + 16, height: r.height + 16 } : null);
    };
    find(step.target)?.scrollIntoView({ block: "center" });
    root.style.overflow = "hidden";
    measure();
    const t = window.setTimeout(measure, 500);
    const stop = (e: Event) => e.preventDefault();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (/^(Arrow|Page|Home|End)/.test(e.key)) e.preventDefault();
    };
    const onFocus = (e: FocusEvent) => {
      const n = e.target as Node;
      if (!card.current?.contains(n) && !find(step.target)?.contains(n)) card.current?.querySelector<HTMLElement>("[data-next]")?.focus();
    };
    window.addEventListener("wheel", stop, { passive: false });
    window.addEventListener("touchmove", stop, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    document.addEventListener("focusin", onFocus);
    card.current?.querySelector<HTMLElement>("[data-next]")?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = "";
      window.clearTimeout(t);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open, step, close]);

  if (!open) return <button onClick={() => setOpen(true)} aria-label="Putar ulang tutorial" className="glass fixed bottom-4 right-4 z-40 h-11 w-11 rounded-full font-semibold text-accent">?</button>;

  const last = i === steps.length - 1;
  const top = box ? Math.max(0, box.top) : 0;
  const bottom = box ? Math.max(0, box.top + box.height) : 0;
  const high = box !== null && bottom > window.innerHeight - 230;
  return (
    <>
      {box ? (
        <>
          <div className="tour-blur" style={{ top: 0, left: 0, right: 0, height: top }} />
          <div className="tour-blur" style={{ top: bottom, left: 0, right: 0, bottom: 0 }} />
          <div className="tour-blur" style={{ top, left: 0, width: Math.max(0, box.left), height: bottom - top }} />
          <div className="tour-blur" style={{ top, left: box.left + box.width, right: 0, height: bottom - top }} />
          <div aria-hidden className="tour-ring pointer-events-none fixed z-[61] rounded-3xl" style={box} />
        </>
      ) : <div className="tour-blur inset-0" />}
      <div ref={card} role="dialog" aria-label="Tutorial" className={`fixed left-1/2 z-[62] w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl border border-line bg-white p-5 shadow-xl ${high ? "top-4" : "bottom-4"}`}>
        <p className="text-xs text-muted">{i + 1} dari {steps.length}</p>
        <h2 className="mt-1 font-semibold">{step.title}</h2>
        <p className="mt-1 text-sm text-muted">{step.text}</p>
        <div className="mt-4 flex justify-between">
          <button onClick={close} className="text-sm text-muted hover:text-ink">Lewati</button>
          <button data-next onClick={() => (last ? close() : setI(i + 1))} className="btn-primary rounded-full px-5 py-2 text-sm font-medium">{last ? "Selesai" : "Lanjut"}</button>
        </div>
      </div>
    </>
  );
}
