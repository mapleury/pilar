"use client";

import { Line } from "@react-three/drei";
import { useState } from "react";
import { circular, glbbPosition, glbbVelocity, linearKind, projectile, projectileAt, stopTime, sweptAngle } from "@/lib/physics";
import { GREEN, ORANGE, type P3, useClock, usePlayer } from "./physicsKit";
import { ConceptBar, useConcept } from "./lab";
import DynamicsViz from "./DynamicsViz";
import ElectricViz from "./ElectricViz";
import FluidViz from "./FluidViz";
import HeatViz from "./HeatViz";
import MeasureViz from "./MeasureViz";
import WaveViz from "./WaveViz";
import { ACCENT, INK, Label, Readout, Slider, SmallButton, Stage, VizShell, circlePoints, fmt } from "./shared";

/* ---------- Gerak lurus: mobil di jalan ---------- */
const T_MAX = 10;

function LinearTopic() {
  const [v0, setV0] = useState(10);
  const [a, setA] = useState(2);
  const [t, setT] = useState(3);
  const player = usePlayer(t, T_MAX, setT);

  // Fit the whole 0..T_MAX journey on the road so the scale does not change while t moves.
  let lo = 0, hi = 0;
  for (let k = 0; k <= T_MAX * 4; k++) { const s = glbbPosition(v0, a, k / 4); lo = Math.min(lo, s); hi = Math.max(hi, s); }
  const span = Math.max(hi - lo, 1);
  const k = 14 / span;
  const X = (s: number) => -7 + (s - lo) * k;
  const tick = [5, 10, 20, 50, 100, 200, 500].find((x) => span / x <= 7) ?? 500;
  const ticks: number[] = [];
  for (let m = Math.ceil(lo / tick) * tick; m <= hi + 1e-9; m += tick) ticks.push(m);

  const s = glbbPosition(v0, a, t), v = glbbVelocity(v0, a, t);
  const x = X(s);
  const stop = stopTime(v0, a);
  const trail: P3[] = [];
  for (let i = 0; i <= 40; i++) trail.push([X(glbbPosition(v0, a, (t * i) / 40)), 0.02, 0.9]);

  return (
    <VizShell
      scene={
        <Stage camera={[0, 4, 10]}>
          <mesh position={[0, -0.05, 0]}><boxGeometry args={[16, 0.1, 2.2]} /><meshStandardMaterial color="#D7DCEB" /></mesh>
          <Line points={[[-8, 0.01, 0], [8, 0.01, 0]]} color="#FFFFFF" lineWidth={1.5} dashed dashSize={0.3} gapSize={0.25} />
          {ticks.map((m) => (
            <group key={m}>
              <Line points={[[X(m), 0.01, 1.1], [X(m), 0.01, 1.6]]} color={INK} lineWidth={1.5} />
              <Label position={[X(m), 0, 2.1]}>{m} m</Label>
            </group>
          ))}
          <Line points={trail} color={ACCENT} lineWidth={3} />
          <group position={[x, 0.45, 0]}>
            <mesh><boxGeometry args={[1.4, 0.45, 0.8]} /><meshStandardMaterial color={ACCENT} /></mesh>
            <mesh position={[-0.1, 0.4, 0]}><boxGeometry args={[0.7, 0.35, 0.7]} /><meshStandardMaterial color="#7B96F0" /></mesh>
            {[-0.45, 0.45].map((wx) => (
              <mesh key={wx} position={[wx, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.95, 20]} /><meshStandardMaterial color={INK} /></mesh>
            ))}
          </group>
          {Math.abs(v) > 0.05 && <Line points={[[x, 1.5, 0], [x + Math.max(-6, Math.min(6, v * 0.14)), 1.5, 0]]} color={ORANGE} lineWidth={4} />}
          {Math.abs(a) > 0.05 && <Line points={[[x, 2.0, 0], [x + a * 0.35, 2.0, 0]]} color={GREEN} lineWidth={4} />}
          <Label position={[x, 2.6, 0]}>t = {fmt(t, 1)} s</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Kecepatan awal v₀" value={v0} min={0} max={20} step={1} onChange={(n) => { setV0(n); player.stop(); }} unit=" m/s" />
          <Slider label="Percepatan a" value={a} min={-5} max={5} step={0.5} onChange={(n) => { setA(n); player.stop(); }} unit=" m/s²" />
          <Slider label="Waktu t" value={t} min={0} max={T_MAX} step={0.1} onChange={(n) => { setT(n); player.stop(); }} unit=" s" />
          <div className="flex flex-wrap items-center gap-1.5">
            <SmallButton onClick={player.toggle}>{player.playing ? "Jeda" : "Putar"}</SmallButton>
            <SmallButton onClick={() => { player.stop(); setT(0); }}>Ulang</SmallButton>
            <SmallButton onClick={() => { player.stop(); setA(0); }}>GLB (a = 0)</SmallButton>
          </div>
          <p className="text-xs text-muted">Panah oranye = kecepatan, panah hijau = percepatan, garis biru = jejak mobil.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Jenis gerak", linearKind(v0, a)],
          ["Kecepatan v", `${fmt(v, 2)} m/s`],
          ["Posisi s", `${fmt(s, 2)} m`],
          ["Berhenti sesaat", stop === null ? "tidak pernah" : `t = ${fmt(stop, 1)} s`],
          ["v² − v₀²", `${fmt(v * v - v0 * v0, 1)}`],
          ["2 · a · s", `${fmt(2 * a * s, 1)}`],
        ]} />
      }
    />
  );
}

