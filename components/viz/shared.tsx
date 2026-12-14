"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import { useState, type ReactNode } from "react";
import { DoubleSide } from "three";

export const ACCENT = "#385DD6";
export const INK = "#111111";
export const fmt = (n: number, d = 2) => (Math.abs(n) < 1e-9 ? "0" : Number(n.toFixed(d)).toString());

/** Orbit-enabled canvas with lights. Drag to rotate, scroll or pinch to zoom. */
export function Stage({ children, camera = [6, 5, 8] }: { children: ReactNode; camera?: [number, number, number] }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: camera, fov: 45 }}>
      <color attach="background" args={["#F1F4FD"]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} />
      <directionalLight position={[-6, 3, -4]} intensity={0.35} />
      <OrbitControls makeDefault enableDamping minDistance={3} maxDistance={26} />
      {children}
    </Canvas>
  );
}

export function Label({ position, children }: { position: [number, number, number]; children: ReactNode }) {
  return (
    <Html position={position} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
      <span className="whitespace-nowrap rounded-full border border-line bg-white/90 px-2 py-0.5 text-[11px] font-medium text-ink">{children}</span>
    </Html>
  );
}

/** Grid and axes drawn in the XY plane, with tick labels. */
export function Axes2D({ size = 6 }: { size?: number }) {
  const ticks: number[] = [];
  for (let i = -size; i <= size; i += 2) if (i !== 0) ticks.push(i);
  return (
    <group>
      <gridHelper args={[size * 2, size * 2, "#C7C7CC", "#E3E3E8"]} rotation={[Math.PI / 2, 0, 0]} />
      <Line points={[[-size, 0, 0], [size, 0, 0]]} color={INK} lineWidth={1.5} />
      <Line points={[[0, -size, 0], [0, size, 0]]} color={INK} lineWidth={1.5} />
      {ticks.map((t) => (
        <group key={t}>
          <Html position={[t, -0.3, 0]} center style={{ pointerEvents: "none" }}><span className="text-[10px] text-muted">{t}</span></Html>
          <Html position={[-0.3, t, 0]} center style={{ pointerEvents: "none" }}><span className="text-[10px] text-muted">{t}</span></Html>
        </group>
      ))}
    </group>
  );
}

/** A sphere that can be dragged across the z = 0 plane. Orbit controls pause while dragging. */
export function DragHandle({ position, onMove, color = ACCENT }: { position: [number, number, number]; onMove: (x: number, y: number) => void; color?: string }) {
  const controls = useThree((s) => s.controls) as unknown as { enabled: boolean } | null;
  const [drag, setDrag] = useState(false);
  const [hover, setHover] = useState(false);
  const end = () => { setDrag(false); if (controls) controls.enabled = true; };
  return (
    <group>
      <mesh
        position={position}
        scale={hover || drag ? 1.25 : 1}
        onPointerDown={(e) => { e.stopPropagation(); setDrag(true); if (controls) controls.enabled = false; }}
        onPointerOver={() => { setHover(true); document.body.style.cursor = "grab"; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = "auto"; }}
      >
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      {drag && (
        <mesh onPointerMove={(e) => onMove(e.point.x, e.point.y)} onPointerUp={end} onPointerLeave={end}>
          <planeGeometry args={[60, 60]} />
          <meshBasicMaterial transparent opacity={0} side={DoubleSide} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

/** A box rising from y = 0. */
export function Bar({ x, z = 0, width = 0.7, depth = 0.7, height, color }: { x: number; z?: number; width?: number; depth?: number; height: number; color: string }) {
  const h = Math.max(height, 0.001);
  return (
    <mesh position={[x, h / 2, z]}>
      <boxGeometry args={[width, h, depth]} />
      <meshStandardMaterial color={color} roughness={0.55} />
    </mesh>
  );
}

/* ---------- DOM helpers shared by every visualization ---------- */

export function Slider({ label, value, min, max, step = 1, onChange, unit = "" }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string }) {
  return (
    <label className="block">
      <div className="flex justify-between text-xs">
        <span className="text-muted">{label}</span>
        <span className="font-medium tabular-nums">{fmt(value)}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-accent" aria-label={label} />
    </label>
  );
}

export function Pills<T extends string>({ options, value, onChange }: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button key={o.id} onClick={() => onChange(o.id)} className={`rounded-full border px-3 py-1 text-xs transition ${value === o.id ? "border-accent bg-accent text-white" : "border-line bg-white text-ink hover:border-accent"}`}>{o.label}</button>
      ))}
    </div>
  );
}

export function SmallButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className="rounded-full border border-line bg-white px-3 py-1 text-xs transition hover:border-accent hover:text-accent">{children}</button>;
}

export function Readout({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-muted">{k}</dt>
          <dd className="text-right font-medium tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Canvas area on top, controls and readout cards underneath. */
export function VizShell({ scene, controls, readout }: { scene: ReactNode; controls: ReactNode; readout: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-[360px] overflow-hidden rounded-3xl border border-line bg-soft sm:h-[440px]">
        {scene}
        <span className="pointer-events-none absolute bottom-3 left-4 text-[11px] text-muted">Seret untuk memutar · gulir untuk zoom</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="glass space-y-3 rounded-2xl p-4">{controls}</div>
        <div className="glass rounded-2xl p-4">{readout}</div>
      </div>
    </div>
  );
}

export const circlePoints = (r: number, a0 = 0, a1 = Math.PI * 2, n = 64, y = 0): [number, number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [r * Math.cos(a), r * Math.sin(a), y] as [number, number, number];
  });