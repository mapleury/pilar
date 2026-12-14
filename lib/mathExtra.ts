/** Small pure helpers for the Matematika topics added after the first release: fractions, inequalities, counting and frequency tables. */

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export function simplify(n: number, d: number): [number, number] {
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
}
export const addFractions = (a: number, b: number, c: number, d: number): [number, number] => simplify(a * d + c * b, b * d);
export const multiplyFractions = (a: number, b: number, c: number, d: number): [number, number] => simplify(a * c, b * d);

export type Op = "<" | "≤" | ">" | "≥";
const flipped: Record<Op, Op> = { "<": ">", "≤": "≥", ">": "<", "≥": "≤" };

/** Solves a·x + b (op) c for x. Dividing by a negative a flips the sign. */
export function solveInequality(a: number, b: number, c: number, op: Op): { op: Op; boundary: number; closed: boolean; right: boolean } {
  if (a === 0) throw new Error("a must not be 0");
  const result = a < 0 ? flipped[op] : op;
  return { op: result, boundary: (c - b) / a, closed: result === "≤" || result === "≥", right: result === ">" || result === "≥" };
}

export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) return NaN;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
export const permutation = (n: number, r: number) => (r < 0 || r > n ? 0 : factorial(n) / factorial(n - r));
export const combination = (n: number, r: number) => (r < 0 || r > n ? 0 : Math.round(factorial(n) / (factorial(r) * factorial(n - r))));

/** Counts data into `count` classes of equal `width`, starting at `start`. Values outside the range are ignored. */
export function frequencyTable(data: number[], start: number, width: number, count: number): { label: string; f: number }[] {
  return Array.from({ length: count }, (_, i) => {
    const lo = start + i * width, hi = lo + width - 1;
    return { label: `${lo}–${hi}`, f: data.filter((v) => v >= lo && v <= hi).length };
  });
}