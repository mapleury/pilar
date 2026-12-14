/** Kinematics helpers shared by the 3D scenes and the tests. SI units; g = 10 m/s² as taught in SMA. */
export const G = 10;
const rad = (deg: number) => (deg * Math.PI) / 180;

/* ---------- Gerak lurus (GLB dan GLBB) ---------- */
export const glbbVelocity = (v0: number, a: number, t: number) => v0 + a * t;
export const glbbPosition = (v0: number, a: number, t: number) => v0 * t + 0.5 * a * t * t;
/** Time at which v = 0, or null when the body never stops (a = 0 or a pushes the same way as v0). */
export const stopTime = (v0: number, a: number) => (a !== 0 && v0 !== 0 && Math.sign(a) !== Math.sign(v0) ? -v0 / a : null);
/** Distance covered from v0 until it stops, v² = v0² + 2as with v = 0. */
export const stoppingDistance = (v0: number, a: number) => (a === 0 ? Infinity : (v0 * v0) / (2 * Math.abs(a)));
export type LinearKind = "GLB" | "GLBB dipercepat" | "GLBB diperlambat";
export const linearKind = (v0: number, a: number): LinearKind => (a === 0 ? "GLB" : v0 !== 0 && Math.sign(a) !== Math.sign(v0) ? "GLBB diperlambat" : "GLBB dipercepat");

/* ---------- Gerak parabola ---------- */
export interface Projectile { vx: number; vy0: number; flightTime: number; maxHeight: number; range: number }
export function projectile(v0: number, deg: number, g = G): Projectile {
  const vx = v0 * Math.cos(rad(deg));
  const vy0 = v0 * Math.sin(rad(deg));
  return { vx, vy0, flightTime: (2 * vy0) / g, maxHeight: (vy0 * vy0) / (2 * g), range: vx * ((2 * vy0) / g) };
}
/** Position and velocity at time t, launched and landing at the same height. */
export function projectileAt(v0: number, deg: number, t: number, g = G) {
  const { vx, vy0 } = projectile(v0, deg, g);
  return { x: vx * t, y: vy0 * t - 0.5 * g * t * t, vx, vy: vy0 - g * t };
}

/* ---------- Gerak melingkar beraturan ---------- */
export interface Circular { f: number; omega: number; v: number; aCentripetal: number }
/** From radius (m) and period (s): frequency, angular speed, linear speed, centripetal acceleration. */
export function circular(radius: number, period: number): Circular {
  const omega = (2 * Math.PI) / period;
  return { f: 1 / period, omega, v: omega * radius, aCentripetal: omega * omega * radius };
}
/** Angle swept after t seconds, in radians (not wrapped). */
export const sweptAngle = (period: number, t: number) => ((2 * Math.PI) / period) * t;
/** Angular speed of the second wheel when two wheels share a belt (equal edge speed). */
export const beltOmega = (omegaA: number, radiusA: number, radiusB: number) => (omegaA * radiusA) / radiusB;