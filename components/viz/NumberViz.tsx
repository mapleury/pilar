"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { addFractions, multiplyFractions, solveInequality, type Op } from "@/lib/mathExtra";
import { ACCENT, INK, Label, Pills, Readout, Slider, SmallButton, Stage, VizShell, fmt } from "./shared";

const SUN = "#FB732A";

function NumberLine({ from, to, step = 1 }: { from: number; to: number; step?: number }) {
  const ticks: number[] = [];
  for (let v = from; v <= to; v += step) ticks.push(v);
  return (
    <group>
      <Line points={[[from, 0, 0], [to, 0, 0]]} color={INK} lineWidth={2} />
      {ticks.map((v) => (
        <group key={v}>
          <Line points={[[v, -0.15, 0], [v, 0.15, 0]]} color={INK} lineWidth={1.5} />
          <Label position={[v, -0.6, 0]}>{v}</Label>
        </group>
      ))}
    </group>
  );
}

const presets = [
  { label: "−3", value: -3 }, { label: "0", value: 0 }, { label: "5", value: 5 }, { label: "1/2", value: 0.5 },
  { label: "√2", value: Math.SQRT2, irrational: true }, { label: "π", value: Math.PI, irrational: true },
];

/** Which number sets contain this value. */
function sets(value: number, irrational: boolean) {
  if (irrational) return ["Irasional", "Real"];
  const out: string[] = [];
  if (Number.isInteger(value)) { if (value > 0) out.push("Asli"); if (value >= 0) out.push("Cacah"); out.push("Bulat"); }
  out.push("Rasional", "Real");
  return out;
}

export function BilanganTopic() {
  const [value, setValue] = useState(-3);
  const [irrational, setIrrational] = useState(false);
  const membership = sets(value, irrational);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 2.5, 9]}>
          <NumberLine from={-6} to={6} />
          <mesh position={[value, 0.35, 0]}><sphereGeometry args={[0.28, 24, 24]} /><meshStandardMaterial color={irrational ? SUN : ACCENT} emissive={irrational ? SUN : ACCENT} emissiveIntensity={0.25} /></mesh>
          <Label position={[value, 1.1, 0]}>{irrational ? (value > 3.2 ? "π" : "√2") : fmt(value)}</Label>
        </Stage>
      }
      controls={<>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => <SmallButton key={p.label} onClick={() => { setValue(p.value); setIrrational(!!p.irrational); }}>{p.label}</SmallButton>)}
        </div>
        <Slider label="Geser titik" value={irrational ? Math.round(value * 4) / 4 : value} min={-6} max={6} step={0.25} onChange={(v) => { setValue(v); setIrrational(false); }} />
      </>}
      readout={<Readout rows={[["Nilai", irrational ? `≈ ${fmt(value, 4)}` : fmt(value)], ["Termasuk himpunan", membership.join(", ")], ["Bentuk pecahan", irrational ? "tidak ada" : Number.isInteger(value) ? `${value}/1` : "a/b"]]} />}
    />
  );
}

function FractionRow({ z, num, den, color }: { z: number; num: number; den: number; color: string }) {
  const U = 3; // length of one whole
  const total = Math.max(1, Math.ceil(num / den)) * den;
  return (
    <group>
      {Array.from({ length: total }, (_, i) => (
        <mesh key={i} position={[-3 + ((i + 0.5) * U) / den, 0.2, z]}>
          <boxGeometry args={[U / den - 0.05, 0.4, 0.8]} />
          <meshStandardMaterial color={i < num ? color : "#D9DEEE"} />
        </mesh>
      ))}
    </group>
  );
}

export function PecahanTopic() {
  const [b, setB] = useState(2), [a, setA] = useState(1);
  const [d, setD] = useState(3), [c, setC] = useState(1);
  const an = Math.min(a, b), cn = Math.min(c, d);
  const [sn, sd] = addFractions(an, b, cn, d);
  const [pn, pd] = multiplyFractions(an, b, cn, d);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 5, 8]}>
          <FractionRow z={-2} num={an} den={b} color={ACCENT} />
          <FractionRow z={0} num={cn} den={d} color={SUN} />
          <FractionRow z={2} num={sn} den={sd} color={INK} />
          <Label position={[-3.6, 0.2, -2]}>{an}/{b}</Label>
          <Label position={[-3.6, 0.2, 0]}>{cn}/{d}</Label>
          <Label position={[-3.6, 0.2, 2]}>{sn}/{sd}</Label>
        </Stage>
      }
      controls={<>
        <Slider label="Penyebut pecahan 1" value={b} min={1} max={8} onChange={setB} />
        <Slider label="Pembilang pecahan 1" value={an} min={0} max={b} onChange={setA} />
        <Slider label="Penyebut pecahan 2" value={d} min={1} max={8} onChange={setD} />
        <Slider label="Pembilang pecahan 2" value={cn} min={0} max={d} onChange={setC} />
      </>}
      readout={<Readout rows={[["Pecahan 1 (biru)", `${an}/${b}`], ["Pecahan 2 (oranye)", `${cn}/${d}`], ["Jumlah (gelap)", `${sn}/${sd}`], ["Jumlah desimal", fmt(an / b + cn / d, 3)], ["Hasil kali", `${pn}/${pd}`]]} />}
    />
  );
}

const ops: { id: Op; label: Op }[] = [{ id: "<", label: "<" }, { id: "≤", label: "≤" }, { id: ">", label: ">" }, { id: "≥", label: "≥" }];
const coefficients = ["-3", "-2", "-1", "1", "2", "3"].map((v) => ({ id: v, label: v }));

export function InequalityTopic() {
  const [op, setOp] = useState<Op>("<");
  const [a, setA] = useState(2), [b, setB] = useState(3), [c, setC] = useState(11);
  const s = solveInequality(a, b, c, op);
  const R = 8;
  const t = Math.max(-R, Math.min(R, s.boundary));
  const len = s.right ? R - t : t + R;
  const mid = s.right ? t + len / 2 : t - len / 2;
  const text = `x ${s.op} ${fmt(s.boundary)}`;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 3, 11]}>
          <NumberLine from={-R} to={R} step={2} />
          {len > 0 && <mesh position={[mid, 0.12, 0]}><boxGeometry args={[len, 0.24, 0.3]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.8} /></mesh>}
          {s.closed
            ? <mesh position={[t, 0.12, 0]}><sphereGeometry args={[0.3, 24, 24]} /><meshStandardMaterial color={SUN} /></mesh>
            : <mesh position={[t, 0.12, 0]}><torusGeometry args={[0.3, 0.07, 16, 32]} /><meshStandardMaterial color={SUN} /></mesh>}
          <Label position={[t, 1, 0]}>{text}</Label>
        </Stage>
      }
      controls={<>
        <Pills options={ops} value={op} onChange={setOp} />
        <div><p className="mb-1 text-xs text-muted">Koefisien a</p><Pills options={coefficients} value={String(a)} onChange={(v) => setA(Number(v))} /></div>
        <Slider label="Konstanta b" value={b} min={-6} max={6} onChange={setB} />
        <Slider label="Ruas kanan c" value={c} min={-10} max={10} onChange={setC} />
      </>}
      readout={<Readout rows={[["Soal", `${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} ${op} ${c}`], ["Penyelesaian", text], ["Batas", s.closed ? "ikut (lingkaran penuh)" : "tidak ikut (lingkaran kosong)"], ["Tanda dibalik?", a < 0 ? "ya, a negatif" : "tidak"]]} />}
    />
  );
}