import { test } from "node:test";
import assert from "node:assert/strict";
import { binomialPmf, logBase, mean, median, quadraticRoots, solveSystem } from "../lib/math";
import { subjects } from "../lib/data";

const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("binomial pmf sums to 1 and matches known values", () => {
  const pmf = binomialPmf(10, 0.3);
  close(pmf.reduce((a, b) => a + b, 0), 1);
  close(binomialPmf(3, 0.5)[0], 1 / 8);
  close(1 - binomialPmf(3, 0.5)[0], 7 / 8);
  close(pmf.reduce((s, p, k) => s + k * p, 0), 3);
});

test("mean and median", () => {
  close(mean([2, 3, 3, 4, 18]), 6);
  assert.equal(median([2, 3, 3, 4, 18]), 3);
  assert.equal(median([1, 2, 3, 4]), 2.5);
});

test("quadratic roots", () => {
  assert.deepEqual(quadraticRoots(1, -5, 6), [2, 3]);
  assert.deepEqual(quadraticRoots(1, -2, 1), [1]);
  assert.deepEqual(quadraticRoots(2, 3, 5), []);
});

test("systems of equations", () => {
  assert.deepEqual(solveSystem(1, 1, 2, -1), { kind: "point", x: 2, y: 3 });
  assert.deepEqual(solveSystem(2, 3, 2, -5), { kind: "parallel" });
  assert.deepEqual(solveSystem(2, 3, 2, 3), { kind: "same" });
});

test("logarithms", () => {
  close(logBase(2, 32), 5);
  close(logBase(10, 1000), 3);
  assert.ok(Number.isNaN(logBase(2, -1)));
  assert.ok(Number.isNaN(logBase(1, 5)));
});

test("content integrity", () => {
  for (const s of subjects) {
    assert.ok(s.topics.length > 0);
    for (const t of s.topics) assert.ok(t.explain.length && t.formulas.length && t.example.steps.length, `${s.id}/${t.title}`);
    for (const t of s.topics.keys()) assert.ok(s.questions.some((q) => q.topic === t), `${s.id} topic ${t} has no question`);
    for (const q of s.questions) {
      assert.equal(q.options.length, 4, q.prompt);
      assert.equal(q.why.length, 4, q.prompt);
      assert.ok(q.answer >= 0 && q.answer < 4, q.prompt);
      assert.ok(q.topic >= 0 && q.topic < s.topics.length, q.prompt);
      assert.equal(new Set(q.options).size, 4, `duplicate options: ${q.prompt}`);
      assert.ok(q.why[q.answer].startsWith("Benar"), `answer explanation: ${q.prompt}`);
    }
  }
});
