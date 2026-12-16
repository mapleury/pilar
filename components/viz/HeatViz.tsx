"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { R_GAS, type Process, WATER, gasPressure, heatWater, surfaceTemperature, thermoProcess } from "@/lib/physicsMore";
import { GREEN, ORANGE, P3, RED, SKY, YELLOW, clamp, mix, tri, useClock } from "./physicsKit";
import { ConceptBar, useConcept } from "./lab";
import { ACCENT, INK, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

/* ---------- Kalor: kurva pemanasan es menjadi uap ---------- */
function Heating() {
  const [m, setM] = useState(1);
  const [kJ, setKJ] = useState(500);
  const { cIce, cWater, Lf, Lv } = WATER;
  const q1 = m * cIce * 10, q2 = q1 + m * Lf, q3 = q2 + m * cWater * 100, q4 = q3 + m * Lv, qEnd = m * 3.2e6;
  const c = useConcept(10);
  const clk = useClock();
  const Q = c.engaged ? c.progress * qEnd : clamp(kJ * 1000, 0, qEnd);
  const X = (q: number) => -7 + (q / qEnd) * 14;
  const Y = (T: number) => -2.5 + ((T + 20) / 200) * 6;
  const pts: P3[] = [[X(0), Y(-10), 0], [X(q1), Y(0), 0], [X(q2), Y(0), 0], [X(q3), Y(100), 0], [X(q4), Y(100), 0], [X(qEnd), Y(100 + (qEnd - q4) / (m * 2000)), 0]];
  const now = heatWater(m, -10, Q);
  const idx = { es: 0, melebur: 1, air: 2, mendidih: 3, uap: 4 }[now.phase];
  const plateau = c.engaged && (idx === 1 || idx === 3);
  const pls = 1 + 0.4 * Math.sin(clk * 8);
  const amp = [0.03, 0.1, 0.14, 0.22, 0.5][idx], spread = [1, 1.1, 1.25, 1.5, 2][idx];
  const label: Record<string, string> = { es: "es", melebur: "melebur (es + air)", air: "air", mendidih: "mendidih (air + uap)", uap: "uap" };
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0.5, 12]}>
          <Line points={[[-7.3, Y(-20), 0], [7.3, Y(-20), 0]]} color={INK} lineWidth={1.5} />
          <Line points={[[-7, Y(-20), 0], [-7, Y(180), 0]]} color={INK} lineWidth={1.5} />
          <Line points={[[-7, Y(0), 0], [7, Y(0), 0]]} color="#C3C9DC" lineWidth={1} dashed dashSize={0.1} gapSize={0.1} />
          <Line points={[[-7, Y(100), 0], [7, Y(100), 0]]} color="#C3C9DC" lineWidth={1} dashed dashSize={0.1} gapSize={0.1} />
          <Label position={[-7.6, Y(0), 0]}>0 °C</Label>
          <Label position={[-7.6, Y(100), 0]}>100 °C</Label>
          <Label position={[0, Y(-20) - 0.5, 0]}>kalor yang diberikan Q</Label>
          <Line points={pts} color={ACCENT} lineWidth={3.5} />
          <Line points={[[X(Q), Y(-20), 0], [X(Q), Y(now.T), 0]]} color={ORANGE} lineWidth={1.5} dashed dashSize={0.1} gapSize={0.08} />
          <mesh position={[X(Q), Y(now.T), 0.05]} scale={plateau ? pls : 1}><sphereGeometry args={[0.2, 20, 20]} /><meshStandardMaterial color={ORANGE} /></mesh>
          <Label position={[X(Q), Y(now.T) + 0.6, 0]}>{fmt(now.T, 1)} °C{plateau ? ": kalor dipakai mengubah wujud" : ""}</Label>
          {Array.from({ length: 12 }, (_, i) => (
            <mesh key={i} position={[-4.8 + ((i % 4) - 1.5) * 0.42 * spread + Math.sin(clk * 7 + i * 1.7) * amp, 2.6 + (Math.floor(i / 4) - 1) * 0.42 * spread + Math.cos(clk * 6 + i * 2.3) * amp, 0]}>
              <sphereGeometry args={[0.12, 12, 12]} /><meshStandardMaterial color={mix("#385DD6", "#FB732A", (now.T + 10) / 130)} />
            </mesh>
          ))}
          <Label position={[-4.8, 4.2, 0]}>gerak partikel</Label>
        </Stage>
      }
      controls={
        <>
          <ConceptBar c={c} active={idx} steps={["Es naik ke 0 °C", "Melebur: suhu tetap", "Air naik ke 100 °C", "Mendidih: suhu tetap", "Uap makin panas"]} />
          <Slider label="Massa air (mulai es −10 °C)" value={m} min={0.5} max={2} step={0.5} onChange={(n) => { c.stop(); setM(n); }} unit=" kg" />
          <Slider label="Kalor Q" value={Q / 1000} min={0} max={qEnd / 1000} step={10} onChange={(n) => { c.stop(); setKJ(n); }} unit=" kJ" />
          <p className="text-xs text-muted">Bagian mendatar adalah perubahan wujud. Kalor jenis es 2100, air 4200, uap 2000 J/kg·K. L lebur 336 000 dan L uap 2.26 × 10⁶ J/kg.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Suhu", `${fmt(now.T, 1)} °C`],
          ["Wujud", label[now.phase]],
          ["Kalor diberikan", `${fmt(Q / 1000, 0)} kJ`],
          ["Es naik ke 0 °C", `${fmt(q1 / 1000, 1)} kJ`],
          ["Melebur seluruhnya", `${fmt((q2 - q1) / 1000, 0)} kJ`],
          ["Air naik ke 100 °C", `${fmt((q3 - q2) / 1000, 0)} kJ`],
          ["Menguap seluruhnya", `${fmt((q4 - q3) / 1000, 0)} kJ`],
        ]} />
      }
    />
  );
}