/* ---------- Gerak parabola ---------- */
function ParabolaTopic() {
  const [v0, setV0] = useState(20);
  const [deg, setDeg] = useState(30);
  const [t, setT] = useState(0.8);
  const p = projectile(v0, deg);
  const comp = projectile(v0, 90 - deg);
  const c = useConcept(6);
  const clk = useClock();
  const tt = c.engaged ? c.progress * p.flightTime : Math.min(t, p.flightTime);
  const phase = tt < p.flightTime * 0.45 ? 0 : tt <= p.flightTime * 0.55 ? 1 : 2; // naik, puncak, turun
  const pls = 1 + 0.3 * Math.sin(clk * 8);
  const player = { stop: c.stop };

  // One scale for the main shot and its complementary angle, so the two paths can be compared.
  const wide = Math.max(p.range, comp.range, 1);
  const tall = Math.max(p.maxHeight, comp.maxHeight, 1);
  const k = Math.min(12 / wide, 4 / tall);
  const X = (m: number) => -6 + m * k;
  const path = (v: number, d: number, T: number): P3[] => Array.from({ length: 61 }, (_, i) => { const q = projectileAt(v, d, (T * i) / 60); return [X(q.x), Math.max(q.y, 0) * k, 0]; });
  const now = projectileAt(v0, deg, tt);
  const bx = X(now.x), by = Math.max(now.y, 0) * k;
  const arrow = 0.08;

  return (
    <VizShell
      scene={
        <Stage camera={[0, 3, 11]}>
          <Line points={[[-7, 0, 0], [7, 0, 0]]} color={INK} lineWidth={2} />
          {deg !== 45 && <Line points={path(v0, 90 - deg, comp.flightTime)} color={ORANGE} lineWidth={2} dashed dashSize={0.2} gapSize={0.15} />}
          <Line points={path(v0, deg, p.flightTime)} color={ACCENT} lineWidth={3.5} />
          <Line points={[[bx, by, 0], [bx, 0, 0]]} color="#9AA3BD" lineWidth={1.2} dashed dashSize={0.1} gapSize={0.08} />
          <mesh position={[bx, by, 0]}><sphereGeometry args={[0.2, 24, 24]} /><meshStandardMaterial color={INK} /></mesh>
          <Line points={[[bx, by, 0.05], [bx + now.vx * arrow, by, 0.05]]} color={ORANGE} lineWidth={c.engaged && phase === 1 ? 8 : 4} />
          {Math.abs(now.vy) > 0.05 && <Line points={[[bx, by, 0.05], [bx, by + now.vy * arrow, 0.05]]} color={GREEN} lineWidth={c.engaged && phase !== 1 ? 8 : 4} />}
          <Label position={[bx + now.vx * arrow + 0.5, by, 0.05]}>vₓ = {fmt(now.vx, 1)}</Label>
          <Label position={[bx, by + now.vy * arrow + (now.vy >= 0 ? 0.45 : -0.45), 0.05]}>vᵧ = {fmt(now.vy, 1)}</Label>
          {c.engaged && phase === 1 && <mesh position={[bx, by, 0]} scale={pls}><torusGeometry args={[0.45, 0.04, 8, 32]} /><meshStandardMaterial color={GREEN} /></mesh>}
          <Label position={[X(p.range / 2), p.maxHeight * k + 0.6, 0]}>tertinggi {fmt(p.maxHeight, 1)} m</Label>
          <Label position={[X(p.range), -0.55, 0]}>R = {fmt(p.range, 1)} m</Label>
        </Stage>
      }
      controls={
        <>
          <ConceptBar c={c} active={phase} steps={["Naik: vᵧ mengecil karena g", "Puncak: vᵧ = 0, vₓ tetap", "Turun: vᵧ berbalik arah"]} />
          <Slider label="Kecepatan awal v₀" value={v0} min={5} max={30} step={1} onChange={(n) => { setV0(n); player.stop(); setT(0); }} unit=" m/s" />
          <Slider label="Sudut tembak θ" value={deg} min={5} max={85} step={1} onChange={(n) => { setDeg(n); player.stop(); setT(0); }} unit="°" />
          <Slider label="Waktu t" value={tt} min={0} max={p.flightTime} step={0.05} onChange={(n) => { setT(n); player.stop(); }} unit=" s" />
          <div className="flex flex-wrap items-center gap-1.5">
            {[30, 45, 60].map((d) => <SmallButton key={d} onClick={() => { player.stop(); setDeg(d); setT(0); }}>{d}°</SmallButton>)}
          </div>
          <p className="text-xs text-muted">Biru = lintasan, oranye putus-putus = sudut pelengkap ({90 - deg}°). Panah oranye = vₓ, panah hijau = vᵧ.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["vₓ (tetap)", `${fmt(now.vx, 2)} m/s`],
          ["vᵧ sekarang", `${fmt(now.vy, 2)} m/s`],
          ["Posisi (x, y)", `${fmt(now.x, 1)} m, ${fmt(Math.max(now.y, 0), 1)} m`],
          ["Waktu di udara", `${fmt(p.flightTime, 2)} s`],
          ["Tinggi maksimum", `${fmt(p.maxHeight, 2)} m`],
          ["Jangkauan", `${fmt(p.range, 2)} m`],
          ["Jangkauan pada " + (90 - deg) + "°", `${fmt(comp.range, 2)} m`],
        ]} />
      }
    />
  );
}

