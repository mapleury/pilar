"use client";

import { Line } from "@react-three/drei";
import { useMemo, useState } from "react";
import { PlaneGeometry } from "three";
import { logBase, solveSystem } from "@/lib/math";
import { BARISAN_DERET_TOPIC } from "@/lib/content/barisanDeret";
import { BilanganTopic, InequalityTopic, PecahanTopic } from "./NumberViz";
import { SeriesTopic } from "./SeriesViz";
import { ACCENT, Axes2D, DragHandle, INK, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const LIM = 6;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function curve(f: (x: number) => number): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 240; i++) {
    const x = -LIM + (2 * LIM * i) / 240;
    const y = f(x);
    if (Math.abs(y) <= LIM) pts.push([x, y, 0]);
  }
  return pts;
}

function LinearTopic() {
  const [m, setM] = useState(1.5);
  const [b, setB] = useState(-1);
  const [px, setPx] = useState(2);
  const f = (x: number) => m * x + b;
  const pts = useMemo(() => curve((x) => m * x + b), [m, b]);
  const move = (x: number) => {
    let lo = -LIM, hi = LIM;
    if (Math.abs(m) > 0.01) { const a = (-LIM - b) / m, c = (LIM - b) / m; lo = Math.max(lo, Math.min(a, c)); hi = Math.min(hi, Math.max(a, c)); }
    setPx(clamp(x, lo, hi));
  };
  const x = clamp(px, -LIM, LIM);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <Axes2D size={LIM} />
          {pts.length > 1 && <Line points={pts} color={ACCENT} lineWidth={3} />}
          <DragHandle position={[x, f(x), 0.1]} onMove={move} />
          <Label position={[x + 0.2, f(x) + 0.7, 0.1]}>({fmt(x, 1)}, {fmt(f(x), 1)})</Label>
        </Stage>
      }
      controls={<><Slider label="Gradien m" value={m} min={-2} max={2} step={0.25} onChange={setM} /><Slider label="Konstanta b" value={b} min={-4} max={4} step={0.5} onChange={setB} /><p className="text-xs text-muted">Tips: seret titik biru di sepanjang garis.</p></>}
      readout={<Readout rows={[["Persamaan", `y = ${fmt(m)}x ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}`], ["Potong sumbu y", `(0, ${fmt(b)})`], ["Potong sumbu x", m === 0 ? "tidak ada" : `(${fmt(-b / m)}, 0)`], ["Titik", `(${fmt(x, 1)}, ${fmt(f(x), 1)})`]]} />}
    />
  );
}

function QuadraticTopic() {
  const [a0, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const [px, setPx] = useState(3);
  const a = a0 === 0 ? 0.25 : a0;
  const f = (x: number) => a * x * x + b * x + c;
  const pts = useMemo(() => curve((x) => a * x * x + b * x + c), [a, b, c]);
  const disc = b * b - 4 * a * c;
  const vx = -b / (2 * a);
  const roots = disc >= 0 ? [(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)] : [];
  const x = clamp(px, -LIM, LIM);
  const yPt = clamp(f(x), -LIM, LIM);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <Axes2D size={LIM} />
          {pts.length > 1 && <Line points={pts} color={ACCENT} lineWidth={3} />}
          {Math.abs(vx) <= LIM && Math.abs(f(vx)) <= LIM && <mesh position={[vx, f(vx), 0.1]}><sphereGeometry args={[0.14, 16, 16]} /><meshStandardMaterial color={INK} /></mesh>}
          {roots.filter((r) => Math.abs(r) <= LIM).map((r, i) => (<mesh key={i} position={[r, 0, 0.1]}><sphereGeometry args={[0.14, 16, 16]} /><meshStandardMaterial color="#D9534F" /></mesh>))}
          <DragHandle position={[x, yPt, 0.1]} onMove={(mx) => setPx(mx)} />
          <Label position={[x + 0.2, yPt + 0.7, 0.1]}>({fmt(x, 1)}, {fmt(f(x), 1)})</Label>
        </Stage>
      }
      controls={<><Slider label="a" value={a} min={-2} max={2} step={0.25} onChange={setA} /><Slider label="b" value={b} min={-6} max={6} step={1} onChange={setB} /><Slider label="c" value={c} min={-6} max={6} step={1} onChange={setC} /><p className="text-xs text-muted">Titik hitam: puncak. Titik merah: akar.</p></>}
      readout={<Readout rows={[["Persamaan", `y = ${fmt(a)}x² ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}x ${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}`], ["Diskriminan", fmt(disc)], ["Akar real", disc < 0 ? "tidak ada" : roots.map((r) => fmt(r)).filter((v, i, arr) => arr.indexOf(v) === i).join(", ")], ["Titik puncak", `(${fmt(vx)}, ${fmt(f(vx))})`], ["Terbuka", a > 0 ? "ke atas" : "ke bawah"]]} />}
    />
  );
}

