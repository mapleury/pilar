"use client";

import { Line } from "@react-three/drei";
import { useMemo, useState } from "react";
import { Shape } from "three";
import { ACCENT, INK, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

const SUN = "#FB732A";
type Kind = "segitiga" | "persegi" | "jajar" | "trapesium";
const kinds: { id: Kind; label: string }[] = [
  { id: "segitiga", label: "Segitiga siku-siku" }, { id: "persegi", label: "Persegi panjang" }, { id: "jajar", label: "Jajar genjang" }, { id: "trapesium", label: "Trapesium" },
];

/** Corner points, area and perimeter. `b` is the slant of a jajar genjang or the top side of a trapesium. */
function build(kind: Kind, a: number, t: number, b: number) {
  switch (kind) {
    case "segitiga": return { pts: [[0, 0], [a, 0], [0, t]], area: (a * t) / 2, perimeter: a + t + Math.hypot(a, t) };
    case "persegi": return { pts: [[0, 0], [a, 0], [a, t], [0, t]], area: a * t, perimeter: 2 * (a + t) };
    case "jajar": return { pts: [[0, 0], [a, 0], [a + b, t], [b, t]], area: a * t, perimeter: 2 * (a + Math.hypot(b, t)) };
    case "trapesium": {
      const top = Math.min(b, a), off = (a - top) / 2;
      return { pts: [[0, 0], [a, 0], [a - off, t], [off, t]], area: ((a + top) * t) / 2, perimeter: a + top + 2 * Math.hypot(off, t) };
    }
  }
}

function PolygonTopic() {
  const [kind, setKind] = useState<Kind>("segitiga");
  const [a, setA] = useState(5), [t, setT] = useState(3), [b, setB] = useState(2);
  const { pts, area, perimeter } = build(kind, a, t, b);
  const xs = pts.map((p) => p[0]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = t / 2;
  const centered = pts.map(([x, y]) => [x - cx, y - cy] as [number, number]);
  const shape = useMemo(() => { const s = new Shape(); centered.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; }, [kind, a, t, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const outline = [...centered, centered[0]].map(([x, y]) => [x, y, 0.01] as [number, number, number]);
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 11]}>
          <mesh><shapeGeometry args={[shape]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.35} side={2} /></mesh>
          <Line points={outline} color={INK} lineWidth={3} />
          <Line points={[[-a / 2, -t / 2 - 0.5, 0], [a / 2, -t / 2 - 0.5, 0]]} color={SUN} lineWidth={3} />
          <Label position={[0, -t / 2 - 0.9, 0]}>alas = {fmt(a)}</Label>
          <Label position={[a / 2 + 1, 0, 0]}>tinggi = {fmt(t)}</Label>
        </Stage>
      }
      controls={<>
        <Pills options={kinds} value={kind} onChange={setKind} />
        <Slider label="Alas" value={a} min={2} max={7} step={0.5} onChange={setA} />
        <Slider label="Tinggi" value={t} min={1} max={5} step={0.5} onChange={setT} />
        {kind === "jajar" && <Slider label="Kemiringan" value={b} min={0} max={4} step={0.5} onChange={setB} />}
        {kind === "trapesium" && <Slider label="Sisi sejajar atas (b)" value={Math.min(b, a)} min={1} max={a} step={0.5} onChange={setB} />}
      </>}
      readout={<Readout rows={[["Luas", fmt(area)], ["Keliling", fmt(perimeter)], ["Alas × tinggi", fmt(a * t)]]} />}
    />
  );
}

type Mode = "titik" | "garis" | "bidang";
const modes: { id: Mode; label: string }[] = [{ id: "titik", label: "Titik ke titik asal" }, { id: "garis", label: "Titik ke sumbu x" }, { id: "bidang", label: "Titik ke bidang alas" }];

function DistanceTopic() {
  const [mode, setMode] = useState<Mode>("titik");
  const [x, setX] = useState(3), [y, setY] = useState(4), [z, setZ] = useState(0);
  const foot: [number, number, number] = mode === "titik" ? [0, 0, 0] : mode === "garis" ? [x, 0, 0] : [x, 0, z];
  const d = Math.hypot(x - foot[0], y - foot[1], z - foot[2]);
  return (
    <VizShell
      scene={
        <Stage camera={[7, 6, 9]}>
          <Line points={[[-5, 0, 0], [5, 0, 0]]} color={mode === "garis" ? ACCENT : "#C7C7CC"} lineWidth={mode === "garis" ? 4 : 1.5} />
          <Line points={[[0, 0, -5], [0, 0, 5]]} color="#C7C7CC" lineWidth={1.5} />
          <Line points={[[0, -5, 0], [0, 5, 0]]} color="#C7C7CC" lineWidth={1.5} />
          {mode === "bidang" && <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[10, 10]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.18} side={2} /></mesh>}
          <mesh position={[x, y, z]}><sphereGeometry args={[0.22, 24, 24]} /><meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.25} /></mesh>
          <mesh position={foot}><sphereGeometry args={[0.16, 20, 20]} /><meshStandardMaterial color={SUN} /></mesh>
          <Line points={[[x, y, z], foot]} color={SUN} lineWidth={3} dashed dashSize={0.2} gapSize={0.12} />
          <Label position={[(x + foot[0]) / 2, (y + foot[1]) / 2 + 0.5, (z + foot[2]) / 2]}>d = {fmt(d)}</Label>
        </Stage>
      }
      controls={<>
        <Pills options={modes} value={mode} onChange={setMode} />
        <Slider label="x" value={x} min={-4} max={4} step={0.5} onChange={setX} />
        <Slider label="y (tinggi)" value={y} min={-4} max={4} step={0.5} onChange={setY} />
        <Slider label="z" value={z} min={-4} max={4} step={0.5} onChange={setZ} />
      </>}
      readout={<Readout rows={[["Titik P", `(${fmt(x)}, ${fmt(y)}, ${fmt(z)})`], ["Kaki tegak lurus", `(${fmt(foot[0])}, ${fmt(foot[1])}, ${fmt(foot[2])})`], ["Jarak", fmt(d, 3)]]} />}
    />
  );
}

export { PolygonTopic, DistanceTopic };