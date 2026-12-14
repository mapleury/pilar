import { test } from "node:test";
import assert from "node:assert/strict";
import * as P from "../lib/physicsMore";

const close = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps * Math.max(1, Math.abs(b)), `${a} vs ${b}`);

test("pengukuran", () => {
  close(P.vernierReading(23, 6), 23.6);
  close(P.vernierReading(42, 7), 42.7);
  close(P.micrometerReading(5.5, 28), 5.78);
  close(12.5 * 3.2, 40);
});

test("dinamika: Newton", () => {
  const b = P.pulledBlock(30, 4, 0.5);
  close(b.N, 40); close(b.friction, 20); close(b.a, 2.5); assert.ok(b.moving);
  close((20 - 5) / 5, 3);
  const s = P.pulledBlock(6, 2, 0.4);
  assert.equal(s.moving, false); close(s.friction, 6);
  close(20 / 5, 4); close(2 * (20 / (3 + 2)), 8);          // contact force quiz
  close(60 * (10 + 2), 720); close(60 * (10 - 2), 480);     // lift
});

test("dinamika: momentum and impulse", () => {
  close(P.momentum(3, 4), 12);
  close(0.5 * (20 + 10), 15);
  close(200 * 0.05, 10);
  const c = P.collide(2, 6, 4, 0, 0);
  close(c.v1, 2); close(c.v2, 2);
  close(P.kinetic(2, 6) - P.kinetic(6, 2), 24);
  close(P.collide(1000, 20, 1000, 10, 0).v1, 15);
  const el = P.collide(1, 3, 1, 0, 1);
  close(el.v1, 0); close(el.v2, 3);                         // equal masses swap velocities
  const e1 = P.collide(2, 5, 3, -1, 1);
  close(2 * 5 + 3 * -1, 2 * e1.v1 + 3 * e1.v2);             // momentum conserved
  close(P.kinetic(2, 5) + P.kinetic(3, -1), P.kinetic(2, e1.v1) + P.kinetic(3, e1.v2)); // energy conserved when e = 1
});

test("dinamika: rotasi", () => {
  close(P.torque(20, 0.25), 5);
  close(P.inertia.point(2, 1) * 2, 4);
  close(P.inertia.disc(4, 0.5), 0.5);
  close(2 / P.inertia.disc(4, 0.5), 4);
  close(P.seesawTorque(30, 2, 40, 1.5), 0);
  close(30 * 2 / 40, 1.5);
});

test("fluida", () => {
  close(P.hydrostatic(1000, 5), 50000);
  close(P.hydrostatic(1000, 2), 20000);
  close(P.pascalForce(50, 10, 200), 1000);
  close(P.buoyancy(1000, 4e-4), 4);
  close(P.floatFraction(600, 1000), 0.6);
  close(P.floatFraction(800, 1000), 0.8);
  const Fa = 30 - 20, V = Fa / (1000 * 10), m = 3;
  close(m / V, 3000);
  close(P.continuity(8, 1, 2), 4);
  close(P.continuity(20, 2, 10), 4); close(P.bernoulliDrop(1000, 2, 4), 6000);
  close(P.bernoulliDrop(1000, 2, 6), 16000);
  close(0.5 * 1000 * (6 - 2) ** 2, 8000);
  close(P.torricelli(1.8), 6);
  close(Math.sqrt(10 * 1.8), 4.2426, 1e-3);
  close(P.continuity(4, 1, 1), 4);                           // area / 4 => speed x4
});

test("bunyi", () => {
  close(P.wavelength(340, 680), 0.5);
  close(P.openPipe(1, 340, 0.85), 200);
  close(P.closedPipe(1, 340, 0.85), 100);
  close(P.closedPipe(2, 340, 1) / P.closedPipe(1, 340, 1), 3);
  close(P.closedPipe(3, 340, 1) / P.closedPipe(1, 340, 1), 5);
  const I = P.intensity(4 * Math.PI * 1e-4, 10);
  close(I, 1e-6); close(P.decibel(I), 60);
  close(P.decibel(1e-6), 60);
  close(P.intensity(1, 3) / P.intensity(1, 1), 1 / 9);
  close(P.decibelOfN(60, 10), 70);
});

test("cahaya", () => {
  close(Math.sin((30 * Math.PI) / 180) / 1.5, 1 / 3);
  close(P.imageDistance(10, 20), 20);
  close(P.imageDistance(10, 30), 15);
  close(P.imageDistance(20, 30), 60);                       // concave mirror, R = 40
  close(-P.imageDistance(20, 30) / 30, -2);                 // magnification 2, inverted
  assert.ok(P.imageDistance(-10, 20) < 0);                  // diverging: virtual image
  close(P.lensPower(-100), -1);
  close(P.criticalAngle(1.5, 1)!, 41.81, 1e-3);
  assert.equal(P.snell(1.5, 1, 60), null);
  close(P.snell(1, 1.5, 30)!, 19.47, 1e-3);
  close(P.loupeMagnification(5), 6);
});