type Surf = "bowl" | "saddle" | "ripple";
const SURF: Record<Surf, { name: string; f: (x: number, y: number) => number }> = {
  bowl: { name: "x² + y²", f: (x, y) => x * x + y * y },
  saddle: { name: "x² − y²", f: (x, y) => x * x - y * y },
  ripple: { name: "3 sin(√(x² + y²))", f: (x, y) => 3 * Math.sin(Math.hypot(x, y)) },
};
const ZS = 0.3;

function SurfaceMesh({ kind }: { kind: Surf }) {
  const geo = useMemo(() => {
    const g = new PlaneGeometry(6, 6, 48, 48);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, SURF[kind].f(p.getX(i), p.getZ(i)) * ZS);
    g.computeVertexNormals();
    return g;
  }, [kind]);
  return (
    <group>
      <mesh geometry={geo}><meshStandardMaterial color={ACCENT} side={2} roughness={0.6} transparent opacity={0.9} /></mesh>
      <mesh geometry={geo}><meshBasicMaterial wireframe color={INK} transparent opacity={0.12} /></mesh>
    </group>
  );
}

function SurfaceTopic() {
  const [kind, setKind] = useState<Surf>("bowl");
  const [x, setX] = useState(1);
  const [y, setY] = useState(-2);
  const z = SURF[kind].f(x, y);
  return (
    <VizShell
      scene={
        <Stage camera={[6, 5, 7]}>
          <gridHelper args={[6, 6, "#C7C7CC", "#E3E3E8"]} position={[0, -2.6, 0]} />
          <group position={[0, 0, 0]}>
            <SurfaceMesh kind={kind} />
            <mesh position={[x, z * ZS, y]}><sphereGeometry args={[0.14, 16, 16]} /><meshStandardMaterial color={INK} /></mesh>
            <Line points={[[x, z * ZS, y], [x, -2.6, y]]} color={INK} lineWidth={1} dashed dashSize={0.1} gapSize={0.08} />
            <Label position={[x, z * ZS + 0.5, y]}>z = {fmt(z)}</Label>
          </group>
        </Stage>
      }
      controls={<><Pills<Surf> value={kind} onChange={setKind} options={[{ id: "bowl", label: "Mangkuk" }, { id: "saddle", label: "Pelana" }, { id: "ripple", label: "Riak" }]} /><Slider label="x" value={x} min={-3} max={3} step={0.25} onChange={setX} /><Slider label="y" value={y} min={-3} max={3} step={0.25} onChange={setY} /></>}
      readout={<Readout rows={[["Fungsi", `z = ${SURF[kind].name}`], ["Titik (x, y)", `(${fmt(x)}, ${fmt(y)})`], ["Tinggi z", fmt(z)]]} />}
    />
  );
}

