/** Arithmetic and geometric sequences. Pure helpers shared by the 3D scene and the tests. */

export const arithmeticTerm = (a: number, d: number, n: number) => a + (n - 1) * d;
export const arithmeticSum = (a: number, d: number, n: number) => (n * (2 * a + (n - 1) * d)) / 2;

export const geometricTerm = (a: number, r: number, n: number) => a * r ** (n - 1);
export const geometricSum = (a: number, r: number, n: number) => (r === 1 ? a * n : (a * (r ** n - 1)) / (r - 1));