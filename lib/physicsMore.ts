/** Physics helpers for Dinamika, Fluida, Gelombang, Kalor dan Termodinamika, Kelistrikan, Pengukuran. SI units, g = 10 m/s². */
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
export const K_COULOMB = 9e9;
export const R_GAS = 8.314;

/* ---------- Pengukuran ---------- */
export const vernierReading = (mainMm: number, notch: number, resolution = 0.1) => mainMm + notch * resolution;
export const micrometerReading = (sleeveMm: number, thimble: number) => sleeveMm + thimble * 0.01;

/* ---------- Dinamika ---------- */
/** Block pulled on a flat floor. Static friction holds while F <= mu*N; then kinetic friction (same mu) applies. */
export function pulledBlock(F: number, m: number, mu: number, g = 10) {
  const N = m * g, fmax = mu * N;
  return F <= fmax ? { N, friction: F, a: 0, moving: false } : { N, friction: fmax, a: (F - fmax) / m, moving: true };
}
/** Velocities after a 1D collision; e = 1 elastic, e = 0 perfectly inelastic. */
export function collide(m1: number, v1: number, m2: number, v2: number, e: number) {
  const M = m1 + m2;
  return { v1: ((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / M, v2: ((m2 - e * m1) * v2 + (1 + e) * m1 * v1) / M };
}
export const momentum = (m: number, v: number) => m * v;
export const kinetic = (m: number, v: number) => 0.5 * m * v * v;
export const torque = (F: number, r: number, angleDeg = 90) => F * r * Math.sin(rad(angleDeg));
export const inertia = {
  point: (m: number, r: number) => m * r * r,
  disc: (M: number, R: number) => 0.5 * M * R * R,
  sphere: (M: number, R: number) => 0.4 * M * R * R,
  ring: (M: number, R: number) => M * R * R,
  rodCentre: (M: number, L: number) => (M * L * L) / 12,
};
/** Net torque (right minus left) of two weights on a seesaw, N·m. Positive tips right. */
export const seesawTorque = (mLeft: number, dLeft: number, mRight: number, dRight: number, g = 10) => (mRight * dRight - mLeft * dLeft) * g;

/* ---------- Fluida ---------- */
export const hydrostatic = (rho: number, h: number, g = 10) => rho * g * h;
export const buoyancy = (rhoFluid: number, volume: number, g = 10) => rhoFluid * g * volume;
export const floatFraction = (rhoObject: number, rhoFluid: number) => Math.min(1, rhoObject / rhoFluid);
export const pascalForce = (F1: number, A1: number, A2: number) => (F1 * A2) / A1;
export const continuity = (A1: number, v1: number, A2: number) => (A1 * v1) / A2;
/** P1 - P2 for a horizontal pipe. */
export const bernoulliDrop = (rho: number, v1: number, v2: number) => 0.5 * rho * (v2 * v2 - v1 * v1);
export const torricelli = (h: number, g = 10) => Math.sqrt(2 * g * h);

/* ---------- Gelombang: bunyi dan cahaya ---------- */
export const wavelength = (v: number, f: number) => v / f;
export const openPipe = (n: number, v: number, L: number) => (n * v) / (2 * L);
export const closedPipe = (n: number, v: number, L: number) => ((2 * n - 1) * v) / (4 * L);
export const intensity = (P: number, r: number) => P / (4 * Math.PI * r * r);
export const decibel = (I: number) => 10 * Math.log10(I / 1e-12);
export const decibelOfN = (db: number, n: number) => db + 10 * Math.log10(n);
/** Refraction angle in degrees, or null for total internal reflection. */
export function snell(n1: number, n2: number, thetaDeg: number) {
  const s = (n1 / n2) * Math.sin(rad(thetaDeg));
  return Math.abs(s) > 1 ? null : deg(Math.asin(s));
}
export const criticalAngle = (n1: number, n2: number) => (n1 > n2 ? deg(Math.asin(n2 / n1)) : null);
/** Thin lens or mirror: image distance s' from 1/f = 1/s + 1/s' (f > 0 converging). Infinity when s = f. */
export const imageDistance = (f: number, s: number) => (s === f ? Infinity : (f * s) / (s - f));
export const lensPower = (fCm: number) => 100 / fCm;
export const loupeMagnification = (fCm: number) => 25 / fCm + 1;

/* ---------- Kalor dan termodinamika ---------- */
export const WATER = { cIce: 2100, cWater: 4200, cSteam: 2000, Lf: 336000, Lv: 2260000 };
export type Phase = "es" | "melebur" | "air" | "mendidih" | "uap";
/** Temperature (°C) and phase of m kg of water that started as ice at T0 (<= 0) after absorbing Q joules. */
export function heatWater(m: number, T0: number, Q: number): { T: number; phase: Phase } {
  const { cIce, cWater, cSteam, Lf, Lv } = WATER;
  const q1 = m * cIce * (0 - T0);
  if (Q <= q1) return { T: T0 + Q / (m * cIce), phase: "es" };
  Q -= q1;
  if (Q <= m * Lf) return { T: 0, phase: "melebur" };
  Q -= m * Lf;
  if (Q <= m * cWater * 100) return { T: Q / (m * cWater), phase: "air" };
  Q -= m * cWater * 100;
  if (Q <= m * Lv) return { T: 100, phase: "mendidih" };
  Q -= m * Lv;
  return { T: 100 + Q / (m * cSteam), phase: "uap" };
}
export const mixTemperature = (m1: number, c1: number, T1: number, m2: number, c2: number, T2: number) => (m1 * c1 * T1 + m2 * c2 * T2) / (m1 * c1 + m2 * c2);
export const expansion = (L0: number, alpha: number, dT: number) => L0 * alpha * dT;
export const conduction = (k: number, A: number, dT: number, L: number) => (k * A * dT) / L;
/** One-layer greenhouse toy model: eps = fraction of Earth's infrared absorbed by the atmosphere. */
export const surfaceTemperature = (eps: number, Te = 255) => Te * Math.pow(2 / (2 - eps), 0.25);

export const gasPressure = (n: number, T: number, V: number) => (n * R_GAS * T) / V;
export const combinedGas = (P1: number, V1: number, T1: number, V2: number, T2: number) => (P1 * V1 * T2) / (T1 * V2);

export type Process = "isobarik" | "isokhorik" | "isotermal" | "adiabatik";
const GAMMA = 5 / 3; // monoatomic ideal gas
/** From state (P1, V1) to the end state set by x: final volume (isobarik, isotermal, adiabatik) or final pressure (isokhorik). */
export function thermoProcess(kind: Process, P1: number, V1: number, x: number) {
  let P2 = P1, V2 = V1, W = 0, dU = 0, Q = 0;
  if (kind === "isobarik") { V2 = x; W = P1 * (V2 - V1); dU = 1.5 * P1 * (V2 - V1); Q = dU + W; }
  else if (kind === "isokhorik") { P2 = x; dU = 1.5 * V1 * (P2 - P1); Q = dU; }
  else if (kind === "isotermal") { V2 = x; P2 = (P1 * V1) / V2; W = P1 * V1 * Math.log(V2 / V1); Q = W; }
  else { V2 = x; P2 = P1 * Math.pow(V1 / V2, GAMMA); W = (P1 * V1 - P2 * V2) / (GAMMA - 1); dU = -W; }
  const points: [number, number][] = [];
  for (let i = 0; i <= 40; i++) {
    const f = i / 40;
    if (kind === "isobarik") points.push([V1 + (V2 - V1) * f, P1]);
    else if (kind === "isokhorik") points.push([V1, P1 + (P2 - P1) * f]);
    else { const V = V1 + (V2 - V1) * f; points.push([V, kind === "isotermal" ? (P1 * V1) / V : P1 * Math.pow(V1 / V, GAMMA)]); }
  }
  return { P2, V2, W, dU, Q, points };
}
export const carnotEfficiency = (Th: number, Tc: number) => 1 - Tc / Th;
export const engineEfficiency = (Qh: number, Qc: number) => 1 - Qc / Qh;

/* ---------- Kelistrikan ---------- */
/** Positive = repulsive. */
export const coulomb = (q1: number, q2: number, r: number) => (K_COULOMB * q1 * q2) / (r * r);
export const electricField = (Q: number, r: number) => (K_COULOMB * Q) / (r * r);
export const electricPotential = (Q: number, r: number) => (K_COULOMB * Q) / r;
/** Field (positive = pointing from q1 towards q2) and potential at the midpoint of two charges r apart. */
export const midpoint = (q1: number, q2: number, r: number) => ({ E: (4 * K_COULOMB * (q1 - q2)) / (r * r), V: (2 * K_COULOMB * (q1 + q2)) / r });
export const seriesR = (...r: number[]) => r.reduce((a, b) => a + b, 0);
export const parallelR = (...r: number[]) => 1 / r.reduce((a, b) => a + 1 / b, 0);
export function twoResistors(V: number, R1: number, R2: number, mode: "seri" | "paralel") {
  if (mode === "seri") { const Req = R1 + R2, I = V / Req; return { Req, I, I1: I, I2: I, V1: I * R1, V2: I * R2, P1: I * I * R1, P2: I * I * R2, P: V * I }; }
  const Req = parallelR(R1, R2), I1 = V / R1, I2 = V / R2;
  return { Req, I: V / Req, I1, I2, V1: V, V2: V, P1: V * I1, P2: V * I2, P: V * (I1 + I2) };
}
export const terminalVoltage = (emf: number, r: number, R: number) => emf - (emf / (R + r)) * r;