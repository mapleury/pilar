"use client";

import { useState } from "react";
import { CPK, hydrocarbon, moleculeById } from "@/lib/molecules";
import { MoleculeModel } from "./MoleculeViz";
import { ACCENT, Bar, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const ORANGE = "#FB732A", GREEN = "#2E9E6B", GREY = "#C3C9DC";
type V = [number, number, number];
const Ball = ({ p, r = 0.22, c = ACCENT }: { p: V; r?: number; c?: string }) => (
  <mesh position={p}><sphereGeometry args={[r, 20, 20]} /><meshStandardMaterial color={c} /></mesh>
);
const sup = (n: number) => String(n).split("").map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]).join("");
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
    const OPTIONS = ["nacl", "h2", "hcl", "o2", "n2", "co2", "bf3", "ch4", "nh3", "h2o", "c2h4", "c2h2"];
    const names = ["NaCl", "H₂", "HCl", "O₂", "N₂", "CO₂", "BF₃", "CH₄", "NH₃", "H₂O", "C₂H₄", "C₂H₂"];
    const id = OPTIONS[a] ?? "nacl";
    const picker = pick(names, a, setA);
    if (id === "nacl") {
      return shell(<>
        <Ball p={[-0.78, 0, 0]} r={0.52} c="#AB5CF2" /><Ball p={[0.78, 0, 0]} r={1} c={CPK.Cl} />
        <Ball p={[1.45, 0.15, 0.95]} r={0.14} c={ORANGE} />
        <Label position={[-0.78, -1.3, 0]}>Na⁺</Label><Label position={[0.78, -1.5, 0]}>Cl⁻</Label>
      </>, picker, [["Senyawa", "NaCl"], ["Ikatan", "Ion (logam + nonlogam)"], ["Elektron", "Pindah dari Na ke Cl"], ["Jari-jari ion", "Na⁺ 0,95 Å, Cl⁻ 1,81 Å"]]);
    }
    const m = moleculeById(id);
    const multi = Math.max(...m.bonds.map((b) => b.order));
    const kind = id === "hcl" ? "Kovalen polar" : "Kovalen" + (multi > 1 ? (multi === 2 ? " rangkap dua" : " rangkap tiga") : " tunggal");
    return shell(<MoleculeModel m={m} scale={m.atoms.length > 2 ? 1.25 : 1.6} />, picker,
      [["Senyawa", `${m.formula} (${m.name})`], ["Ikatan", kind], ["Bentuk (VSEPR)", m.shape], ["Sudut ikat", m.angle ? `${m.angle.deg === 180 ? 180 : fmt(m.angle.deg, 1)}°` : "-"], ["PEB pada atom pusat", String(m.lonePairs)]]);
  }
  if (topic === 2) {
    const water = Math.min(a, b * 2);
    const row = (id: string, n: number, y: number) => Array.from({ length: n }, (_, k) => <MoleculeModel key={`${id}${k}`} m={moleculeById(id)} scale={0.34} position={[(k - 4.5) * 1.2, y, 0]} />);
    return shell(<>
      {row("h2", a, 2.2)}{row("o2", b, 0)}{row("h2o", water, -2.2)}
      <Label position={[-6.9, 2.2, 0]}>H₂</Label><Label position={[-6.9, 0, 0]}>O₂</Label><Label position={[-6.9, -2.2, 0]}>H₂O</Label>
    </>, <>{slide("mol H₂", a, setA, 0, 10)}{slide("mol O₂", b, setB, 0, 10)}</>,
      [["H₂O terbentuk", `${fmt(water)} mol`], ["Pembatas", a === b * 2 ? "habis bersamaan" : a < b * 2 ? "H₂" : "O₂"], ["Sisa", a < b * 2 ? `${fmt(b - a / 2)} mol O₂` : `${fmt(a - b * 2)} mol H₂`]]);
  }
  if (topic === 3) {
    const M = a / b;
    return shell(<>{scatter(a * 12).map((p, i) => <Ball key={i} p={[p[0] * (b / 5), p[1], p[2]]} r={0.1} />)}</>,
      <>{slide("mol terlarut", a, setA, 1, 5)}{slide("volume (L)", b, setB, 1, 5)}</>, [["Molaritas", `${fmt(M)} M`]]);
  }
  if (topic === 4) return shell(bars([["[H⁺]", (14 - a) * 0.25, ORANGE], ["[OH⁻]", a * 0.25, ACCENT]]), slide("pH", a, setA, 0, 14),
    [["[H⁺]", `10⁻${sup(a)} M`], ["[OH⁻]", `10⁻${sup(14 - a)} M`], ["Sifat", a < 7 ? "asam" : a > 7 ? "basa" : "netral"]]);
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

  const m = hydrocarbon(a, (b + 1) as 1 | 2 | 3);
  const n = m.atoms.filter((x) => x.el === "C").length;
  return shell(<MoleculeModel m={m} scale={n > 4 ? 0.8 : 1} />, <>{slide("Jumlah C", a, setA, 1, 6)}{pick(["Alkana", "Alkena", "Alkuna"], b, setB)}</>,
    [["Rumus", m.formula], ["Nama", m.name], ["Bentuk", m.shape], ["Warna", "C abu gelap, H putih"]]);
}
