"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { momentumPresets, newtonPresets, seesawPresets } from "@/lib/experiments";
import { ExperimentPanel } from "./lab";
import { collide, kinetic, pulledBlock, seesawTorque } from "@/lib/physicsMore";
import { GREEN, ORANGE, RED, clamp, usePlayer } from "./physicsKit";
import { ACCENT, INK, Label, Pills, Readout, Slider, SmallButton, Stage, VizShell, fmt } from "./shared";

/* ---------- Hukum Newton: balok ditarik di lantai ---------- */
function Newton() {
  const [m, setM] = useState(4);
  const [F, setF] = useState(30);
  const [mu, setMu] = useState(0.5);
  const [t, setT] = useState(1.5);
  const player = usePlayer(t, 4, setT);
  const b = pulledBlock(F, m, mu);
  const d = 0.5 * b.a * t * t;
  const x = -5.5 + Math.min(d * 0.5, 11);
  const s = 0.9 + m * 0.07;
  const arrow = (n: number) => clamp(0.3 + n * 0.04, 0.3, 3.2);
  const stop = () => player.stop();

  return (
    <VizShell
      scene={
        <Stage camera={[0, 2.5, 11]}>
          <mesh position={[0, -0.1, 0]}><boxGeometry args={[16, 0.2, 3]} /><meshStandardMaterial color="#D7DCEB" /></mesh>
          <mesh position={[x, s / 2, 0]}><boxGeometry args={[s, s, s]} /><meshStandardMaterial color={ACCENT} /></mesh>
          <Line points={[[x + s / 2, s / 2, 0.9], [x + s / 2 + arrow(F), s / 2, 0.9]]} color={ORANGE} lineWidth={5} />
          <Line points={[[x - s / 2, 0.15, 0.9], [x - s / 2 - arrow(b.friction), 0.15, 0.9]]} color={RED} lineWidth={5} />
          <Line points={[[x, s, 0.9], [x, s + arrow(b.N * 0.5), 0.9]]} color={GREEN} lineWidth={3} />
          <Line points={[[x, 0, 0.9], [x, -arrow(b.N * 0.5), 0.9]]} color={GREEN} lineWidth={3} />
          <Label position={[x + s / 2 + arrow(F) + 0.6, s / 2, 0.9]}>F</Label>
          <Label position={[x - s / 2 - arrow(b.friction) - 0.6, 0.4, 0.9]}>f</Label>
          <Label position={[x + 0.5, s + arrow(b.N * 0.5), 0.9]}>N</Label>
          <Label position={[x + 0.5, -arrow(b.N * 0.5), 0.9]}>w</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Massa m" value={m} min={1} max={10} step={1} onChange={(n) => { setM(n); stop(); }} unit=" kg" />
          <Slider label="Gaya tarik F" value={F} min={0} max={60} step={1} onChange={(n) => { setF(n); stop(); }} unit=" N" />
          <Slider label="Koefisien gesek μ" value={mu} min={0} max={1} step={0.05} onChange={(n) => { setMu(n); stop(); }} />
          <Slider label="Waktu t" value={t} min={0} max={4} step={0.1} onChange={(n) => { setT(n); stop(); }} unit=" s" />
          <div className="flex flex-wrap gap-1.5"><SmallButton onClick={player.toggle}>{player.playing ? "Jeda" : "Putar"}</SmallButton><SmallButton onClick={() => { stop(); setT(0); }}>Ulang</SmallButton></div>
          <p className="text-xs text-muted">Oranye = gaya tarik, merah = gesekan, hijau = gaya normal (atas) dan berat (bawah).</p>
          <ExperimentPanel presets={newtonPresets} onApply={(p) => { setM(p.m); setF(p.F); setMu(p.mu); player.stop(); setT(p.t); player.toggle(); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Gaya normal N = m·g", `${fmt(b.N, 1)} N`],
          ["Gesekan maksimum", `${fmt(mu * b.N, 1)} N`],
          ["Gaya gesek bekerja", `${fmt(b.friction, 1)} N`],
          ["Resultan ΣF", `${fmt(F - b.friction, 1)} N`],
          ["Percepatan a", `${fmt(b.a, 2)} m/s²`],
          ["Keadaan", b.moving ? "bergerak dipercepat" : "diam (gesekan statis)"],
        ]} />
      }
    />
  );
}

