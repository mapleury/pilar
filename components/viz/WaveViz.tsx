"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { criticalAngle, decibel, imageDistance, intensity, lensPower, snell } from "@/lib/physicsMore";
import { GREEN, ORANGE, P3, RED, YELLOW, clamp, useClock } from "./physicsKit";
import { ConceptBar, useConcept } from "./lab";
import { ACCENT, INK, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const rad = (d: number) => (d * Math.PI) / 180;
const sci = (n: number) => n.toExponential(2).replace("e", " × 10^").replace("+", "");

/* ---------- Bunyi: gelombang longitudinal dan intensitas ---------- */
function Sound() {
  const [lam, setLam] = useState(1);
  const [f, setF] = useState(340);
  const [P, setP] = useState(0.1);
  const [r, setR] = useState(10);
  const clk = useClock();
  const c = useConcept(9);
  const t = c.engaged ? c.progress * 9 : clk;
  const step = Math.min(2, Math.floor(c.progress * 3));
  const on = (i: number) => c.engaged && step === i;
  const pls = 1 + 0.35 * Math.sin(clk * 8);
  const lv = lam * 4, fv = f / 400;          // drawn wavelength (units) and slowed-down frequency (Hz)
  const k = (2 * Math.PI) / lv, w = 2 * Math.PI * fv;
  const I = intensity(P, r), TI = decibel(I);
  const N = 70;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          {Array.from({ length: N }, (_, i) => {
            const x0 = -8 + (16 * i) / (N - 1);
            const u = 0.22 * Math.sin(k * x0 - w * t);
            const hi = on(1) && i === 35;
            return <mesh key={i} scale={hi ? 2.4 * pls : 1} position={[x0 + u, (((i * 7919) % 101) / 101 - 0.5) * 2.6, 0]}><sphereGeometry args={[0.09, 8, 8]} /><meshStandardMaterial color={hi ? ORANGE : ACCENT} /></mesh>;
          })}
          <Line points={[[-8, -1.2, 0], [-8 + lv, -1.2, 0]]} color={ORANGE} lineWidth={on(0) ? 3 + 4 * pls : 3} />
          <Label position={[-8 + lv / 2, -1.7, 0]}>{on(0) ? "▶ " : ""}λ = {fmt(lam, 2)} m</Label>
          {on(1) && <Label position={[-8 + (16 * 35) / 69, 1.9, 0]}>f = {fmt(f, 0)} Hz: bergetar bolak-balik</Label>}
          {on(2) && <><Line points={[[-8 + ((w / k) * t) % 16, -2.2, 0], [-8 + ((w / k) * t) % 16, 2.2, 0]]} color={GREEN} lineWidth={5} /><Label position={[-8 + ((w / k) * t) % 16, 2.7, 0]}>v = λ·f = {fmt(lam * f, 0)} m/s</Label></>}
          <Label position={[0, 3.3, 0]}>Rapatan dan regangan merambat ke kanan (diperlambat)</Label>
        </Stage>
      }
      controls={
        <>
          <ConceptBar c={c} steps={["λ: jarak antar rapatan", "f: getaran satu partikel", "v = λ·f: pola merambat"]} />
          <Slider label="Panjang gelombang λ" value={lam} min={0.2} max={2} step={0.1} onChange={setLam} unit=" m" />
          <Slider label="Frekuensi f" value={f} min={100} max={1000} step={10} onChange={setF} unit=" Hz" />
          <Slider label="Daya sumber P" value={P} min={0.01} max={1} step={0.01} onChange={setP} unit=" W" />
          <Slider label="Jarak pendengar r" value={r} min={1} max={50} step={1} onChange={setR} unit=" m" />
        </>
      }
      readout={
        <Readout rows={[
          ["Cepat rambat v = λ·f", `${fmt(lam * f, 1)} m/s`],
          ["Periode T = 1/f", `${fmt(1000 / f, 2)} ms`],
          ["Intensitas I = P/(4πr²)", `${sci(I)} W/m²`],
          ["Taraf intensitas TI", `${fmt(TI, 1)} dB`],
          ["Jika r dua kali", `${fmt(decibel(intensity(P, r * 2)), 1)} dB`],
        ]} />
      }
    />
  );
}

