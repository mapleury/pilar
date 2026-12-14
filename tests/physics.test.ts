import { test } from "node:test";
import assert from "node:assert/strict";
import { beltOmega, circular, glbbPosition, glbbVelocity, linearKind, projectile, projectileAt, stopTime, stoppingDistance, sweptAngle } from "../lib/physics";

const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("GLBB worked example: v0 = 10, a = 2, t = 5 gives 20 m/s and 75 m", () => {
  assert.equal(glbbVelocity(10, 2, 5), 20);
  assert.equal(glbbPosition(10, 2, 5), 75);
  close(20 ** 2, 10 ** 2 + 2 * 2 * 75); // v² = v0² + 2as agrees
});

test("braking: 20 m/s with deceleration 5 stops after 4 s and 40 m", () => {
  assert.equal(stopTime(20, -5), 4);
  assert.equal(stoppingDistance(20, 5), 40);
  assert.equal(glbbPosition(20, -5, 4), 40);
  assert.equal(stopTime(20, 5), null);
  assert.equal(stopTime(20, 0), null);
});

test("kind of motion", () => {
  assert.equal(linearKind(5, 0), "GLB");
  assert.equal(linearKind(5, 2), "GLBB dipercepat");
  assert.equal(linearKind(5, -2), "GLBB diperlambat");
  assert.equal(linearKind(0, 3), "GLBB dipercepat");
});

test("free fall from 45 m: 3 s and 30 m/s", () => {
  close(Math.sqrt((2 * 45) / 10), 3);
  assert.equal(glbbVelocity(0, 10, 3), 30);
  assert.equal(glbbPosition(0, 10, 3), 45);
});

test("projectile worked example: 20 m/s at 30°", () => {
  const p = projectile(20, 30);
  close(p.vy0, 10);
  close(p.flightTime, 2);
  close(p.maxHeight, 5);
  close(p.range, 20 * Math.cos(Math.PI / 6) * 2);
  assert.ok(Math.abs(p.range - 34.64) < 0.01);
});

test("projectile quiz values: 40 m/s at 30° peaks at 20 m", () => {
  close(projectile(40, 30).maxHeight, 20);
});

test("45° gives the longest range and complementary angles share a range", () => {
  const r = (deg: number) => projectile(30, deg).range;
  assert.ok(r(45) > r(30) && r(45) > r(60) && r(45) > r(80));
  close(r(30), r(60), 1e-6);
  close(r(20), r(70), 1e-6);
  close(r(45), (30 * 30) / 10, 1e-9);
});

test("projectile lands at y = 0 after the flight time and is highest halfway", () => {
  const p = projectile(25, 53);
  close(projectileAt(25, 53, p.flightTime).y, 0, 1e-9);
  close(projectileAt(25, 53, p.flightTime / 2).y, p.maxHeight, 1e-9);
  close(projectileAt(25, 53, p.flightTime / 2).vy, 0, 1e-9);
  close(projectileAt(25, 53, p.flightTime).x, p.range, 1e-9);
});

test("GMB worked example: R = 0.5 m, 120 rpm", () => {
  const c = circular(0.5, 0.5);
  close(c.f, 2);
  close(c.omega, 4 * Math.PI);
  close(c.v, 2 * Math.PI);
  close(c.aCentripetal, 8 * Math.PI ** 2);
  close(c.aCentripetal, c.v ** 2 / 0.5); // aₛ = v²/R agrees with ω²R
});

test("GMB quiz values", () => {
  close(circular(2, 4).v, Math.PI);          // v = 2πR/T
  close(circular(2, 4).omega, Math.PI / 2);
  close(2 * 3 ** 2 / 0.5, 36);               // Fₛ = m v² / R
  close(beltOmega(40, 10, 20), 20);          // belt: equal edge speed
  close(circular(1, 2).aCentripetal * 4, circular(1, 1).aCentripetal); // T halved, aₛ × 4
});

test("swept angle is one full turn after one period", () => {
  close(sweptAngle(4, 4), 2 * Math.PI);
  close(sweptAngle(4, 1), Math.PI / 2);
});