/* ---------- Momentum dan impuls: dua kereta ---------- */
type Kind = "lenting" | "sebagian" | "tidak";
const E: Record<Kind, number> = { lenting: 1, sebagian: 0.5, tidak: 0 };

function Momentum() {
  const [m1, setM1] = useState(2);
  const [v1, setV1] = useState(6);
  const [m2, setM2] = useState(4);
  const [v2, setV2] = useState(0);
  const [kind, setKind] = useState<Kind>("tidak");
  const [after, setAfter] = useState(false);
  const r = collide(m1, v1, m2, v2, E[kind]);
  const a = after ? r.v1 : v1, c = after ? r.v2 : v2;
  const s1 = 0.7 + Math.cbrt(m1) * 0.35, s2 = 0.7 + Math.cbrt(m2) * 0.35;
  const joined = after && kind === "tidak";
  const x1 = after ? -(s1 / 2) - (joined ? 0 : 0.6) : -4.5;
  const x2 = after ? (joined ? 0 : 0.6) + s2 / 2 : 4.5;
  const len = (v: number) => clamp(Math.abs(v) * 0.3, 0, 3.2) * Math.sign(v);

  return (
    <VizShell
      scene={
        <Stage camera={[0, 2, 11]}>
          <mesh position={[0, -0.1, 0]}><boxGeometry args={[16, 0.2, 3]} /><meshStandardMaterial color="#D7DCEB" /></mesh>
          <mesh position={[x1, s1 / 2, 0]}><boxGeometry args={[s1, s1, s1]} /><meshStandardMaterial color={ACCENT} /></mesh>
          <mesh position={[x2, s2 / 2, 0]}><boxGeometry args={[s2, s2, s2]} /><meshStandardMaterial color={ORANGE} /></mesh>
          {Math.abs(a) > 0.05 && <Line points={[[x1, s1 + 0.4, 0], [x1 + len(a), s1 + 0.4, 0]]} color={INK} lineWidth={4} />}
          {Math.abs(c) > 0.05 && <Line points={[[x2, s2 + 0.4, 0], [x2 + len(c), s2 + 0.4, 0]]} color={INK} lineWidth={4} />}
          <Label position={[x1, -0.6, 0]}>A: {m1} kg, {fmt(a, 2)} m/s</Label>
          <Label position={[x2, -0.6, 0]}>B: {m2} kg, {fmt(c, 2)} m/s</Label>
          <Label position={[0, 3.6, 0]}>{after ? "Sesudah tumbukan" : "Sebelum tumbukan"}</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Massa A" value={m1} min={1} max={8} step={1} onChange={setM1} unit=" kg" />
          <Slider label="Kecepatan A" value={v1} min={-8} max={8} step={1} onChange={setV1} unit=" m/s" />
          <Slider label="Massa B" value={m2} min={1} max={8} step={1} onChange={setM2} unit=" kg" />
          <Slider label="Kecepatan B" value={v2} min={-8} max={8} step={1} onChange={setV2} unit=" m/s" />
          <Pills<Kind> options={[{ id: "lenting", label: "Lenting sempurna" }, { id: "sebagian", label: "Lenting sebagian" }, { id: "tidak", label: "Tidak lenting" }]} value={kind} onChange={setKind} />
          <Pills<"sebelum" | "sesudah"> options={[{ id: "sebelum", label: "Sebelum" }, { id: "sesudah", label: "Sesudah" }]} value={after ? "sesudah" : "sebelum"} onChange={(v) => setAfter(v === "sesudah")} />
          <ExperimentPanel presets={momentumPresets} onApply={(p) => { setM1(p.m1); setV1(p.v1); setM2(p.m2); setV2(p.v2); setKind(p.kind); setAfter(false); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Momentum sebelum", `${fmt(m1 * v1 + m2 * v2, 2)} kg·m/s`],
          ["Momentum sesudah", `${fmt(m1 * r.v1 + m2 * r.v2, 2)} kg·m/s`],
          ["EK sebelum", `${fmt(kinetic(m1, v1) + kinetic(m2, v2), 2)} J`],
          ["EK sesudah", `${fmt(kinetic(m1, r.v1) + kinetic(m2, r.v2), 2)} J`],
          ["Kecepatan A, B sesudah", `${fmt(r.v1, 2)}, ${fmt(r.v2, 2)} m/s`],
        ]} />
      }
    />
  );
}