/* ---------- Cahaya: pembiasan dan lensa ---------- */
function Refraction() {
  const [th, setTh] = useState(40);
  const [n1, setN1] = useState(1.5);
  const [n2, setN2] = useState(1);
  const t2 = snell(n1, n2, th);
  const crit = criticalAngle(n1, n2);
  const L = 5;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 12]}>
          <mesh position={[0, 2.5, -0.1]}><boxGeometry args={[12, 5, 0.1]} /><meshStandardMaterial color="#DDE5FB" transparent opacity={0.35 + (n1 - 1) * 0.5} /></mesh>
          <mesh position={[0, -2.5, -0.1]}><boxGeometry args={[12, 5, 0.1]} /><meshStandardMaterial color="#DDE5FB" transparent opacity={0.35 + (n2 - 1) * 0.5} /></mesh>
          <Line points={[[-6, 0, 0], [6, 0, 0]]} color={INK} lineWidth={2} />
          <Line points={[[0, 5, 0], [0, -5, 0]]} color="#9AA3BD" lineWidth={1.2} dashed dashSize={0.15} gapSize={0.1} />
          <Line points={[[-L * Math.sin(rad(th)), L * Math.cos(rad(th)), 0.05], [0, 0, 0.05]]} color={YELLOW} lineWidth={4} />
          <Line points={[[0, 0, 0.05], [L * Math.sin(rad(th)), L * Math.cos(rad(th)), 0.05]]} color="#9AA3BD" lineWidth={2} dashed dashSize={0.15} gapSize={0.1} />
          {t2 !== null && <Line points={[[0, 0, 0.05], [L * Math.sin(rad(t2)), -L * Math.cos(rad(t2)), 0.05]]} color={ORANGE} lineWidth={4} />}
          {t2 === null && <Line points={[[0, 0, 0.05], [L * Math.sin(rad(th)), L * Math.cos(rad(th)), 0.05]]} color={RED} lineWidth={5} />}
          <Label position={[-5, 4.3, 0]}>n₁ = {fmt(n1, 2)}</Label>
          <Label position={[-5, -4.3, 0]}>n₂ = {fmt(n2, 2)}</Label>
          <Label position={[0.9, 4.2, 0]}>garis normal</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Sudut datang θ₁" value={th} min={0} max={85} step={1} onChange={setTh} unit="°" />
          <Slider label="Indeks bias atas n₁" value={n1} min={1} max={2} step={0.05} onChange={setN1} />
          <Slider label="Indeks bias bawah n₂" value={n2} min={1} max={2} step={0.05} onChange={setN2} />
          <p className="text-xs text-muted">Kuning = sinar datang, oranye = sinar bias, abu-abu putus-putus = sinar pantul. Merah tebal = pemantulan sempurna.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Sudut bias θ₂", t2 === null ? "tidak ada (pemantulan sempurna)" : `${fmt(t2, 1)}°`],
          ["Sudut kritis", crit === null ? "tidak ada (n₁ ≤ n₂)" : `${fmt(crit, 1)}°`],
          ["Cepat rambat di atas", `${fmt(3e8 / n1 / 1e8, 3)} × 10⁸ m/s`],
          ["Cepat rambat di bawah", `${fmt(3e8 / n2 / 1e8, 3)} × 10⁸ m/s`],
        ]} />
      }
    />
  );
}