function ExpLogTopic() {
  const [base, setBase] = useState(2);
  const [x, setX] = useState(2);
  const expPts = useMemo(() => curve((t) => base ** t), [base]);
  const logPts = useMemo(() => curve((t) => (t > 0 ? logBase(base, t) : NaN)).filter((p) => Number.isFinite(p[1])), [base]);
  const y = base ** x;
  const onGraph = Math.abs(y) <= LIM;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <Axes2D size={LIM} />
          <Line points={[[-LIM, -LIM, 0], [LIM, LIM, 0]]} color="#8E8E93" lineWidth={1} dashed dashSize={0.2} gapSize={0.15} />
          {expPts.length > 1 && <Line points={expPts} color={ACCENT} lineWidth={3} />}
          {logPts.length > 1 && <Line points={logPts} color={INK} lineWidth={3} />}
          {onGraph && (
            <>
              <mesh position={[x, y, 0.1]}><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color={ACCENT} /></mesh>
              <mesh position={[y, x, 0.1]}><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color={INK} /></mesh>
              <Label position={[x + 0.2, y + 0.7, 0.1]}>({fmt(x)}, {fmt(y)})</Label>
            </>
          )}
        </Stage>
      }
      controls={<><Slider label="Basis b" value={base} min={1.25} max={4} step={0.25} onChange={setBase} /><Slider label="x" value={x} min={-3} max={3} step={0.25} onChange={setX} /><p className="text-xs text-muted">Biru: bˣ. Gelap: log_b(x). Putus-putus: y = x, garis cermin.</p></>}
      readout={<Readout rows={[["Eksponen", `${fmt(base)}^${fmt(x)} = ${fmt(y)}`], ["Logaritma", `log_${fmt(base)}(${fmt(y)}) = ${fmt(logBase(base, y))}`], ["Titik cermin", `(${fmt(y)}, ${fmt(x)})`], ["Selalu melalui", "(0, 1) dan (1, 0)"]]} />}
    />
  );
}

function SystemTopic() {
  const [m1, setM1] = useState(1);
  const [b1, setB1] = useState(1);
  const [m2, setM2] = useState(2);
  const [b2, setB2] = useState(-1);
  const p1 = useMemo(() => curve((x) => m1 * x + b1), [m1, b1]);
  const p2 = useMemo(() => curve((x) => m2 * x + b2), [m2, b2]);
  const sol = solveSystem(m1, b1, m2, b2);
  const inView = sol.kind === "point" && Math.abs(sol.x) <= LIM && Math.abs(sol.y) <= LIM;
  const eq = (m: number, b: number) => `y = ${m === 1 ? "" : m === -1 ? "−" : fmt(m)}${m === 0 ? "" : "x"}${m === 0 ? fmt(b) : ` ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}`}`;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 13]}>
          <Axes2D size={LIM} />
          {p1.length > 1 && <Line points={p1} color={ACCENT} lineWidth={3} />}
          {p2.length > 1 && <Line points={p2} color={INK} lineWidth={3} />}
          {inView && sol.kind === "point" && (
            <>
              <mesh position={[sol.x, sol.y, 0.1]}><sphereGeometry args={[0.2, 20, 20]} /><meshStandardMaterial color="#D9534F" /></mesh>
              <Label position={[sol.x + 0.2, sol.y + 0.7, 0.1]}>({fmt(sol.x)}, {fmt(sol.y)})</Label>
            </>
          )}
        </Stage>
      }
      controls={<><Slider label="Gradien garis 1" value={m1} min={-3} max={3} step={0.5} onChange={setM1} /><Slider label="Konstanta garis 1" value={b1} min={-4} max={4} step={0.5} onChange={setB1} /><Slider label="Gradien garis 2" value={m2} min={-3} max={3} step={0.5} onChange={setM2} /><Slider label="Konstanta garis 2" value={b2} min={-4} max={4} step={0.5} onChange={setB2} /></>}
      readout={<Readout rows={[["Garis 1 (biru)", eq(m1, b1)], ["Garis 2 (gelap)", eq(m2, b2)], ["Penyelesaian", sol.kind === "point" ? `(${fmt(sol.x)}, ${fmt(sol.y)})` : sol.kind === "parallel" ? "tidak ada (sejajar)" : "tak hingga"]]} />}
    />
  );
}

export default function AlgebraViz({ topic }: { topic: number }) {
  if (topic === BARISAN_DERET_TOPIC) return <SeriesTopic />;
  if (topic === 6) return <BilanganTopic />;
  if (topic === 7) return <PecahanTopic />;
  if (topic === 8) return <InequalityTopic />;
  return topic === 0 ? <LinearTopic /> : topic === 1 ? <QuadraticTopic /> : topic === 2 ? <SurfaceTopic /> : topic === 3 ? <ExpLogTopic /> : <SystemTopic />;
}