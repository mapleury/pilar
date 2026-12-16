"use client";

import { Line } from "@react-three/drei";
import { useMemo, useState } from "react";
import { Shape } from "three";
import { ConceptBar, useConcept } from "./lab";
import { useClock } from "./physicsKit";
import { ACCENT, Axes2D, DragHandle, INK, Label, Readout, Slider, SmallButton, Stage, VizShell, circlePoints, fmt } from "./shared";

const rad = (d: number) => (d * Math.PI) / 180;

function UnitCircleTopic() {
  const [deg0, setDeg0] = useState(40);
  const c0 = useConcept(10);
  const clk = useClock();
  const deg = c0.engaged ? Math.round(c0.progress * 360) : deg0;
  const setDeg = (d: number) => { c0.stop(); setDeg0(d); };
  const qd = Math.min(3, Math.floor(deg / 90));
  const sinUp = c0.engaged && (qd === 0 || qd === 2), cosUp = c0.engaged && (qd === 1 || qd === 3); // |sin| or |cos| is growing
  const pls = 1 + 0.35 * Math.sin(clk * 8);
  const R = 2.5;
  const t = rad(deg);
  const c = Math.cos(t), s = Math.sin(t);
  const tan = Math.abs(c) < 1e-9 ? NaN : s / c;
  const showTan = Number.isFinite(tan) && Math.abs(tan) < 1.6;
  const drag = (x: number, y: number) => setDeg(Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360));
  const quad = deg < 90 ? "I" : deg < 180 ? "II" : deg < 270 ? "III" : "IV";
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 10]}>
          <Axes2D size={4} />
          <Line points={circlePoints(R, 0, Math.PI * 2, 96)} color={INK} lineWidth={1.5} />
          <mesh position={[0, 0, -0.01]}><circleGeometry args={[R, 64, 0, t]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.22} /></mesh>
          <Line points={[[0, 0, 0], [R * c, R * s, 0]]} color={INK} lineWidth={2.5} />
          <Line points={[[0, 0, 0.02], [R * c, 0, 0.02]]} color="#FB732A" lineWidth={cosUp ? 8 : 4} />
          <Line points={[[R * c, 0, 0.02], [R * c, R * s, 0.02]]} color="#D9534F" lineWidth={sinUp ? 8 : 4} />
          <Line points={[[R * c, R * s, 0.02], [0, R * s, 0.02]]} color="#D9534F" lineWidth={1.2} dashed dashSize={0.1} gapSize={0.08} />
          <mesh position={[0, R * s, 0.05]} scale={sinUp ? pls : 1}><sphereGeometry args={[0.14, 16, 16]} /><meshStandardMaterial color="#D9534F" /></mesh>
          <mesh position={[R * c, 0, 0.05]} scale={cosUp ? pls : 1}><sphereGeometry args={[0.14, 16, 16]} /><meshStandardMaterial color="#FB732A" /></mesh>
          {showTan && <Line points={[[R, 0, 0.02], [R, R * tan, 0.02]]} color="#2E9E6B" lineWidth={4} />}
          <DragHandle position={[R * c, R * s, 0.1]} onMove={drag} />
          <Label position={[R * c / 2, -0.55, 0]}><span style={{ color: "#FB732A", fontWeight: cosUp ? 800 : 400 }}>{cosUp ? "▲ " : ""}cos {fmt(c)}</span></Label>
          <Label position={[R * c + (c >= 0 ? 0.9 : -0.9), R * s / 2, 0]}><span style={{ color: "#D9534F", fontWeight: sinUp ? 800 : 400 }}>{sinUp ? "▲ " : ""}sin {fmt(s)}</span></Label>
        </Stage>
      }
      controls={<><ConceptBar c={c0} active={qd} steps={["I: sin naik 0 → 1", "II: cos menjadi negatif", "III: sin menjadi negatif", "IV: cos kembali positif"]} /><Slider label="Sudut θ" value={deg} min={0} max={360} step={1} onChange={setDeg} unit="°" /><div className="flex flex-wrap gap-1.5">{[0, 30, 45, 60, 90, 180, 270].map((d) => <SmallButton key={d} onClick={() => setDeg(d)}>{d}°</SmallButton>)}</div><p className="text-xs text-muted">Tips: seret titik biru mengelilingi lingkaran. Oranye = kosinus, merah = sinus, hijau = tangen.</p></>}
      readout={<Readout rows={[["Sudut", `${deg}° = ${fmt(t)} rad`], ["Kuadran", quad], ["cos θ", fmt(c, 3)], ["sin θ", fmt(s, 3)], ["tan θ", Number.isFinite(tan) ? fmt(tan, 3) : "tak terdefinisi"], ["sin² + cos²", fmt(s * s + c * c, 3)]]} />}
    />
  );
}

