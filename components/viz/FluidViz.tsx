"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { bernoulliDrop, buoyancy, continuity, floatFraction, hydrostatic } from "@/lib/physicsMore";
import { fluidDynamicPresets, fluidStaticPresets } from "@/lib/experiments";
import { ExperimentPanel } from "./lab";
import { GREEN, ORANGE, RED, clamp, useClock } from "./physicsKit";
import { ACCENT, INK, Label, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const P0 = 101000;

/* ---------- Fluida statis: tangki, kubus, dan titik ukur tekanan ---------- */
function Static() {
  const [rf, setRf] = useState(1000);
  const [ro, setRo] = useState(600);
  const [h, setH] = useState(3);
  const V = 0.02; // m³
  const side = 1.8, water = 5;
  const frac = floatFraction(ro, rf);
  const floats = ro < rf;
  const cy = floats ? water - frac * side + side / 2 : side / 2;
  const weight = ro * V * 10;
  const Fa = buoyancy(rf, V * (floats ? frac : 1));
  const L = (n: number) => clamp(n * 0.012, 0.3, 2.6);
  const state = ro === rf ? "melayang" : floats ? `terapung (${fmt(frac * 100, 0)}% tercelup)` : "tenggelam";

  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 15]}>
          <group position={[0, -3, 0]}>
          <mesh position={[0, water / 2, 0]}><boxGeometry args={[8, water, 3]} /><meshStandardMaterial color="#4F8EF7" transparent opacity={0.28} /></mesh>
          <Line points={[[-4, 6.3, 1.51], [-4, 0, 1.51], [4, 0, 1.51], [4, 6.3, 1.51]]} color={INK} lineWidth={2} />
          <mesh position={[1.5, cy, 0]}><boxGeometry args={[side, side, side]} /><meshStandardMaterial color={ro > 1800 ? "#7a7f8f" : ro > 900 ? "#B07A3F" : "#D9B77A"} /></mesh>
          <Line points={[[1.5, cy, 1], [1.5, cy - L(weight), 1]]} color={RED} lineWidth={5} />
          <Line points={[[1.8, cy, 1], [1.8, cy + L(Fa), 1]]} color={GREEN} lineWidth={5} />
          <Label position={[1.5, cy - L(weight) - 0.4, 1]}>berat</Label>
          <Label position={[1.8, cy + L(Fa) + 0.4, 1]}>gaya apung</Label>
          <mesh position={[-3, water - h, 0]}><sphereGeometry args={[0.22, 20, 20]} /><meshStandardMaterial color={ORANGE} /></mesh>
          <Line points={[[-3, water, 0], [-3, water - h, 0]]} color={ORANGE} lineWidth={2} dashed dashSize={0.12} gapSize={0.08} />
          <Label position={[-3, water - h - 0.55, 0]}>h = {fmt(h, 1)} m</Label>
          </group>
        </Stage>
      }
      controls={
        <>
          <Slider label="Massa jenis fluida" value={rf} min={700} max={1300} step={50} onChange={setRf} unit=" kg/m³" />
          <Slider label="Massa jenis kubus" value={ro} min={200} max={3000} step={50} onChange={setRo} unit=" kg/m³" />
          <Slider label="Kedalaman titik ukur" value={h} min={0} max={5} step={0.1} onChange={setH} unit=" m" />
          <p className="text-xs text-muted">Kubus bervolume 0.02 m³. Panah merah = berat, panah hijau = gaya apung.</p>
          <ExperimentPanel presets={fluidStaticPresets} onApply={(p) => { setRf(p.rf); setRo(p.ro); setH(p.h); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Tekanan hidrostatis", `${fmt(hydrostatic(rf, h), 0)} Pa`],
          ["Tekanan mutlak (P₀ = 101 000 Pa)", `${fmt(P0 + hydrostatic(rf, h), 0)} Pa`],
          ["Berat kubus", `${fmt(weight, 1)} N`],
          ["Gaya apung", `${fmt(Fa, 1)} N`],
          ["Keadaan", state],
        ]} />
      }
    />
  );
}

