"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { vernierReading } from "@/lib/physicsMore";
import { ORANGE, type P3, SKY } from "./physicsKit";
import { ACCENT, INK, Label, Readout, Slider, SmallButton, Stage, VizShell, fmt } from "./shared";

const K = 0.4;                       // scene units per mm
const X = (mm: number) => -8 + mm * K;

/** Jangka sorong berketelitian 0.1 mm: 10 skala nonius = 9 mm skala utama. */
export default function MeasureViz() {
  const [open, setOpen] = useState(23.6);
  const tenth = Math.round(open * 10);
  const main = Math.floor(tenth / 10), notch = tenth % 10;
  const value = vernierReading(main, notch);
  const o = tenth / 10;

  const small: P3[] = [], tall: P3[] = [];
  for (let mm = 0; mm <= 40; mm++) (mm % 5 === 0 ? tall : small).push([X(mm), 0, 0.01], [X(mm), mm % 5 === 0 ? -0.7 : -0.45, 0.01]);
  const vern: P3[] = [];
  for (let j = 0; j <= 10; j++) if (j !== notch) vern.push([X(o + 0.9 * j), -0.5, 0.02], [X(o + 0.9 * j), -0.05, 0.02]);

  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 12]}>
          <mesh position={[0, 0.5, -0.05]}><boxGeometry args={[16.4, 1, 0.1]} /><meshStandardMaterial color="#E7EAF5" /></mesh>
          <Line points={small} segments color={INK} lineWidth={1} />
          <Line points={tall} segments color={INK} lineWidth={2} />
          {[0, 10, 20, 30, 40].map((mm) => <Label key={mm} position={[X(mm), 0.55, 0.1]}>{mm}</Label>)}
          <mesh position={[(X(0) + X(o)) / 2, 1.5, 0]}><boxGeometry args={[o * K, 0.8, 0.6]} /><meshStandardMaterial color={SKY} /></mesh>
          <Label position={[(X(0) + X(o)) / 2, 2.2, 0]}>benda: {fmt(value, 1)} mm</Label>
          <mesh position={[X(o) + 1.8, -1.05, -0.05]}><boxGeometry args={[4.1, 1.1, 0.1]} /><meshStandardMaterial color="#C9D3F7" /></mesh>
          <Line points={vern} segments color={INK} lineWidth={1.5} />
          <Line points={[[X(o + 0.9 * notch), -0.5, 0.03], [X(o + 0.9 * notch), -0.05, 0.03]]} color={ORANGE} lineWidth={4} />
          <Line points={[[X(o), -0.5, 0.03], [X(o), -1.5, 0.03]]} color={ACCENT} lineWidth={3} />
          <Label position={[X(o), -1.95, 0]}>nol nonius</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Bukaan rahang" value={open} min={0} max={36} step={0.1} onChange={setOpen} unit=" mm" />
          <div className="flex flex-wrap items-center gap-1.5">
            <SmallButton onClick={() => setOpen(23.6)}>Contoh 23.6 mm</SmallButton>
            <SmallButton onClick={() => setOpen(Math.round((Math.random() * 35 + 1) * 10) / 10)}>Acak</SmallButton>
          </div>
          <p className="text-xs text-muted">Garis oranye adalah garis nonius yang berimpit dengan skala utama. Garis biru adalah nol nonius, tempat membaca skala utama.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Skala utama (SU)", `${main} mm`],
          ["Garis nonius berimpit", `ke-${notch}`],
          ["Skala nonius (SN)", `${fmt(notch * 0.1, 1)} mm`],
          ["Hasil = SU + SN", `${fmt(value, 1)} mm`],
          ["Dalam cm", `${fmt(value / 10, 2)} cm`],
          ["Ketidakpastian", "± 0.05 mm"],
        ]} />
      }
    />
  );
}