/* ---------- Pemanasan global: model satu lapisan ---------- */
function Greenhouse() {
  const [eps, setEps] = useState(0.78);
  const T = surfaceTemperature(eps);
  const base = surfaceTemperature(0);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <mesh position={[0, -2.6, 0]}><sphereGeometry args={[1.5, 32, 32]} /><meshStandardMaterial color={mix("#3B7BD8", "#E5484D", (T - 250) / 60)} /></mesh>
          <mesh position={[0, -2.6, 0]}><sphereGeometry args={[2.2, 32, 32]} /><meshStandardMaterial color="#9EB3F5" transparent opacity={0.06 + eps * 0.3} /></mesh>
          <mesh position={[-5.5, 3.6, 0]}><sphereGeometry args={[0.9, 24, 24]} /><meshStandardMaterial color={YELLOW} emissive={YELLOW} emissiveIntensity={0.6} /></mesh>
          {[-1, 0, 1].map((i) => <Line key={i} points={[[-4.6 + i * 0.4, 3.2 - i * 0.3, 0], [-0.9 + i * 0.9, -1.4, 0]]} color={YELLOW} lineWidth={4} />)}
          {[-0.7, 0.7].map((x) => <Line key={x} points={[[x, -1.1, 0.3], [x, 3.2, 0.3]]} color={RED} lineWidth={2 + (1 - eps / 2) * 3} />)}
          {[-1.7, 1.7].map((x) => <Line key={x} points={[[x * 1.1, -0.05, 0.3], [x * 0.9, -1.5, 0.3]]} color="#F29BB4" lineWidth={1 + eps * 5} />)}
          <Label position={[-5.5, 4.9, 0]}>cahaya tampak masuk</Label>
          <Label position={[3, 3.1, 0]}>inframerah ke luar angkasa</Label>
          <Label position={[3.7, -0.4, 0]}>inframerah dipancarkan balik</Label>
          <Label position={[0, -2.6, 0.3]}>{fmt(T - 273, 1)} °C</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Penyerapan inframerah atmosfer ε" value={eps} min={0} max={0.9} step={0.01} onChange={setEps} />
          <p className="text-xs text-muted">Model satu lapisan yang sangat disederhanakan, untuk melihat arah pengaruhnya, bukan untuk memprediksi iklim sebenarnya.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Suhu permukaan", `${fmt(T, 1)} K`],
          ["Dalam °C", `${fmt(T - 273, 1)} °C`],
          ["Tanpa atmosfer (ε = 0)", `${fmt(base, 0)} K (${fmt(base - 273, 0)} °C)`],
          ["Efek rumah kaca", `+${fmt(T - base, 1)} K`],
          ["Naik jika ε + 0.04", `+${fmt(surfaceTemperature(Math.min(eps + 0.04, 0.95)) - T, 2)} K`],
        ]} />
      }
    />
  );
}

/* ---------- Gas ideal: wadah dan partikel ---------- */
function Gas() {
  const [T, setT] = useState(300);
  const [V, setV] = useState(2);
  const t = useClock();
  const n = 0.1;
  const P = gasPressure(n, T, V * 1e-3);
  const hi = -4 + V * 2;           // piston face
  const speed = Math.sqrt(T / 300);
  const col = mix("#385DD6", "#FB732A", (T - 200) / 400);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 1, 12]}>
          <mesh position={[(-4 + hi) / 2, 0, 0]}><boxGeometry args={[hi + 4, 3.2, 3.2]} /><meshStandardMaterial color="#DDE5FB" transparent opacity={0.22} /></mesh>
          <mesh position={[hi + 0.15, 0, 0]}><boxGeometry args={[0.3, 3.4, 3.4]} /><meshStandardMaterial color={INK} /></mesh>
          <Line points={[[hi + 0.3, 0, 0], [hi + 1.6, 0, 0]]} color={INK} lineWidth={4} />
          {Array.from({ length: 28 }, (_, i) => {
            const u = (a: number, ph: number) => tri(t * speed * a + ph);
            return <mesh key={i} position={[-3.9 + (hi + 3.8) * u(0.31 + (i % 5) * 0.07, i * 0.37), -1.45 + 2.9 * u(0.27 + (i % 7) * 0.05, i * 0.61), -1.45 + 2.9 * u(0.23 + (i % 3) * 0.09, i * 0.83)]}><sphereGeometry args={[0.11, 10, 10]} /><meshStandardMaterial color={col} /></mesh>;
          })}
          <Label position={[(-4 + hi) / 2, 2.4, 0]}>V = {fmt(V, 1)} L, T = {T} K</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Suhu T" value={T} min={200} max={600} step={10} onChange={setT} unit=" K" />
          <Slider label="Volume V" value={V} min={1} max={4} step={0.1} onChange={setV} unit=" L" />
          <p className="text-xs text-muted">Jumlah gas tetap, n = 0.1 mol. Titik-titik bergerak lebih cepat dan lebih oranye saat suhu naik.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Tekanan P = nRT/V", `${fmt(P / 1000, 1)} kPa (${fmt(P / 101325, 2)} atm)`],
          ["P · V", `${fmt(P * V * 1e-3, 1)} J`],
          ["P · V / T = nR", `${fmt((P * V * 1e-3) / T, 3)} J/K  (= ${fmt(n * R_GAS, 3)})`],
          ["Energi dalam U = 3/2 nRT", `${fmt(1.5 * n * R_GAS * T, 0)} J`],
          ["Laju rata-rata relatif", `${fmt(speed, 2)} × (pada 300 K)`],
        ]} />
      }
    />
  );
}

