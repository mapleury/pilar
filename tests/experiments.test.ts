import { test } from "node:test";
import assert from "node:assert/strict";
import * as E from "../lib/experiments";
import { bernoulliDrop, buoyancy, collide, continuity, coulomb, floatFraction, kinetic, pulledBlock, seesawTorque, twoResistors } from "../lib/physicsMore";

const groups = { newton: E.newtonPresets, momentum: E.momentumPresets, seesaw: E.seesawPresets, fluidStatic: E.fluidStaticPresets, fluidDynamic: E.fluidDynamicPresets, electric: E.electricStaticPresets, circuit: E.circuitPresets } as const;
const near = (a: number, b: number, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test("every simulation has 2–3 complete presets with unique ids", () => {
  const ids = new Set<string>();
  for (const [name, list] of Object.entries(groups)) {
    assert.ok(list.length >= 2 && list.length <= 3, `${name}: ${list.length} presets`);
    for (const p of list) {
      assert.ok(!ids.has(p.id)); ids.add(p.id);
      assert.ok(p.title && p.objective && p.expectedObservation, p.id);
      assert.ok(p.steps.length >= 2 && p.steps.length <= 3, `${p.id}: steps`);
      assert.ok(Object.keys(p.targetParams).length >= 3, p.id);
    }
  }
});

test("Newton presets: numbers in the text match the physics", () => {
  const [f, m, fr] = E.newtonPresets.map((p) => p.targetParams);
  near(pulledBlock(f.F, f.m, f.mu).a, 5); near(pulledBlock(2 * f.F, f.m, f.mu).a, 10);
  near(pulledBlock(m.F, m.m, m.mu).a, 20); near(pulledBlock(m.F, 2 * m.m, m.mu).a, 10);
  assert.equal(pulledBlock(fr.F, fr.m, fr.mu).moving, false);
  near(pulledBlock(35, fr.m, fr.mu).a, 1);
});

test("momentum presets: swap on elastic, 2 m/s and 12 J left when stuck together", () => {
  const [el, ine] = E.momentumPresets.map((p) => p.targetParams);
  const a = collide(el.m1, el.v1, el.m2, el.v2, 1); near(a.v1, 0); near(a.v2, 6);
  near(kinetic(3, 6), 54);
  const b = collide(ine.m1, ine.v1, ine.m2, ine.v2, 0); near(b.v1, 2); near(kinetic(6, 2), 12); near(kinetic(2, 6), 36);
});

test("seesaw presets: balanced, balanced, and unbalanced with fix at dR = 1", () => {
  const [a, b, c] = E.seesawPresets.map((p) => p.targetParams);
  near(seesawTorque(a.mL, a.dL, a.mR, a.dR), 0); near(seesawTorque(b.mL, b.dL, b.mR, b.dR), 0);
  assert.ok(seesawTorque(c.mL, c.dL, c.mR, c.dR) > 0);
  near((c.mL * c.dL) / c.mR, 1);
});

test("fluid presets", () => {
  const [fl, sk] = E.fluidStaticPresets.map((p) => p.targetParams); const V = 0.02;
  near(floatFraction(fl.ro, fl.rf), 0.6); near(buoyancy(fl.rf, V * 0.6), fl.ro * V * 10);
  assert.ok(sk.ro * V * 10 > buoyancy(sk.rf, V));
  const [c, b] = E.fluidDynamicPresets.map((p) => p.targetParams);
  near(continuity(Math.PI * c.r1 ** 2, c.v1, Math.PI * c.r2 ** 2), 8);
  const v2 = continuity(Math.PI * b.r1 ** 2, b.v1, Math.PI * b.r2 ** 2); near(v2, 4); near(bernoulliDrop(1000, b.v1, v2), 7500);
  near(bernoulliDrop(1000, 2, continuity(Math.PI * 16, 2, Math.PI * 4)), 30000);
});

test("electric and circuit presets", () => {
  const [c, s] = E.electricStaticPresets.map((p) => p.targetParams);
  near(coulomb(c.q1 * 1e-6, c.q2 * 1e-6, c.rc / 100), 8.1, 1e-9); near(coulomb(4e-6, 9e-6, 0.4), 2.025, 1e-9);
  near(coulomb(s.q1 * 1e-6, s.q2 * 1e-6, s.rc / 100), -2.5, 1e-9);
  const [se, pa, pw] = E.circuitPresets.map((p) => p.targetParams);
  const a = twoResistors(se.V, se.R1, se.R2, "seri"); near(a.Req, 16); near(a.I, 0.75); near(a.V1, 3); near(a.V2, 9);
  const b = twoResistors(pa.V, pa.R1, pa.R2, "paralel"); near(b.Req, 3); near(b.I1, 3); near(b.I2, 1);
  const d = twoResistors(pw.V, pw.R1, pw.R2, "seri"), e = twoResistors(pw.V, pw.R1, pw.R2, "paralel");
  near(d.P1, 0.72, 1e-9); near(d.P2, 6.48, 1e-9); near(e.P1, 72); near(e.P2, 8);
});
