"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { coulomb, midpoint, twoResistors } from "@/lib/physicsMore";
import { circuitPresets, electricStaticPresets } from "@/lib/experiments";
import { ExperimentPanel } from "./lab";
import { GREEN, ORANGE, RED, clamp, mix } from "./physicsKit";
import { ACCENT, INK, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const sci = (n: number) => (n === 0 ? "0" : n.toExponential(2).replace("e", " × 10^").replace("+", ""));
const chargeColor = (q: number) => (q > 0 ? RED : q < 0 ? ACCENT : "#9AA3BD");
const arrowLen = (n: number) => 0.4 + clamp(Math.log10(1 + Math.abs(n)) * 1.1, 0, 2.2);

/* ---------- Listrik statis: dua muatan titik ---------- */
function Static() {
  const [q1, setQ1] = useState(4);
  const [q2, setQ2] = useState(9);
  const [rc, setRc] = useState(30);
  const r = rc / 100;
  const F = coulomb(q1 * 1e-6, q2 * 1e-6, r);
  const mid = midpoint(q1 * 1e-6, q2 * 1e-6, r);
  const half = rc * 0.06;
  const dir = F > 0 ? -1 : 1;                // force on q1: away (left) if repulsive, towards (right) if attractive
  const radius = (q: number) => 0.3 + Math.sqrt(Math.abs(q)) * 0.09;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 12]}>
          <Line points={[[-half, 0, 0], [half, 0, 0]]} color="#C3C9DC" lineWidth={1.5} dashed dashSize={0.12} gapSize={0.1} />
          <mesh position={[-half, 0, 0]}><sphereGeometry args={[radius(q1), 24, 24]} /><meshStandardMaterial color={chargeColor(q1)} /></mesh>
          <mesh position={[half, 0, 0]}><sphereGeometry args={[radius(q2), 24, 24]} /><meshStandardMaterial color={chargeColor(q2)} /></mesh>
          {F !== 0 && <Line points={[[-half, 1.3, 0], [-half + dir * arrowLen(F), 1.3, 0]]} color={ORANGE} lineWidth={5} />}
          {F !== 0 && <Line points={[[half, 1.3, 0], [half - dir * arrowLen(F), 1.3, 0]]} color={ORANGE} lineWidth={5} />}
          <Label position={[-half, -1.4, 0]}>q₁ = {q1} μC</Label>
          <Label position={[half, -1.4, 0]}>q₂ = {q2} μC</Label>
          <mesh position={[0, 0, 0]}><sphereGeometry args={[0.1, 12, 12]} /><meshStandardMaterial color={INK} /></mesh>
          {mid.E !== 0 && <Line points={[[0, -0.6, 0], [Math.sign(mid.E) * arrowLen(Math.abs(mid.E) * 1e-5), -0.6, 0]]} color={GREEN} lineWidth={4} />}
          <Label position={[0, 0.5, 0]}>titik P (tengah)</Label>
          <Label position={[0, 2.6, 0]}>{F === 0 ? "tidak ada gaya" : F > 0 ? "tolak-menolak" : "tarik-menarik"}</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Muatan q₁" value={q1} min={-10} max={10} step={1} onChange={setQ1} unit=" μC" />
          <Slider label="Muatan q₂" value={q2} min={-10} max={10} step={1} onChange={setQ2} unit=" μC" />
          <Slider label="Jarak r" value={rc} min={10} max={60} step={5} onChange={setRc} unit=" cm" />
          <p className="text-xs text-muted">Merah = positif, biru = negatif. Panah oranye = gaya Coulomb, panah hijau = arah medan listrik di titik P. Panjang panah hanya perkiraan relatif.</p>
          <ExperimentPanel presets={electricStaticPresets} onApply={(p) => { setQ1(p.q1); setQ2(p.q2); setRc(p.rc); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Gaya Coulomb |F|", `${fmt(Math.abs(F), 3)} N`],
          ["Jenis gaya", F === 0 ? "-" : F > 0 ? "tolak-menolak" : "tarik-menarik"],
          ["Medan di P (ke kanan +)", `${sci(mid.E)} N/C`],
          ["Potensial di P", `${sci(mid.V)} V`],
        ]} />
      }
    />
  );
}