/* ---------- Termodinamika: diagram P–V ---------- */
function Thermo() {
  const [kind, setKind] = useState<Process>("isobarik");
  const [vf, setVf] = useState(4);   // L
  const [pf, setPf] = useState(3);   // 10^5 Pa
  const P1 = 2e5, V1 = 2e-3;
  const x = kind === "isokhorik" ? pf * 1e5 : vf * 1e-3;
  const r = thermoProcess(kind, P1, V1, x);
  const X = (L: number) => -6 + L * 1.6, Y = (p: number) => -2.2 + p * 1.2;
  const pts: P3[] = r.points.map(([V, P]) => [X(V * 1000), Y(P / 1e5), 0]);
  const hatch: P3[] = [];
  for (let i = 0; i < pts.length; i += 2) hatch.push(pts[i], [pts[i][0], Y(0), 0]);
  const w = r.W;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0.8, 11]}>
          <Line points={[[X(0), Y(0), 0], [X(6.2), Y(0), 0]]} color={INK} lineWidth={2} />
          <Line points={[[X(0), Y(0), 0], [X(0), Y(4.5), 0]]} color={INK} lineWidth={2} />
          <Label position={[X(6.2), Y(0) - 0.5, 0]}>V (L)</Label>
          <Label position={[X(0), Y(4.5) + 0.4, 0]}>P (10⁵ Pa)</Label>
          {[1, 2, 3, 4, 5, 6].map((v) => <Label key={v} position={[X(v), Y(0) - 0.35, 0]}>{v}</Label>)}
          <Line points={hatch} segments color={SKY} lineWidth={1} transparent opacity={0.6} />
          <Line points={pts} color={ACCENT} lineWidth={4} />
          <mesh position={pts[0]}><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color={GREEN} /></mesh>
          <mesh position={pts[pts.length - 1]}><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color={ORANGE} /></mesh>
          <Label position={[pts[0][0], pts[0][1] + 0.5, 0]}>awal</Label>
          <Label position={[pts[pts.length - 1][0], pts[pts.length - 1][1] + 0.5, 0]}>akhir</Label>
        </Stage>
      }
      controls={
        <>
          <Pills<Process> options={[{ id: "isobarik", label: "Isobarik" }, { id: "isokhorik", label: "Isokhorik" }, { id: "isotermal", label: "Isotermal" }, { id: "adiabatik", label: "Adiabatik" }]} value={kind} onChange={setKind} />
          {kind === "isokhorik"
            ? <Slider label="Tekanan akhir" value={pf} min={0.5} max={4} step={0.1} onChange={setPf} unit=" ×10⁵ Pa" />
            : <Slider label="Volume akhir" value={vf} min={1.5} max={6} step={0.1} onChange={setVf} unit=" L" />}
          <p className="text-xs text-muted">Keadaan awal: 2 × 10⁵ Pa dan 2 L, gas ideal monoatomik. Luas yang diarsir di bawah kurva adalah usaha.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Usaha oleh gas W", `${fmt(w, 0)} J`],
          ["Perubahan energi dalam ΔU", `${fmt(r.dU, 0)} J`],
          ["Kalor Q = ΔU + W", `${fmt(r.Q, 0)} J`],
          ["Keadaan akhir", `${fmt(r.P2 / 1e5, 2)} ×10⁵ Pa, ${fmt(r.V2 * 1000, 1)} L`],
          ["Suhu akhir / awal", `${fmt((r.P2 * r.V2) / (P1 * V1), 2)} ×`],
        ]} />
      }
    />
  );
}

export default function HeatViz({ topic }: { topic: number }) {
  return topic === 12 ? <Greenhouse /> : topic === 13 ? <Gas /> : topic === 14 ? <Thermo /> : <Heating />;
}