/* ---------- Gerak melingkar beraturan ---------- */
function CircularTopic() {
  const [R, setR] = useState(2);
  const [T, setT] = useState(4);
  const [t, setTime] = useState(0.5);
  const player = usePlayer(t, T_MAX, setTime);
  const c = circular(R, T);
  const theta = sweptAngle(T, t);
  const th = theta % (Math.PI * 2);
  const Rd = 1 + R * 0.7; // drawn radius, not to scale with metres
  const px = Rd * Math.cos(th), py = Rd * Math.sin(th);
  const vLen = 0.9 + Math.min(1.4, c.v * 0.05), aLen = 0.9 + Math.min(1.4, c.aCentripetal * 0.01);
  const off = 0.26; // start arrows at the edge of the ball so they stay visible
  const turns = theta / (Math.PI * 2);

  return (
    <VizShell
      scene={
        <Stage camera={[0, 0, 9.5]}>
          <Line points={circlePoints(Rd, 0, Math.PI * 2, 96)} color={INK} lineWidth={1.5} />
          <mesh position={[0, 0, -0.01]}><circleGeometry args={[Rd, 64, 0, Math.max(th, 0.001)]} /><meshStandardMaterial color={ACCENT} transparent opacity={0.2} /></mesh>
          <mesh><sphereGeometry args={[0.08, 16, 16]} /><meshStandardMaterial color={INK} /></mesh>
          <Line points={[[0, 0, 0], [px, py, 0]]} color="#9AA3BD" lineWidth={1.5} dashed dashSize={0.12} gapSize={0.08} />
          <Line points={[[px - Math.sin(th) * off, py + Math.cos(th) * off, 0.1], [px - Math.sin(th) * (off + vLen), py + Math.cos(th) * (off + vLen), 0.1]]} color={ORANGE} lineWidth={5} />
          <Line points={[[px - Math.cos(th) * off, py - Math.sin(th) * off, 0.1], [px - Math.cos(th) * (off + aLen), py - Math.sin(th) * (off + aLen), 0.1]]} color={GREEN} lineWidth={5} />
          <mesh position={[px, py, 0]}><sphereGeometry args={[0.22, 24, 24]} /><meshStandardMaterial color={ACCENT} /></mesh>
          <Label position={[0, -0.45, 0]}>R = {fmt(R, 1)} m</Label>
        </Stage>
      }
      controls={
        <>
          <Slider label="Jari-jari R" value={R} min={0.5} max={5} step={0.5} onChange={(n) => { setR(n); player.stop(); }} unit=" m" />
          <Slider label="Periode T" value={T} min={1} max={8} step={0.5} onChange={(n) => { setT(n); player.stop(); }} unit=" s" />
          <Slider label="Waktu t" value={t} min={0} max={T_MAX} step={0.1} onChange={(n) => { setTime(n); player.stop(); }} unit=" s" />
          <div className="flex flex-wrap items-center gap-1.5">
            <SmallButton onClick={player.toggle}>{player.playing ? "Jeda" : "Putar"}</SmallButton>
            <SmallButton onClick={() => { player.stop(); setTime(0); }}>Ulang</SmallButton>
          </div>
          <p className="text-xs text-muted">Panah oranye = kecepatan (menyinggung), panah hijau = percepatan sentripetal (menuju pusat). Panjang panah hanya perkiraan relatif.</p>
        </>
      }
      readout={
        <Readout rows={[
          ["Frekuensi f", `${fmt(c.f, 3)} Hz`],
          ["Kecepatan sudut ω", `${fmt(c.omega, 2)} rad/s`],
          ["Laju linear v", `${fmt(c.v, 2)} m/s`],
          ["Percepatan aₛ", `${fmt(c.aCentripetal, 2)} m/s²`],
          ["Sudut tersapu", `${fmt((theta * 180) / Math.PI, 0)}°`],
          ["Jumlah putaran", fmt(turns, 2)],
        ]} />
      }
    />
  );
}

export default function PhysicsViz({ topic }: { topic: number }) {
  if (topic === 3) return <MeasureViz />;
  if (topic >= 4 && topic <= 6) return <DynamicsViz topic={topic} />;
  if (topic === 7 || topic === 8) return <FluidViz topic={topic} />;
  if (topic === 9 || topic === 10) return <WaveViz topic={topic} />;
  if (topic >= 11 && topic <= 14) return <HeatViz topic={topic} />;
  if (topic >= 15) return <ElectricViz topic={topic} />;
  return topic === 2 ? <CircularTopic /> : topic === 1 ? <ParabolaTopic /> : <LinearTopic />;
}