function Lens() {
  const [kind, setKind] = useState<"cembung" | "cekung">("cembung");
  const [s, setS] = useState(30);
  const [fm, setFm] = useState(10);
  const f = kind === "cembung" ? fm : -fm;
  const k = 0.2, ho = 1;
  const parallel = Math.abs(s - f) < 1e-9;
  const si = parallel ? Infinity : imageDistance(f, s);
  const M = parallel ? 0 : -si / s;
  const O: P3 = [-s * k, ho, 0];
  const rayY = (x: number) => ho * (1 - x / (f * k));
  const ray2Y = (x: number) => -(ho / (s * k)) * x;
  const xi = clamp(si * k, -8, 8), yi = clamp(ho * M, -3, 3);
  const nature = !isFinite(si) ? "sinar sejajar (tak ada bayangan)" : `${si > 0 ? "nyata" : "maya"}, ${M < 0 ? "terbalik" : "tegak"}, ${Math.abs(M) > 1.001 ? "diperbesar" : Math.abs(M) < 0.999 ? "diperkecil" : "sama besar"}`;
  const X1 = 8;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <Line points={[[-9, 0, 0], [9, 0, 0]]} color="#9AA3BD" lineWidth={1.2} />
          <Line points={[[0, -3.2, 0], [0, 3.2, 0]]} color={ACCENT} lineWidth={4} />
          {[f * k, -f * k].map((x) => Math.abs(x) < 9 && <mesh key={x} position={[x, 0, 0]}><sphereGeometry args={[0.1, 10, 10]} /><meshStandardMaterial color={INK} /></mesh>)}
          <Label position={[f * k, -0.5, 0]}>F</Label>
          <Label position={[-f * k, -0.5, 0]}>F′</Label>
          <Line points={[[O[0], 0, 0], O]} color={INK} lineWidth={4} />
          <Line points={[O, [0, ho, 0], [X1, rayY(X1), 0]]} color={ORANGE} lineWidth={2.5} />
          <Line points={[O, [X1, ray2Y(X1), 0]]} color={GREEN} lineWidth={2.5} />
          {isFinite(si) && <Line points={[[xi, 0, 0], [xi, yi, 0]]} color={si > 0 ? RED : "#9AA3BD"} lineWidth={4} dashed={si < 0} dashSize={0.12} gapSize={0.08} />}
          {isFinite(si) && si < 0 && <Line points={[[0, ho, 0], [xi, yi, 0]]} color={ORANGE} lineWidth={1.5} dashed dashSize={0.1} gapSize={0.08} />}
          <Label position={[O[0], ho + 0.5, 0]}>benda</Label>
          {isFinite(si) && <Label position={[xi, yi + (yi >= 0 ? 0.5 : -0.5), 0]}>bayangan</Label>}
        </Stage>
      }
      controls={
        <>
          <Pills<"cembung" | "cekung"> options={[{ id: "cembung", label: "Lensa cembung" }, { id: "cekung", label: "Lensa cekung" }]} value={kind} onChange={setKind} />
          <Slider label="Jarak benda s" value={s} min={3} max={40} step={1} onChange={setS} unit=" cm" />
          <Slider label="Panjang fokus |f|" value={fm} min={4} max={15} step={1} onChange={setFm} unit=" cm" />
          <p className="text-xs text-muted">Oranye = sinar sejajar sumbu, hijau = sinar lewat pusat lensa. Bayangan maya digambar putus-putus. Cermin cekung dan cembung mengikuti rumus yang sama.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Fokus f", `${fmt(f, 0)} cm`],
          ["Jarak bayangan s′", isFinite(si) ? `${fmt(si, 1)} cm` : "tak terhingga"],
          ["Perbesaran M", isFinite(si) ? `${fmt(Math.abs(M), 2)} ×` : "-"],
          ["Sifat bayangan", nature],
          ["Daya lensa", `${fmt(lensPower(f), 2)} dioptri`],
        ]} />
      }
    />
  );
}

function Light() {
  const [mode, setMode] = useState<"bias" | "lensa">("bias");
  return (
    <div className="space-y-3">
      <Pills<"bias" | "lensa"> options={[{ id: "bias", label: "Pembiasan" }, { id: "lensa", label: "Lensa" }]} value={mode} onChange={setMode} />
      {mode === "bias" ? <Refraction /> : <Lens />}
    </div>
  );
}

export default function WaveViz({ topic }: { topic: number }) {
  return topic === 10 ? <Light /> : <Sound />;
}