function TriangleTopic() {
  const [deg, setDeg] = useState(35);
  const [hyp, setHyp] = useState(5);
  const t = rad(deg);
  const adj = hyp * Math.cos(t), opp = hyp * Math.sin(t);
  const k = 0.85;
  const A: [number, number] = [-adj * k / 2, -opp * k / 2];
  const B: [number, number] = [A[0] + adj * k, A[1]];
  const C: [number, number] = [B[0], B[1] + opp * k];
  const shape = useMemo(() => { const sh = new Shape(); sh.moveTo(...A); sh.lineTo(...B); sh.lineTo(...C); sh.closePath(); return sh; }, [A[0], A[1], B[0], B[1], C[0], C[1]]); // eslint-disable-line react-hooks/exhaustive-deps
  const sq = 0.3;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 11]}>
          <mesh><shapeGeometry args={[shape]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.35} side={2} /></mesh>
          <Line points={[[...A, 0.01], [...B, 0.01], [...C, 0.01], [...A, 0.01]]} color={INK} lineWidth={3} />
          <Line points={[[B[0] - sq, B[1], 0.02], [B[0] - sq, B[1] + sq, 0.02], [B[0], B[1] + sq, 0.02]]} color={INK} lineWidth={1.5} />
          <Line points={circlePoints(0.9, 0, t, 32).map(([x, y]) => [A[0] + x, A[1] + y, 0.02] as [number, number, number])} color={INK} lineWidth={2} />
          <Label position={[A[0] + 1.35 * Math.cos(t / 2), A[1] + 1.35 * Math.sin(t / 2), 0.1]}>{deg}°</Label>
          <Label position={[(A[0] + B[0]) / 2, A[1] - 0.45, 0.1]}>samping {fmt(adj)}</Label>
          <Label position={[B[0] + 0.85, (B[1] + C[1]) / 2, 0.1]}>depan {fmt(opp)}</Label>
          <Label position={[(A[0] + C[0]) / 2 - 0.7, (A[1] + C[1]) / 2 + 0.5, 0.1]}>miring {fmt(hyp)}</Label>
        </Stage>
      }
      controls={<><Slider label="Sudut θ" value={deg} min={10} max={80} step={1} onChange={setDeg} unit="°" /><Slider label="Sisi miring" value={hyp} min={2} max={7} step={0.5} onChange={setHyp} /></>}
      readout={<Readout rows={[["sin θ = depan / miring", fmt(Math.sin(t), 3)], ["cos θ = samping / miring", fmt(Math.cos(t), 3)], ["tan θ = depan / samping", fmt(Math.tan(t), 3)], ["Cek a² + b²", `${fmt(adj * adj + opp * opp)} = ${fmt(hyp * hyp)}`]]} />}
    />
  );
}

function WaveTopic() {
  const [deg, setDeg] = useState(60);
  const T = rad(deg);
  const X = (a: number) => (a - Math.PI) * 0.9;
  const helix = useMemo(() => Array.from({ length: 121 }, (_, i) => { const a = (2 * Math.PI * i) / 120; return [X(a), Math.sin(a) * 1.8, Math.cos(a) * 1.8] as [number, number, number]; }), []);
  const sine = useMemo(() => helix.map(([x, y]) => [x, y, 0] as [number, number, number]), [helix]);
  const cosine = useMemo(() => helix.map(([x, , z]) => [x, 0, z] as [number, number, number]), [helix]);
  const px = X(T), py = Math.sin(T) * 1.8, pz = Math.cos(T) * 1.8;
  return (
    <VizShell
      scene={
        <Stage camera={[3, 4, 9]}>
          <Line points={[[X(0), 0, 0], [X(2 * Math.PI), 0, 0]]} color={INK} lineWidth={1.5} />
          <Line points={helix} color={ACCENT} lineWidth={3} />
          <Line points={sine} color="#D9534F" lineWidth={2} />
          <Line points={cosine} color="#FB732A" lineWidth={2} />
          <Line points={[[px, py, pz], [px, py, 0]]} color="#D9534F" lineWidth={1.5} dashed dashSize={0.1} gapSize={0.08} />
          <Line points={[[px, py, pz], [px, 0, pz]]} color="#FB732A" lineWidth={1.5} dashed dashSize={0.1} gapSize={0.08} />
          <mesh position={[px, py, pz]}><sphereGeometry args={[0.16, 20, 20]} /><meshStandardMaterial color={INK} /></mesh>
          <Label position={[px, py + 0.5, 0]}><span style={{ color: "#D9534F" }}>sin {fmt(Math.sin(T))}</span></Label>
          <Label position={[px, -0.5, pz]}><span style={{ color: "#FB732A" }}>cos {fmt(Math.cos(T))}</span></Label>
        </Stage>
      }
      controls={<><Slider label="Sudut θ" value={deg} min={0} max={360} step={1} onChange={setDeg} unit="°" /><p className="text-xs text-muted">Heliks biru = titik yang berputar. Bayangan merah = gelombang sinus. Bayangan oranye = gelombang kosinus.</p></>}
      readout={<Readout rows={[["Sudut", `${deg}° = ${fmt(T)} rad`], ["sin θ", fmt(Math.sin(T), 3)], ["cos θ", fmt(Math.cos(T), 3)], ["Periode", "360° = 2π"], ["Amplitudo", "1"]]} />}
    />
  );
}

export default function TrigViz({ topic }: { topic: number }) {
  return topic === 0 ? <UnitCircleTopic /> : topic === 1 ? <TriangleTopic /> : <WaveTopic />;
}