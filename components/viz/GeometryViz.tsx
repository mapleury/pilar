"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { DistanceTopic, PolygonTopic } from "./PlaneViz";
import { ACCENT, DragHandle, INK, Label, Pills, Readout, Slider, Stage, VizShell, circlePoints, fmt } from "./shared";

type Solid = "kubus" | "bola" | "tabung" | "kerucut" | "limas";
const solids: { id: Solid; label: string }[] = [
  { id: "kubus", label: "Kubus" }, { id: "bola", label: "Bola" }, { id: "tabung", label: "Tabung" }, { id: "kerucut", label: "Kerucut" }, { id: "limas", label: "Limas" },
];
const PI = Math.PI;

/** Volume and surface area. `s` is the edge (kubus), the radius (bola, tabung, kerucut) or the base edge (limas). */
function measure(kind: Solid, s: number, t: number) {
  switch (kind) {
    case "kubus": return { v: s ** 3, l: 6 * s ** 2 };
    case "bola": return { v: (4 / 3) * PI * s ** 3, l: 4 * PI * s ** 2 };
    case "tabung": return { v: PI * s * s * t, l: 2 * PI * s * s + 2 * PI * s * t };
    case "kerucut": return { v: (PI * s * s * t) / 3, l: PI * s * s + PI * s * Math.hypot(s, t) };
    case "limas": return { v: (s * s * t) / 3, l: s * s + 2 * s * Math.hypot(s / 2, t) };
  }
}

function SolidTopic() {
  const [kind, setKind] = useState<Solid>("kubus");
  const [s, setS] = useState(2);
  const [t, setT] = useState(3);
  const usesHeight = kind === "tabung" || kind === "kerucut" || kind === "limas";
  const { v, l } = measure(kind, s, t);
  const mat = <meshStandardMaterial color={ACCENT} transparent opacity={0.8} roughness={0.5} />;
  const h = kind === "kubus" ? s : kind === "bola" ? 2 * s : t;
  return (
    <VizShell
      scene={
        <Stage camera={[6, 5, 8]}>
          <gridHelper args={[12, 12, "#C7C7CC", "#E3E3E8"]} />
          <group position={[0, h / 2, 0]}>
            {kind === "kubus" && <mesh><boxGeometry args={[s, s, s]} />{mat}</mesh>}
            {kind === "bola" && <mesh><sphereGeometry args={[s, 48, 32]} />{mat}</mesh>}
            {kind === "tabung" && <mesh><cylinderGeometry args={[s, s, t, 48]} />{mat}</mesh>}
            {kind === "kerucut" && <mesh><coneGeometry args={[s, t, 48]} />{mat}</mesh>}
            {kind === "limas" && <mesh rotation={[0, PI / 4, 0]}><coneGeometry args={[s / Math.SQRT2, t, 4]} />{mat}</mesh>}
          </group>
          <Label position={[0, h + 0.6, 0]}>V = {fmt(v)}</Label>
        </Stage>
      }
      controls={<>
        <Pills options={solids} value={kind} onChange={setKind} />
        <Slider label={kind === "kubus" || kind === "limas" ? "Panjang rusuk" : "Jari-jari"} value={s} min={0.5} max={3} step={0.5} onChange={setS} />
        {usesHeight && <Slider label="Tinggi" value={t} min={1} max={5} step={0.5} onChange={setT} />}
        <p className="text-xs text-muted">Gandakan ukurannya: luas permukaan jadi 4 kali, volume jadi 8 kali.</p>
      </>}
      readout={<Readout rows={[["Volume", fmt(v)], ["Luas permukaan", fmt(l)], ["Volume ÷ luas", fmt(v / l)]]} />}
    />
  );
}

function CircleTopic() {
  const [r, setR] = useState(3);
  const [deg, setDeg] = useState(90);
  const th = (deg * PI) / 180;
  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 11]}>
          <mesh><circleGeometry args={[r, 64, 0, th]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.45} side={2} /></mesh>
          <Line points={circlePoints(r, 0, PI * 2, 96)} color={INK} lineWidth={2} />
          <Line points={[[0, 0, 0.01], [r, 0, 0.01]]} color={INK} lineWidth={2} />
          <Line points={[[0, 0, 0.01], [r * Math.cos(th), r * Math.sin(th), 0.01]]} color={INK} lineWidth={2} />
          <Label position={[r / 2, -0.4, 0]}>r = {fmt(r)}</Label>
          <Label position={[(r + 0.9) * Math.cos(th / 2), (r + 0.9) * Math.sin(th / 2), 0]}>busur {fmt(r * th)}</Label>
        </Stage>
      }
      controls={<><Slider label="Jari-jari" value={r} min={1} max={4} step={0.5} onChange={setR} /><Slider label="Sudut juring" value={deg} min={10} max={360} step={5} onChange={setDeg} unit="°" /></>}
      readout={<Readout rows={[["Keliling (2πr)", fmt(2 * PI * r)], ["Luas (πr²)", fmt(PI * r * r)], ["Panjang busur (rθ)", fmt(r * th)], ["Luas juring (½r²θ)", fmt(0.5 * r * r * th)], ["Sudut", `${fmt(th)} rad`]]} />}
    />
  );
}

function AngleTopic() {
  const [deg, setDeg] = useState(60);
  const R = 3.5;
  const th = (deg * PI) / 180;
  const kind = deg < 90 ? "Lancip" : deg === 90 ? "Siku-siku" : deg < 180 ? "Tumpul" : "Lurus";
  const drag = (x: number, y: number) => setDeg(Math.round((Math.atan2(Math.max(y, 0), x) * 180) / PI));
  return (
    <VizShell
      scene={
        <Stage camera={[0, 1.5, 10]}>
          <Line points={[[0, 0, 0], [R, 0, 0]]} color={INK} lineWidth={3} />
          <Line points={[[0, 0, 0], [R * Math.cos(th), R * Math.sin(th), 0]]} color={INK} lineWidth={3} />
          <Line points={circlePoints(1.2, 0, th, 48)} color="#FB732A" lineWidth={3} />
          <DragHandle position={[R * Math.cos(th), R * Math.sin(th), 0.1]} onMove={drag} />
          <Label position={[1.9 * Math.cos(th / 2), 1.9 * Math.sin(th / 2), 0]}>{deg}°</Label>
        </Stage>
      }
      controls={<><Slider label="Besar sudut" value={deg} min={0} max={180} step={1} onChange={setDeg} unit="°" /><p className="text-xs text-muted">Seret titik biru, atau geser slider. Perhatikan nama sudutnya berubah di 90° dan 180°.</p></>}
      readout={<Readout rows={[["Jenis", kind], ["Penyiku (90° − a)", deg <= 90 ? `${90 - deg}°` : "tidak ada"], ["Pelurus (180° − a)", `${180 - deg}°`], ["Dalam radian", fmt(th)]]} />}
    />
  );
}

export default function GeometryViz({ topic }: { topic: number }) {
  return topic === 0 ? <SolidTopic /> : topic === 1 ? <CircleTopic /> : topic === 2 ? <AngleTopic /> : topic === 3 ? <PolygonTopic /> : <DistanceTopic />;
}