/* ---------- Rangkaian arus searah ---------- */
function Circuit() {
  const [mode, setMode] = useState<"seri" | "paralel">("seri");
  const [V, setV] = useState(12);
  const [R1, setR1] = useState(4);
  const [R2, setR2] = useState(12);
  const c = twoResistors(V, R1, R2, mode);
  const glow = (P: number) => mix("#5A4A44", "#FFB347", P / 12);
  const box = (x: number, y: number, P: number, name: string, R: number, I: number) => (
    <group key={name}>
      <mesh position={[x, y, 0]}><boxGeometry args={[1.8, 0.8, 0.6]} /><meshStandardMaterial color={glow(P)} emissive={glow(P)} emissiveIntensity={0.5} /></mesh>
      <Label position={[x, y + 0.9, 0]}>{name} = {R} Ω · {fmt(I, 2)} A</Label>
    </group>
  );
  const wires = mode === "seri"
    ? [[[-5, 1.2, 0], [-5, 2, 0], [-2.2, 2, 0]], [[-0.4, 2, 0], [1.8, 2, 0]], [[3.6, 2, 0], [5.5, 2, 0], [5.5, -2, 0], [-5, -2, 0], [-5, -1.2, 0]]]
    : [[[-5, 1.2, 0], [-5, 2.2, 0], [-2.4, 2.2, 0]], [[-0.6, 2.2, 0], [3.2, 2.2, 0], [3.2, -2.2, 0], [-0.6, -2.2, 0]], [[-2.4, -2.2, 0], [-5, -2.2, 0], [-5, -1.2, 0]], [[-3, 2.2, 0], [-3, -2.2, 0]]];
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <mesh position={[-5, 0, 0]}><boxGeometry args={[0.7, 2.4, 0.5]} /><meshStandardMaterial color={ACCENT} /></mesh>
          <Label position={[-6.2, 0, 0]}>{V} V</Label>
          {(wires as [number, number, number][][]).map((w, i) => <Line key={i} points={w} color={INK} lineWidth={2.5} />)}
          {mode === "seri" ? <>{box(-1.3, 2, c.P1, "R₁", R1, c.I1)}{box(2.7, 2, c.P2, "R₂", R2, c.I2)}</> : <>{box(-1.5, 2.2, c.P1, "R₁", R1, c.I1)}{box(-1.5, -2.2, c.P2, "R₂", R2, c.I2)}</>}
        </Stage>
      }
      controls={
        <>
          <Pills<"seri" | "paralel"> options={[{ id: "seri", label: "Seri" }, { id: "paralel", label: "Paralel" }]} value={mode} onChange={setMode} />
          <Slider label="Tegangan baterai" value={V} min={1.5} max={24} step={1.5} onChange={setV} unit=" V" />
          <Slider label="Hambatan R₁" value={R1} min={1} max={20} step={1} onChange={setR1} unit=" Ω" />
          <Slider label="Hambatan R₂" value={R2} min={1} max={20} step={1} onChange={setR2} unit=" Ω" />
          <p className="text-xs text-muted">Resistor yang lebih terang memiliki daya lebih besar.</p>
          <ExperimentPanel presets={circuitPresets} onApply={(p) => { setMode(p.mode); setV(p.V); setR1(p.R1); setR2(p.R2); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Hambatan total", `${fmt(c.Req, 2)} Ω`],
          ["Arus total", `${fmt(c.I, 2)} A`],
          ["R₁: arus, tegangan, daya", `${fmt(c.I1, 2)} A, ${fmt(c.V1, 2)} V, ${fmt(c.P1, 1)} W`],
          ["R₂: arus, tegangan, daya", `${fmt(c.I2, 2)} A, ${fmt(c.V2, 2)} V, ${fmt(c.P2, 1)} W`],
          ["Daya total P = V·I", `${fmt(c.P, 1)} W`],
        ]} />
      }
    />
  );
}

export default function ElectricViz({ topic }: { topic: number }) {
  return topic === 16 ? <Circuit /> : <Static />;
}