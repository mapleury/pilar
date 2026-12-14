/** Pure math helpers shared by the 3D scenes and the tests. */

export function binomialPmf(n: number, p: number): number[] {
  const out: number[] = [];
  for (let k = 0; k <= n; k++) {
    let c = 1;
    for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
    out.push(c * p ** k * (1 - p) ** (n - k));
  }
  return out;
}

export const mean = (d: number[]) => d.reduce((a, b) => a + b, 0) / d.length;

export function median(d: number[]) {
  const s = [...d].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

/** Quadratic roots, sorted ascending. Empty when the discriminant is negative. */
export function quadraticRoots(a: number, b: number, c: number): number[] {
  const disc = b * b - 4 * a * c;
  if (disc < 0) return [];
  if (disc === 0) return [-b / (2 * a)];
  const r = Math.sqrt(disc);
  return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((x, y) => x - y);
}

export type SystemSolution =
  | { kind: "point"; x: number; y: number }
  | { kind: "parallel" }
  | { kind: "same" };

/** Intersection of y = m1 x + b1 and y = m2 x + b2. */
export function solveSystem(m1: number, b1: number, m2: number, b2: number): SystemSolution {
  if (Math.abs(m1 - m2) < 1e-9) return Math.abs(b1 - b2) < 1e-9 ? { kind: "same" } : { kind: "parallel" };
  const x = (b2 - b1) / (m1 - m2);
  return { kind: "point", x, y: m1 * x + b1 };
}

/** log_base(x), or NaN when undefined. */
export const logBase = (base: number, x: number) => (base > 0 && base !== 1 && x > 0 ? Math.log(x) / Math.log(base) : NaN);
