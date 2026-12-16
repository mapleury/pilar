"use client";

import { useEffect, useRef, useState } from "react";
import type { ExperimentPreset } from "@/lib/experiments";

/* ---------- Eksperimen terpandu ---------- */

/** Guided presets for one simulation. Applying one only sets the slider state the scene already has. */
export function ExperimentPanel<P>({ presets, onApply }: { presets: ExperimentPreset<P>[]; onApply: (p: P) => void }) {
  const [id, setId] = useState<string | null>(null);
  const active = presets.find((p) => p.id === id);
  return (
    <details className="rounded-xl border border-line bg-white/60 p-3" open>
      <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-accent">Eksperimen terpandu</summary>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button key={p.id} onClick={() => setId(p.id)} className={`rounded-full border px-3 py-1 text-xs transition ${p.id === id ? "border-accent bg-accent text-white" : "border-line bg-white hover:border-accent"}`}>{p.title}</button>
        ))}
      </div>
      {active && (
        <div className="mt-3 space-y-2 text-xs">
          <p className="font-medium">{active.objective}</p>
          <ol className="list-decimal space-y-1 pl-4 text-muted">{active.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <button onClick={() => onApply(active.targetParams)} className="btn-primary rounded-full px-4 py-1.5 text-xs font-medium">Terapkan preset</button>
          <details key={active.id}>
            <summary className="cursor-pointer font-medium text-accent">Cek hasil</summary>
            <p className="mt-1 leading-relaxed">{active.expectedObservation}</p>
          </details>
        </div>
      )}
      {!active && <p className="mt-2 text-xs text-muted">Pilih eksperimen untuk melihat tujuan dan langkahnya.</p>}
    </details>
  );
}

/* ---------- Putar konsep ---------- */

export interface Concept { progress: number; playing: boolean; engaged: boolean; toggle: () => void; replay: () => void; stop: () => void }

/** progress 0..1 over `duration` seconds. While `engaged`, the scene follows progress instead of its sliders. */
export function useConcept(duration: number): Concept {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const ref = useRef(0);
  ref.current = progress;
  useEffect(() => {
    if (!playing) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const next = ref.current + (now - last) / 1000 / duration;
      last = now;
      if (next >= 1) { ref.current = 1; setProgress(1); setPlaying(false); return; }
      ref.current = next; setProgress(next);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration]);
  return {
    progress, playing, engaged,
    toggle: () => { setEngaged(true); if (!playing && ref.current >= 1) { ref.current = 0; setProgress(0); } setPlaying((p) => !p); },
    replay: () => { setEngaged(true); ref.current = 0; setProgress(0); setPlaying(true); },
    stop: () => { setPlaying(false); setEngaged(false); },
  };
}

/** Play / Pause / Replay pill bar with the current step highlighted. `active` overrides the step taken from progress. */
export function ConceptBar({ c, steps, active }: { c: Concept; steps: string[]; active?: number }) {
  const idx = c.engaged ? (active ?? Math.min(steps.length - 1, Math.floor(c.progress * steps.length))) : -1;
  const pill = "rounded-full border border-line bg-white px-3 py-1 text-xs transition hover:border-accent hover:text-accent";
  return (
    <div className="space-y-2 rounded-xl border border-line bg-white/60 p-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-accent">Putar konsep</span>
        <button onClick={c.toggle} className={pill}>{c.playing ? "Jeda" : c.progress >= 1 ? "Putar lagi" : "Putar"}</button>
        <button onClick={c.replay} className={pill}>Ulang</button>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-soft"><div className="h-full rounded-full bg-accent" style={{ width: `${c.engaged ? c.progress * 100 : 0}%` }} /></div>
      <div className="flex flex-wrap gap-1.5">
        {steps.map((s, i) => (
          <span key={s} className={`rounded-full px-2.5 py-1 text-[11px] transition ${i === idx ? "animate-pulse bg-accent font-medium text-white" : "bg-soft text-muted"}`}>{s}</span>
        ))}
      </div>
    </div>
  );
}
