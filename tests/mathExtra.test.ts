import { test } from "node:test";
import assert from "node:assert/strict";
import { addFractions, combination, factorial, frequencyTable, gcd, multiplyFractions, permutation, simplify, solveInequality } from "../lib/mathExtra";

test("gcd and simplify", () => {
  assert.equal(gcd(12, 18), 6);
  assert.deepEqual(simplify(12, 18), [2, 3]);
  assert.deepEqual(simplify(0, 5), [0, 1]);
});

test("fractions", () => {
  assert.deepEqual(addFractions(1, 2, 1, 3), [5, 6]);
  assert.deepEqual(addFractions(2, 3, 3, 4), [17, 12]);
  assert.deepEqual(multiplyFractions(2, 3, 3, 4), [1, 2]);
});

test("inequalities flip the sign only for a negative coefficient", () => {
  assert.deepEqual(solveInequality(2, 3, 11, "<"), { op: "<", boundary: 4, closed: false, right: false });
  assert.deepEqual(solveInequality(-2, 4, 10, "≤"), { op: "≥", boundary: -3, closed: true, right: true });
  assert.deepEqual(solveInequality(-3, 5, 11, "<"), { op: ">", boundary: -2, closed: false, right: true });
  assert.throws(() => solveInequality(0, 1, 2, "<"));
});

test("counting", () => {
  assert.equal(factorial(5), 120);
  assert.equal(permutation(5, 2), 20);
  assert.equal(combination(5, 2), 10);
  assert.equal(combination(8, 6), combination(8, 2));
  assert.equal(combination(4, 2) * combination(3, 1), 18);
  assert.equal(combination(3, 5), 0);
});

test("frequency table puts every value in exactly one class", () => {
  const data = [55, 62, 67, 70, 95, 99];
  const table = frequencyTable(data, 50, 10, 5);
  assert.equal(table.reduce((n, c) => n + c.f, 0), data.length);
  assert.deepEqual(table.map((c) => c.f), [1, 2, 1, 0, 2]);
  assert.equal(frequencyTable(data, 50, 5, 10).reduce((n, c) => n + c.f, 0), data.length);
});