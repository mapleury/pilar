import { test } from "node:test";
import assert from "node:assert/strict";
import { subjects } from "../lib/data";
import { CHEM_SCENES, CPK, RADIUS, angleAt, hydrocarbon, moleculeById, molecules } from "../lib/molecules";

const near = (a: number, b: number, tol = 0.05) => assert.ok(Math.abs(a - b) <= tol, `${a.toFixed(3)} is not within ${tol} of ${b}`);

test("every molecule's measured bond angle matches its VSEPR shape", () => {
  const expected: Record<string, number> = { co2: 180, bf3: 120, ch4: 109.47, h2o: 104.5, nh3: 107, c2h4: 117, c2h2: 180 };
  for (const [id, deg] of Object.entries(expected)) {
    const m = moleculeById(id);
    const [a, c, b] = m.angle!.at;
    near(angleAt(m, a, c, b), deg, 0.1);
    near(m.angle!.deg, deg, 0.1);
  }
});

test("all ligands of a central atom are equivalent (same angle between every pair)", () => {
  for (const id of ["bf3", "ch4", "nh3"]) {
    const m = moleculeById(id), n = m.atoms.length;
    const angles: number[] = [];
    for (let i = 1; i < n; i++) for (let j = i + 1; j < n; j++) angles.push(angleAt(m, i, 0, j));
    angles.forEach((a) => near(a, angles[0], 0.01));
  }
});

test("lone pairs squeeze the angle: CH4 > NH3 > H2O", () => {
  const a = (id: string) => moleculeById(id).angle!.deg;
  assert.ok(a("ch4") > a("nh3") && a("nh3") > a("h2o"));
  assert.deepEqual(["ch4", "nh3", "h2o"].map((id) => moleculeById(id).lonePairs), [0, 1, 2]);
});

test("bond orders: CO2 double, N2 triple, O2 double, C2H2 triple, C2H4 double", () => {
  const order = (id: string) => Math.max(...moleculeById(id).bonds.map((b) => b.order));
  assert.deepEqual(["co2", "n2", "o2", "c2h2", "c2h4"].map(order), [2, 3, 2, 3, 2]);
});

test("every atom satisfies its valence", () => {
  const val = { H: 1, C: 4, N: 3, O: 2, F: 1, Cl: 1, B: 3 } as const;
  for (const m of [...molecules, hydrocarbon(4, 1), hydrocarbon(3, 2), hydrocarbon(4, 3)]) {
    if (["o2", "n2", "h2", "hcl"].includes(m.id)) { assert.ok(m.bonds.length === 1); continue; }
    m.atoms.forEach((a, i) => {
      const used = m.bonds.filter((b) => b.a === i || b.b === i).reduce((s, b) => s + b.order, 0);
      assert.equal(used, val[a.el], `${m.formula} atom ${i} (${a.el})`);
    });
  }
});

test("hydrocarbons: H count follows CnH2n+2 / CnH2n / CnH2n-2 and the geometry is hybridised correctly", () => {
  for (let n = 1; n <= 6; n++) {
    const H = (o: 1 | 2 | 3) => hydrocarbon(n, o).atoms.filter((a) => a.el === "H").length;
    assert.equal(H(1), 2 * n + 2);
    if (n >= 2) { assert.equal(H(2), 2 * n); assert.equal(H(3), 2 * n - 2); }
  }
  const propane = hydrocarbon(3, 1);
  near(angleAt(propane, 0, 1, 2), 109.47, 0.05);          // C–C–C tetrahedral
  const hOn = (m: ReturnType<typeof hydrocarbon>, c: number) => m.bonds.filter((b) => b.a === c && m.atoms[b.b].el === "H").map((b) => b.b);
  const [h1, h2] = hOn(propane, 1);
  near(angleAt(propane, h1, 1, h2), 109.47, 0.05);        // H–C–H tetrahedral
  near(angleAt(hydrocarbon(3, 2), 0, 1, 2), 120, 0.05);   // propene: C=C–C planar
  near(angleAt(hydrocarbon(3, 3), 0, 1, 2), 180, 0.05);   // propuna: C≡C–C linear
  assert.equal(hydrocarbon(2, 2).formula, "C₂H₄");
  assert.equal(hydrocarbon(4, 1).name, "Butana");
  assert.equal(hydrocarbon(3, 3).name, "Propuna");
});

test("hydrocarbon bond lengths follow bond order (single > double > triple)", () => {
  const cc = (o: 1 | 2 | 3) => { const m = hydrocarbon(2, o), [a, b] = [m.atoms[0].p, m.atoms[1].p]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); };
  assert.ok(cc(1) > cc(2) && cc(2) > cc(3));
});

test("CPK colours and relative radii", () => {
  assert.equal(CPK.H, "#FFFFFF"); assert.equal(CPK.C, "#333333"); assert.equal(CPK.N, "#3050F8"); assert.equal(CPK.O, "#FF0D0D");
  assert.ok(RADIUS.H < RADIUS.F && RADIUS.F < RADIUS.O && RADIUS.O < RADIUS.N && RADIUS.N < RADIUS.C && RADIUS.C < RADIUS.Cl);
});

test("every Kimia topic has a real 3D scene and every molecule it names exists", () => {
  const chem = subjects.find((s) => s.id === "chemistry")!;
  assert.deepEqual(CHEM_SCENES.map((s) => s.topic), chem.topics.map((_, i) => i));
  for (const s of CHEM_SCENES) {
    assert.ok(s.scene.length > 10);
    for (const id of s.molecules) if (id !== "hc-n-order") moleculeById(id);
  }
});
