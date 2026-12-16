"use client";

import { useState } from "react";
import { ACCENT, Bar, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const ORANGE = "#FB732A", GREEN = "#2E9E6B", GREY = "#C3C9DC";
type V = [number, number, number];
const Ball = ({ p, r = 0.22, c = ACCENT }: { p: V; r?: number; c?: string }) => (
  <mesh position={p}><sphereGeometry args={[r, 20, 20]} /><meshStandardMaterial color={c} /></mesh>
);
const ring = (i: number, n: number, r: number): V => [r * Math.cos((i / n) * Math.PI * 2), r * Math.sin((i / n) * Math.PI * 2), 0];
const scatter = (n: number): V[] => Array.from({ length: n }, (_, i) => [((i * 37) % 60) / 10 - 3, ((i * 53) % 34) / 10 - 1.7, ((i * 29) % 20) / 10 - 1]);
const bars = (items: [string, number, string][]) => items.map(([name, h, color], i) => {
  const x = (i - (items.length - 1) / 2) * 1.8;
  return <group key={name}><Bar x={x} height={h} color={color} /><Label position={[x, -0.4, 0]}>{name}</Label></group>;
});
const shell = (scene: React.ReactNode, controls: React.ReactNode, rows: [string, string][]) => (
  <VizShell scene={<Stage camera={[0, 1, 10]}>{scene}</Stage>} controls={controls} readout={<Readout rows={rows} />} />
);

export default function KimiaViz({ topic }: { topic: number }) {
  const [a, setA] = useState([11, 0, 4, 1, 7, 0, 5, 1, 3][topic] ?? 1);
  const [b, setB] = useState([0, 0, 2, 2, 0, 0, 2, 2, 0][topic] ?? 1);
  const slide = (label: string, v: number, set: (n: number) => void, min: number, max: number, step = 1) => <Slider label={label} value={v} min={min} max={max} step={step} onChange={set} />;
  const pick = (names: string[], v: number, set: (n: number) => void) => <Pills options={names.map((label, i) => ({ id: String(i), label }))} value={String(v)} onChange={(x) => set(Number(x))} />;

  if (topic === 0) {
    const shells = [2, 8, 8, 2].map((cap, i, all) => Math.max(0, Math.min(cap, a - all.slice(0, i).reduce((s, x) => s + x, 0))));
    return shell(<>
      <Ball p={[0, 0, 0]} r={0.5} c={ORANGE} />
      {shells.flatMap((n, s) => Array.from({ length: n }, (_, i) => <Ball key={`${s}-${i}`} p={ring(i, n, 1 + s * 0.7)} r={0.13} />))}
    </>, slide("Nomor atom (Z)", a, setA, 1, 20), [["Konfigurasi", shells.filter(Boolean).join(", ")]]);
  }
  if (topic === 1) {
    const [name, kind, note, x] = ([["NaCl", "Ion", "Elektron pindah dari Na ke Cl", 1], ["H₂", "Kovalen", "Sepasang elektron dipakai bersama", 0], ["HCl", "Kovalen polar", "Pasangan elektron lebih dekat ke Cl", 0.4]] as const)[a];
    return shell(<>
      <Ball p={[-1.4, 0, 0]} r={0.9} c={GREY} /><Ball p={[1.4, 0, 0]} r={1.1} c={GREEN} />
      <Ball p={[x, 0.25, 1.1]} r={0.15} /><Ball p={[x, -0.25, 1.1]} r={0.15} />
    </>, pick(["NaCl", "H₂", "HCl"], a, setA), [["Senyawa", name], ["Ikatan", kind], ["Elektron", note]]);
  }
  if (topic === 2) {
    const water = Math.min(a, b * 2);
    return shell(bars([["H₂", a * 0.4, ACCENT], ["O₂", b * 0.4, ORANGE], ["H₂O", water * 0.4, GREEN]]),
      <>{slide("mol H₂", a, setA, 0, 10)}{slide("mol O₂", b, setB, 0, 10)}</>,
      [["H₂O terbentuk", `${fmt(water)} mol`], ["Pembatas", a === b * 2 ? "habis bersamaan" : a < b * 2 ? "H₂" : "O₂"]]);
  }
  if (topic === 3) {
    const M = a / b;
    return shell(<>{scatter(a * 12).map((p, i) => <Ball key={i} p={[p[0] * (b / 5), p[1], p[2]]} r={0.1} />)}</>,
      <>{slide("mol terlarut", a, setA, 1, 5)}{slide("volume (L)", b, setB, 1, 5)}</>, [["Molaritas", `${fmt(M)} M`]]);
  }
  if (topic === 4) return shell(bars([["[H⁺]", (14 - a) * 0.25, ORANGE], ["[OH⁻]", a * 0.25, ACCENT]]), slide("pH", a, setA, 0, 14),
    [["[H⁺]", `10^−${a} M`], ["[OH⁻]", `10^−${14 - a} M`], ["Sifat", a < 7 ? "asam" : a > 7 ? "basa" : "netral"]]);
  if (topic === 5) {
    const r = [0.04, 0.12, 0.3][a];
    return shell(<>
      {scatter(30).map((p, i) => <Ball key={i} p={a === 2 ? [p[0], -1.7 + (i % 3) * 0.2, p[2]] : p} r={r} c={GREY} />)}
      <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.1, 0.1, 8, 12]} /><meshStandardMaterial color="#F5C542" transparent opacity={a === 1 ? 0.9 : 0.15} /></mesh>
    </>, pick(["Larutan", "Koloid", "Suspensi"], a, setA), [["Berkas cahaya", ["nyaris tak terlihat", "terlihat (Tyndall)", "terhalang, partikel mengendap"][a]]]);
  }
  if (topic === 6) return shell(bars([["Pereaksi", a * 0.35, ACCENT], ["Produk", b * 0.35, ORANGE]]),
    <>{slide("H pereaksi", a, setA, 1, 10)}{slide("H produk", b, setB, 1, 10)}</>,
    [["ΔH (satuan relatif)", fmt(b - a)], ["Jenis", b < a ? "eksoterm" : b > a ? "endoterm" : "ΔH = 0"]]);
  if (topic === 7) return shell(bars([["Laju awal", 0.3, GREY], ["Laju sekarang", 0.3 * a ** b, ACCENT]]),
    <>{slide("[A] (kali semula)", a, setA, 1, 3)}{slide("orde", b, setB, 0, 2)}</>, [["Laju", `${fmt(a ** b)} × semula`]]);

  const n = b === 0 ? a : Math.max(a, 2); // alkena dan alkuna butuh minimal 2 C
  const H = 2 * n + 2 - 2 * b;
  return shell(<>{Array.from({ length: n }, (_, i) => {
    const x = (i - (n - 1) / 2) * 1.1;
    return <group key={i}><Ball p={[x, 0, 0]} r={0.38} c="#333333" />
      {i < n - 1 && Array.from({ length: i === 0 ? b + 1 : 1 }, (_, k) => <Bar key={k} x={x + 0.55} z={k * 0.2} width={0.6} depth={0.08} height={0.08} color={GREY} />)}</group>;
  })}</>, <>{slide("Jumlah C", a, setA, 1, 6)}{pick(["Alkana", "Alkena", "Alkuna"], b, setB)}</>,
    [["Rumus", `C${n > 1 ? n : ""}H${H}`], ["Catatan", "atom H tidak digambar"]]);
}