test("kalor", () => {
  close(2 * 4200 * 50, 420000);
  close(P.mixTemperature(0.2, 4200, 80, 0.3, 4200, 20), 44);
  close(P.expansion(2, 1.2e-5, 50), 1.2e-3);
  close(P.conduction(0.8, 10, 10, 0.2), 400);
  const a = P.heatWater(0.5, -10, 220500);
  close(a.T, 20); assert.equal(a.phase, "air");
  assert.equal(P.heatWater(1, -10, 100000).phase, "melebur");
  close(P.heatWater(1, -10, 21000 + 336000 + 420000).T, 100);
  assert.equal(P.heatWater(1, -10, 21000 + 336000 + 420000 + 1e6).phase, "mendidih");
  // ice 0.1 kg at 0 °C into 0.5 kg water at 40 °C: ice melts fully, then equal-temperature mixing
  const qAvail = 0.5 * 4200 * 40, qMelt = 0.1 * 336000;
  assert.ok(qAvail > qMelt);
  close((qAvail - qMelt) / (0.6 * 4200), 20);
  close((0.5 * 40) / 0.6, 33.3333, 1e-4);
});

test("pemanasan global toy model", () => {
  close(P.surfaceTemperature(0.78), 288.54, 1e-3);
  close(P.surfaceTemperature(0.82), 290.96, 1e-3);
  close(P.surfaceTemperature(0.82) - P.surfaceTemperature(0.78), 2.42, 1e-2);
  close(P.surfaceTemperature(0), 255);
});

test("gas ideal", () => {
  close(P.combinedGas(1e5, 2, 300, 2, 450), 1.5e5);
  close(2 * 4 / 1, 8);                                      // Boyle 2 atm, 4 L -> 1 L
  close(1 * 600 / 300, 2);
  close(2 * (1 / 0.5) * (270 / 300), 3.6);
  close(P.gasPressure(1, 300, 0.0249), 1.0017e5, 1e-3);
});

test("termodinamika", () => {
  const a = P.thermoProcess("isobarik", 2e5, 2e-3, 5e-3);
  close(a.W, 600); close(a.dU, 900); close(a.Q, 1500);
  close(P.thermoProcess("isobarik", 1.5e5, 2e-3, 6e-3).W, 600);
  const v = P.thermoProcess("isokhorik", 2e5, 2e-3, 4e5);
  close(v.W, 0); close(v.Q, v.dU);
  const t = P.thermoProcess("isotermal", 2e5, 2e-3, 4e-3);
  close(t.dU, 0); close(t.Q, t.W); close(t.P2, 1e5);
  const ad = P.thermoProcess("adiabatik", 2e5, 2e-3, 4e-3);
  close(ad.Q, 0); close(ad.W, -ad.dU); assert.ok(ad.W > 0 && ad.P2 < t.P2); // adiabat falls faster than isotherm
  close(500 - 200, 300);
  close(P.carnotEfficiency(600, 300), 0.5);
  close(P.engineEfficiency(800, 600), 0.25);
  close(800 - 600, 200);
});

test("listrik statis", () => {
  close(P.coulomb(4e-6, 9e-6, 0.3), 3.6);
  close(P.coulomb(2e-6, 3e-6, 0.3), 0.6);
  close(P.coulomb(1, 1, 2) / P.coulomb(1, 1, 1), 0.25);
  close(2e-6 * 5e4, 0.1);
  close(P.electricPotential(6e-9, 3), 18);
  close(P.electricField(6e-9, 3), 6);
  close(200 / 0.02, 10000);
  const m = P.midpoint(1e-6, -1e-6, 1);
  assert.ok(m.E > 0); close(m.V, 0);                        // +Q and -Q: field adds, potential cancels
  close(P.midpoint(1e-6, 1e-6, 1).E, 0);
});

test("arus searah", () => {
  close(2 * 5, 10); close(12 / 20, 0.6);
  close(P.parallelR(6, 3), 2); close(P.parallelR(4, 12), 3);
  const s = P.twoResistors(12, 4, 12, "seri"), p = P.twoResistors(12, 4, 12, "paralel");
  close(s.I, 0.75); close(s.P, 9); close(p.I, 4); close(p.P, 48);
  close(12 / (4 + P.parallelR(6, 3)), 2);
  close(12 / 13, 0.923, 1e-3);
  close(40 * 5 / 1000, 0.2);
  close(8 - 2, 6);
  close(P.terminalVoltage(12, 1, 5), 10);
  close(P.twoResistors(10, 2, 3, "seri").V1 + P.twoResistors(10, 2, 3, "seri").V2, 10);
});