/* ---------- Dinamika rotasi: jungkat-jungkit ---------- */
function Seesaw() {
  const [mL, setML] = useState(30);
  const [dL, setDL] = useState(2);
  const [mR, setMR] = useState(40);
  const [dR, setDR] = useState(1.5);
  const net = seesawTorque(mL, dL, mR, dR);
  const tilt = clamp(net / 2500, -0.3, 0.3);
  const side = (m: number) => 0.6 + Math.cbrt(m) * 0.2;

  return (
    <VizShell
      scene={
        <Stage camera={[0, 1.5, 11]}>
          <mesh position={[0, 0.5, 0]}><coneGeometry args={[0.7, 1.2, 4]} /><meshStandardMaterial color={INK} /></mesh>
          <group position={[0, 1.15, 0]} rotation={[0, 0, -tilt]}>
            <mesh><boxGeometry args={[9, 0.15, 1.2]} /><meshStandardMaterial color="#C9D3F7" /></mesh>
            <mesh position={[-dL * 1.3, 0.075 + side(mL) / 2, 0]}><boxGeometry args={[side(mL), side(mL), side(mL)]} /><meshStandardMaterial color={ACCENT} /></mesh>
            <mesh position={[dR * 1.3, 0.075 + side(mR) / 2, 0]}><boxGeometry args={[side(mR), side(mR), side(mR)]} /><meshStandardMaterial color={ORANGE} /></mesh>
          </group>
          <Label position={[-dL * 1.3, 3.2, 0]}>{mL} kg, {fmt(dL, 1)} m</Label>
          <Label position={[dR * 1.3, 3.2, 0]}>{mR} kg, {fmt(dR, 1)} m</Label>
          <Label position={[0, -0.3, 0]}>{Math.abs(net) < 1e-6 ? "seimbang" : net > 0 ? "miring ke kanan" : "miring ke kiri"}</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Massa kiri" value={mL} min={10} max={60} step={5} onChange={setML} unit=" kg" />
          <Slider label="Jarak kiri dari tumpu" value={dL} min={0.5} max={3} step={0.1} onChange={setDL} unit=" m" />
          <Slider label="Massa kanan" value={mR} min={10} max={60} step={5} onChange={setMR} unit=" kg" />
          <Slider label="Jarak kanan dari tumpu" value={dR} min={0.5} max={3} step={0.1} onChange={setDR} unit=" m" />
          <SmallButton onClick={() => setDR(Math.round(((mL * dL) / mR) * 100) / 100)}>Seimbangkan</SmallButton>
          <ExperimentPanel presets={seesawPresets} onApply={(p) => { setML(p.mL); setDL(p.dL); setMR(p.mR); setDR(p.dR); }} />
        </>
      }
      readout={
        <Readout rows={[
          ["Torsi kiri (m·g·d)", `${fmt(mL * 10 * dL, 1)} N·m`],
          ["Torsi kanan (m·g·d)", `${fmt(mR * 10 * dR, 1)} N·m`],
          ["Resultan torsi", `${fmt(net, 1)} N·m`],
          ["Keadaan", Math.abs(net) < 1e-6 ? "seimbang (Στ = 0)" : net > 0 ? "berputar ke kanan" : "berputar ke kiri"],
        ]} />
      }
    />
  );
}

export default function DynamicsViz({ topic }: { topic: number }) {
  return topic === 5 ? <Momentum /> : topic === 6 ? <Seesaw /> : <Newton />;
}