/* ---------- Fluida dinamis: pipa menyempit ---------- */
function Dynamic() {
  const [r1, setR1] = useState(4);
  const [r2, setR2] = useState(2);
  const [v1, setV1] = useState(2);
  const t = useClock();
  const rr2 = Math.min(r2, r1);
  const A1 = Math.PI * r1 * r1, A2 = Math.PI * rr2 * rr2; // cm²
  const v2 = continuity(A1, v1, A2);
  const dP = bernoulliDrop(1000, v1, v2);
  const R1 = r1 * 0.25, R2 = rr2 * 0.25;
  const dots = (xa: number, xb: number, v: number, R: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const u = (i / 8 + t * Math.min(v, 12) * 0.04) % 1;
      return <mesh key={`${xa}-${i}`} position={[xa + (xb - xa) * u, ((i * 37) % 7 - 3) / 3 * R * 0.7, 0]}><sphereGeometry args={[0.1, 10, 10]} /><meshStandardMaterial color={ORANGE} /></mesh>;
    });
  const col = (x: number, p: number) => <mesh position={[x, 2.2 + p / 2, 0]}><boxGeometry args={[0.25, p, 0.25]} /><meshStandardMaterial color="#4F8EF7" /></mesh>;
  const h1 = 1.6, h2 = clamp(1.6 - (dP / 10000) * 0.12, 0.2, 1.6);

  return (
    <VizShell
      scene={
        <Stage camera={[0, 1.5, 13]}>
          <mesh position={[-4.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[R1, R1, 5, 32, 1, true]} /><meshStandardMaterial color="#9EB3F5" transparent opacity={0.35} side={2} /></mesh>
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[R2, R1, 4, 32, 1, true]} /><meshStandardMaterial color="#9EB3F5" transparent opacity={0.35} side={2} /></mesh>
          <mesh position={[4.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[R2, R2, 5, 32, 1, true]} /><meshStandardMaterial color="#9EB3F5" transparent opacity={0.35} side={2} /></mesh>
          {dots(-7, -2, v1, R1)}
          {dots(2, 7, v2, R2)}
          {col(-4.5, h1)}{col(4.5, h2)}
          <Line points={[[-4.5, 2.2, 0], [-4.5, R1, 0]]} color="#4F8EF7" lineWidth={2} />
          <Line points={[[4.5, 2.2, 0], [4.5, R2, 0]]} color="#4F8EF7" lineWidth={2} />
          <Label position={[-4.5, 4.1, 0]}>P₁ lebih tinggi</Label>
          <Label position={[4.5, 2.2 + h2 + 0.5, 0]}>P₂ lebih rendah</Label>
          <Label position={[-4.5, -R1 - 0.5, 0]}>v₁ = {fmt(v1, 1)} m/s</Label>
          <Label position={[4.5, -R2 - 0.5, 0]}>v₂ = {fmt(v2, 1)} m/s</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Jari-jari pipa lebar" value={r1} min={2} max={5} step={0.5} onChange={setR1} unit=" cm" />
          <Slider label="Jari-jari pipa sempit" value={r2} min={1.5} max={5} step={0.5} onChange={setR2} unit=" cm" />
          <Slider label="Kecepatan di pipa lebar" value={v1} min={0.5} max={3} step={0.5} onChange={setV1} unit=" m/s" />
          <p className="text-xs text-muted">Tinggi kolom biru adalah tekanan relatif. Pipa sempit dibatasi tidak lebih lebar dari pipa lebar. Air dianggap ideal (ρ = 1000 kg/m³).</p>
          <ExperimentPanel presets={fluidDynamicPresets} onApply={(p) => { setR1(p.r1); setR2(p.r2); setV1(p.v1); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Luas A₁, A₂", `${fmt(A1, 1)} cm², ${fmt(A2, 1)} cm²`],
          ["Debit Q = A·v", `${fmt((A1 * 1e-4 * v1) * 1000, 2)} L/s`],
          ["v₂ = A₁v₁ / A₂", `${fmt(v2, 2)} m/s`],
          ["P₁ − P₂ = ½ρ(v₂² − v₁²)", `${fmt(dP, 0)} Pa`],
        ]} />
      }
    />
  );
}

export default function FluidViz({ topic }: { topic: number }) {
  return topic === 8 ? <Dynamic /> : <Static />;
}