"use client";

import { useMemo, useState } from "react";
import { ACCENT, Bar, INK, Label, Readout, Slider, SmallButton, Stage, VizShell, fmt } from "./shared";
import { binomialPmf } from "@/lib/math";
import { CombinationTopic, FrequencyTopic } from "./DataViz";

function DatasetTopic() {
  const [data, setData] = useState([3, 5, 4, 8, 5, 9, 2]);
  const n = data.length;
  const sorted = [...data].sort((a, b) => a - b);
  const mean = data.reduce((a, b) => a + b, 0) / n;
  const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const freq = new Map<number, number>();
  data.forEach((v) => freq.set(v, (freq.get(v) ?? 0) + 1));
  const top = Math.max(...freq.values());
  const modes = top === 1 ? "tidak ada" : [...freq.entries()].filter(([, c]) => c === top).map(([v]) => v).sort((a, b) => a - b).join(", ");
  const S = 0.45;
  const change = (i: number, d: number) => setData((p) => p.map((v, j) => (j === i ? Math.min(12, Math.max(0, v + d)) : v)));
  return (
    <VizShell
      scene={
        <Stage camera={[1, 4, 9]}>
          <gridHelper args={[10, 10, "#C7C7CC", "#E3E3E8"]} />
          {data.map((v, i) => {
            const x = i - (n - 1) / 2;
            return (<group key={i}><Bar x={x} height={v * S} color={ACCENT} /><Label position={[x, v * S + 0.35, 0]}>{v}</Label></group>);
          })}
          <mesh position={[0, mean * S, 0]}><boxGeometry args={[n + 0.4, 0.03, 1.4]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.45} /></mesh>
          <mesh position={[0, median * S, 0.8]}><boxGeometry args={[n + 0.4, 0.05, 0.05]} /><meshStandardMaterial color={INK} /></mesh>
        </Stage>
      }
      controls={<>
        <div className="grid grid-cols-7 gap-1">
          {data.map((v, i) => (
            <div key={i} className="flex flex-col items-center gap-1 text-xs">
              <button aria-label={`Tambah nilai ${i + 1}`} onClick={() => change(i, 1)} className="h-7 w-7 rounded-full border border-line bg-white hover:border-accent">+</button>
              <span className="tabular-nums font-medium">{v}</span>
              <button aria-label={`Kurangi nilai ${i + 1}`} onClick={() => change(i, -1)} className="h-7 w-7 rounded-full border border-line bg-white hover:border-accent">−</button>
            </div>
          ))}
        </div>
        <div className="flex gap-2"><SmallButton onClick={() => setData((p) => p.map(() => Math.ceil(Math.random() * 10)))}>Acak</SmallButton><SmallButton onClick={() => setData((p) => p.map((v, i) => (i === 0 ? 12 : v)))}>Tambah pencilan</SmallButton><SmallButton onClick={() => setData([3, 5, 4, 8, 5, 9, 2])}>Atur ulang</SmallButton></div>
      </>}
      readout={<Readout rows={[["Rata-rata (bidang biru)", fmt(mean)], ["Median (garis gelap)", fmt(median)], ["Modus", modes], ["Jangkauan", `${Math.max(...data) - Math.min(...data)}`], ["Banyak data", `${n}`]]} />}
    />
  );
}

function DiceTopic() {
  const [counts, setCounts] = useState<number[]>(Array(11).fill(0));
  const total = counts.reduce((a, b) => a + b, 0);
  const roll = (times: number) => setCounts((prev) => { const next = [...prev]; for (let i = 0; i < times; i++) next[Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6)]++; return next; });
  const theory = useMemo(() => Array.from({ length: 11 }, (_, i) => (6 - Math.abs(i + 2 - 7)) / 36), []);
  const H = 18;
  return (
    <VizShell
      scene={
        <Stage camera={[2, 5, 9]}>
          <gridHelper args={[12, 12, "#C7C7CC", "#E3E3E8"]} />
          {theory.map((p, i) => (<group key={i}>
            <Bar x={i - 5} z={-0.5} width={0.7} depth={0.7} height={p * H} color="#C7C7CC" />
            <Bar x={i - 5} z={0.5} width={0.7} depth={0.7} height={total ? (counts[i] / total) * H : 0} color={ACCENT} />
            <Label position={[i - 5, -0.35, 1.2]}>{i + 2}</Label>
          </group>))}
        </Stage>
      }
      controls={<><div className="flex flex-wrap gap-2"><SmallButton onClick={() => roll(1)}>Lempar ×1</SmallButton><SmallButton onClick={() => roll(10)}>Lempar ×10</SmallButton><SmallButton onClick={() => roll(100)}>Lempar ×100</SmallButton><SmallButton onClick={() => roll(1000)}>Lempar ×1000</SmallButton><SmallButton onClick={() => setCounts(Array(11).fill(0))}>Atur ulang</SmallButton></div><p className="text-xs text-muted">Batang abu-abu = teori (dari 36). Batang biru = lemparanmu. Label menunjukkan jumlah mata dadu.</p></>}
      readout={<Readout rows={[["Total lemparan", `${total}`], ["P(7) percobaan", total ? fmt(counts[5] / total, 3) : "-"], ["P(7) teori", `${fmt(6 / 36, 3)} (1/6)`], ["P(jumlah ≥ 10) percobaan", total ? fmt((counts[8] + counts[9] + counts[10]) / total, 3) : "-"], ["P(jumlah ≥ 10) teori", `${fmt(6 / 36, 3)} (6/36)`]]} />}
    />
  );
}

function BinomialTopic() {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const [k, setK] = useState(5);
  const kk = Math.min(k, n);
  const pmf = useMemo(() => binomialPmf(n, p), [n, p]);
  const cdf = pmf.slice(0, kk + 1).reduce((a, b) => a + b, 0);
  const step = Math.min(0.9, 9 / (n + 1));
  return (
    <VizShell
      scene={
        <Stage camera={[0, 4.5, 9]}>
          <gridHelper args={[12, 12, "#C7C7CC", "#E3E3E8"]} />
          {pmf.map((v, i) => {
            const x = (i - n / 2) * step;
            return (<group key={i}>
              <Bar x={x} width={step * 0.78} depth={0.8} height={v * 7} color={i <= kk ? ACCENT : "#C7C7CC"} />
              {(n <= 12 || i % 5 === 0) && <Label position={[x, -0.3, 0.9]}>{i}</Label>}
            </group>);
          })}
        </Stage>
      }
      controls={<><Slider label="Banyak percobaan n" value={n} min={1} max={20} onChange={setN} /><Slider label="Peluang sukses p" value={p} min={0.05} max={0.95} step={0.05} onChange={setP} /><Slider label="Sorot k (sukses)" value={kk} min={0} max={n} onChange={setK} /></>}
      readout={<Readout rows={[["P(X = k)", fmt(pmf[kk], 4)], ["P(X ≤ k)", fmt(cdf, 4)], ["P(X > k)", fmt(1 - cdf, 4)], ["Rata-rata np", fmt(n * p)], ["Simpangan baku", fmt(Math.sqrt(n * p * (1 - p)))]]} />}
    />
  );
}

export default function StatsViz({ topic }: { topic: number }) {
  return topic === 0 ? <DatasetTopic /> : topic === 1 ? <DiceTopic /> : topic === 2 ? <BinomialTopic /> : topic === 3 ? <FrequencyTopic /> : <CombinationTopic />;
}