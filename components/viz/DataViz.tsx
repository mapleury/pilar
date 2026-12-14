"use client";

import { useState } from "react";
import { combination, factorial, frequencyTable, permutation } from "@/lib/mathExtra";
import { ACCENT, Bar, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const SUN = "#FB732A";
const SCORES = [55, 62, 67, 70, 72, 74, 75, 78, 80, 81, 83, 85, 86, 88, 90, 92, 95, 60, 68, 77];

export function FrequencyTopic() {
  const [width, setWidth] = useState("10");
  const w = Number(width);
  const table = frequencyTable(SCORES, 50, w, 50 / w);
  const peak = Math.max(...table.map((c) => c.f));
  const step = Math.min(1.6, 9 / table.length);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 4, 10]}>
          <gridHelper args={[12, 12, "#C7C7CC", "#E3E3E8"]} />
          {table.map((c, i) => {
            const x = (i - (table.length - 1) / 2) * step;
            return (
              <group key={c.label}>
                <Bar x={x} width={step * 0.92} depth={1} height={c.f * 0.45} color={c.f === peak ? SUN : ACCENT} />
                <Label position={[x, c.f * 0.45 + 0.35, 0]}>{c.f}</Label>
                <Label position={[x, -0.35, 0.9]}>{c.label.split("–")[0]}</Label>
              </group>
            );
          })}
        </Stage>
      }
      controls={<>
        <p className="text-xs text-muted">Lebar kelas</p>
        <Pills options={[{ id: "10", label: "10 (5 kelas)" }, { id: "5", label: "5 (10 kelas)" }]} value={width} onChange={setWidth} />
        <p className="text-xs text-muted">Batang oranye adalah kelas modus. Angka di bawah batang adalah batas bawah kelas.</p>
      </>}
      readout={<Readout rows={[...table.map((c) => [c.label, `${c.f}`] as [string, string]), ["Total (n)", `${table.reduce((n, c) => n + c.f, 0)}`], ["Kelas modus", table.find((c) => c.f === peak)!.label]]} />}
    />
  );
}

export function CombinationTopic() {
  const [n, setN] = useState(5);
  const [r, setR] = useState(2);
  const rr = Math.min(r, n);
  const row = Array.from({ length: n + 1 }, (_, k) => combination(n, k));
  const top = Math.max(...row);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 4, 10]}>
          <gridHelper args={[12, 12, "#C7C7CC", "#E3E3E8"]} />
          {row.map((v, k) => {
            const x = (k - n / 2) * Math.min(1.1, 9 / (n + 1));
            return (
              <group key={k}>
                <Bar x={x} width={0.7} depth={0.8} height={(v / top) * 3.5} color={k === rr ? SUN : ACCENT} />
                <Label position={[x, (v / top) * 3.5 + 0.35, 0]}>{v}</Label>
                <Label position={[x, -0.35, 0.9]}>{k}</Label>
              </group>
            );
          })}
          {Array.from({ length: n }, (_, i) => (
            <mesh key={i} position={[(i - (n - 1) / 2) * 0.9, 0.25, 3]}>
              <sphereGeometry args={[0.28, 20, 20]} />
              <meshStandardMaterial color={i < rr ? SUN : "#C7C7CC"} />
            </mesh>
          ))}
        </Stage>
      }
      controls={<><Slider label="Banyak unsur (n)" value={n} min={1} max={8} onChange={setN} /><Slider label="Dipilih (r)" value={rr} min={0} max={n} onChange={setR} /><p className="text-xs text-muted">Bola oranye adalah unsur yang dipilih. Batang menunjukkan C(n, k) untuk setiap k.</p></>}
      readout={<Readout rows={[["n!", fmt(factorial(n), 0)], ["P(n, r)", fmt(permutation(n, rr), 0)], ["C(n, r)", fmt(combination(n, rr), 0)], ["C(n, n − r)", fmt(combination(n, n - rr), 0)], ["Jumlah semua C(n, k)", fmt(2 ** n, 0)]]} />}
    />
  );
}