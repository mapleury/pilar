/**
 * Molecules for the Kimia 3D scenes. Coordinates are built from real bond lengths (Å) and VSEPR angles,
 * so the picture is the geometry, not an arbitrary layout. tests/molecules.test.ts measures every angle.
 */
export type V3 = [number, number, number];
export type El = "H" | "C" | "N" | "O" | "F" | "B" | "Cl";

/** CPK colours: H white, C dark grey, N blue, O red, F light green, Cl green, B salmon. */
export const CPK: Record<El, string> = { H: "#FFFFFF", C: "#333333", N: "#3050F8", O: "#FF0D0D", F: "#90E050", Cl: "#1FF01F", B: "#FFB5B5" };
/** Drawn sphere radii (scene units): H smallest, C > N > O > F by covalent radius, Cl largest. */
export const RADIUS: Record<El, number> = { H: 0.26, C: 0.42, N: 0.4, O: 0.38, F: 0.36, B: 0.43, Cl: 0.52 };
export const SCALE = 1.8; // scene units per ångström

export interface Atom { el: El; p: V3 }
export interface Bond { a: number; b: number; order: 1 | 2 | 3 }
export interface Molecule {
  id: string; formula: string; name: string; shape: string;
  angle?: { deg: number; at: [number, number, number] }; // ideal bond angle and the atom triple (end, centre, end) that shows it
  lonePairs: number; // lone pairs on the central atom
  atoms: Atom[]; bonds: Bond[];
}

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a: V3) => Math.sqrt(dot(a, a));
const unit = (a: V3): V3 => mul(a, 1 / len(a));

/** Angle in degrees at atom `c` between atoms `a` and `b`. */
export function angleAt(m: Molecule, a: number, c: number, b: number): number {
  const u = unit(sub(m.atoms[a].p, m.atoms[c].p)), v = unit(sub(m.atoms[b].p, m.atoms[c].p));
  return deg(Math.acos(Math.max(-1, Math.min(1, dot(u, v)))));
}

const atom = (el: El, p: V3): Atom => ({ el, p: mul(p, SCALE) });
const TETRA = Math.acos(-1 / 3) * 180 / Math.PI; // 109.4712°

/** A central atom with ligands at the given unit directions and bond length. */
function centred(id: string, formula: string, name: string, shape: string, centre: El, ligand: El, dirs: V3[], L: number, order: 1 | 2 | 3, ideal: number, lonePairs: number): Molecule {
  return {
    id, formula, name, shape, lonePairs, angle: { deg: ideal, at: [1, 0, 2] },
    atoms: [atom(centre, [0, 0, 0]), ...dirs.map((d) => atom(ligand, mul(unit(d), L)))],
    bonds: dirs.map((_, i) => ({ a: 0, b: i + 1, order })),
  };
}

const nh3Beta = Math.acos(Math.sqrt((Math.cos(rad(107)) + 0.5) / 1.5)); // H–N–H = 107°
const pyramid = [0, 120, 240].map((az): V3 => [Math.sin(nh3Beta) * Math.cos(rad(az)), -Math.cos(nh3Beta), Math.sin(nh3Beta) * Math.sin(rad(az))]);
const halfWater = rad(104.5 / 2);

const diatomic = (id: string, formula: string, name: string, a: El, b: El, L: number, order: 1 | 2 | 3): Molecule => ({
  id, formula, name, shape: "linear (diatomik)", lonePairs: 0,
  atoms: [atom(a, [-L / 2, 0, 0]), atom(b, [L / 2, 0, 0])], bonds: [{ a: 0, b: 1, order }],
});

const c2h4 = (): Molecule => {
  const h = (sx: number, sy: number): V3 => [sx * (0.67 + 1.09 * Math.cos(rad(58.5))), sy * 1.09 * Math.sin(rad(58.5)), 0];
  return {
    id: "c2h4", formula: "C₂H₄", name: "Etena", shape: "trigonal planar pada tiap C", lonePairs: 0, angle: { deg: 117, at: [2, 0, 3] },
    atoms: [atom("C", [0.67, 0, 0]), atom("C", [-0.67, 0, 0]), atom("H", h(1, 1)), atom("H", h(1, -1)), atom("H", h(-1, 1)), atom("H", h(-1, -1))],
    bonds: [{ a: 0, b: 1, order: 2 }, { a: 0, b: 2, order: 1 }, { a: 0, b: 3, order: 1 }, { a: 1, b: 4, order: 1 }, { a: 1, b: 5, order: 1 }],
  };
};
const c2h2 = (): Molecule => ({
  id: "c2h2", formula: "C₂H₂", name: "Etuna (asetilena)", shape: "linear", lonePairs: 0, angle: { deg: 180, at: [2, 0, 1] },
  atoms: [atom("C", [0.6, 0, 0]), atom("C", [-0.6, 0, 0]), atom("H", [1.66, 0, 0]), atom("H", [-1.66, 0, 0])],
  bonds: [{ a: 0, b: 1, order: 3 }, { a: 0, b: 2, order: 1 }, { a: 1, b: 3, order: 1 }],
});

export const molecules: Molecule[] = [
  diatomic("h2", "H₂", "Hidrogen", "H", "H", 0.74, 1),
  diatomic("o2", "O₂", "Oksigen", "O", "O", 1.21, 2),
  diatomic("n2", "N₂", "Nitrogen", "N", "N", 1.1, 3),
  diatomic("hcl", "HCl", "Hidrogen klorida", "H", "Cl", 1.27, 1),
  centred("co2", "CO₂", "Karbon dioksida", "linear", "C", "O", [[1, 0, 0], [-1, 0, 0]], 1.16, 2, 180, 0),
  centred("bf3", "BF₃", "Boron trifluorida", "trigonal planar", "B", "F", [90, 210, 330].map((a): V3 => [Math.cos(rad(a)), Math.sin(rad(a)), 0]), 1.31, 1, 120, 0),
  centred("ch4", "CH₄", "Metana", "tetrahedral", "C", "H", [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], 1.09, 1, TETRA, 0),
  centred("nh3", "NH₃", "Amonia", "trigonal piramida", "N", "H", pyramid, 1.01, 1, 107, 1),
  centred("h2o", "H₂O", "Air", "bengkok (bent)", "O", "H", [[Math.sin(halfWater), Math.cos(halfWater), 0], [-Math.sin(halfWater), Math.cos(halfWater), 0]], 0.96, 1, 104.5, 2),
  c2h4(),
  c2h2(),
];
export const moleculeById = (id: string): Molecule => {
  const m = molecules.find((x) => x.id === id);
  if (!m) throw new Error(`unknown molecule ${id}`);
  return m;
};

/* ---------- Hidrokarbon rantai lurus: alkana, alkena, alkuna ---------- */
const PREFIX = ["met", "et", "prop", "but", "pent", "heks"];
const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub10 = (n: number) => String(n).split("").map((d) => SUB[Number(d)]).join("");

/**
 * Straight-chain hydrocarbon with real hybridisation: sp³ carbons are tetrahedral (109.5°),
 * sp² carbons planar (120°), sp carbons linear (180°). The first C–C bond carries the multiple bond.
 */
export function hydrocarbon(nIn: number, order: 1 | 2 | 3): Molecule {
  const n = order === 1 ? Math.max(1, nIn) : Math.max(2, nIn);
  if (n === 1) return { ...moleculeById("ch4"), id: "hc-1-1", shape: "tetrahedral (109,5°)" };
  const bo = (i: number) => (i === 0 ? order : 1);
  const CC = (o: number) => (o === 1 ? 1.54 : o === 2 ? 1.34 : 1.2);
  const pos: V3[] = [[0, 0, 0]], dirs: V3[] = [];
  let heading = 0, sign = 1;
  for (let i = 0; i < n - 1; i++) {
    if (i > 0) {
      const hyb = Math.max(bo(i - 1), bo(i));
      heading += sign * (180 - (hyb === 3 ? 180 : hyb === 2 ? 120 : TETRA));
      sign = -sign;
    }
    const d: V3 = [Math.cos(rad(heading)), Math.sin(rad(heading)), 0];
    dirs.push(d);
    pos.push(add(pos[i], mul(d, CC(bo(i)))));
  }
  const atoms: Atom[] = pos.map((p) => ({ el: "C", p }));
  const bonds: Bond[] = [];
  for (let i = 0; i < n - 1; i++) bonds.push({ a: i, b: i + 1, order: bo(i) as 1 | 2 | 3 });
  const z: V3 = [0, 0, 1];
  for (let i = 0; i < n; i++) {
    const nb: V3[] = [];
    if (i > 0) nb.push(mul(dirs[i - 1], -1));
    if (i < n - 1) nb.push(dirs[i]);
    const used = (i > 0 ? bo(i - 1) : 0) + (i < n - 1 ? bo(i) : 0);
    const nH = 4 - used;
    const HL = nH === 1 && used === 3 ? 1.06 : 1.09;
    let hd: V3[] = [];
    if (nb.length === 2) {
      const bis = unit(mul(add(nb[0], nb[1]), -1)); // points away from both carbon neighbours
      if (nH === 2) { const h = rad(TETRA / 2); hd = [add(mul(bis, Math.cos(h)), mul(z, Math.sin(h))), add(mul(bis, Math.cos(h)), mul(z, -Math.sin(h)))]; }
      else if (nH === 1) hd = [bis];
    } else {
      const u = nb[0], away = mul(u, -1), perp: V3 = [-u[1], u[0], 0];
      if (nH === 3) hd = [90, 210, 330].map((az) => add(mul(u, Math.cos(rad(TETRA))), mul(add(mul(perp, Math.cos(rad(az))), mul(z, Math.sin(rad(az)))), Math.sin(rad(TETRA)))));
      else if (nH === 2) hd = [60, -60].map((a) => [away[0] * Math.cos(rad(a)) - away[1] * Math.sin(rad(a)), away[0] * Math.sin(rad(a)) + away[1] * Math.cos(rad(a)), 0] as V3);
      else if (nH === 1) hd = [away];
    }
    hd.forEach((d) => { atoms.push({ el: "H", p: add(pos[i], mul(unit(d), HL)) }); bonds.push({ a: i, b: atoms.length - 1, order: 1 }); });
  }
  const mean = mul(atoms.reduce((s, a) => add(s, a.p), [0, 0, 0] as V3), 1 / atoms.length);
  const H = 2 * n + 2 - 2 * (order - 1);
  const kind = order === 1 ? "an" : order === 2 ? "en" : "un";
  const shape = order === 1 ? "tetrahedral di tiap C (109,5°)" : order === 2 ? "planar 120° di C=C, tetrahedral di C lain" : "linear 180° di C≡C, tetrahedral di C lain";
  return {
    id: `hc-${n}-${order}`, formula: `C${n > 1 ? sub10(n) : ""}H${sub10(H)}`, shape, lonePairs: 0,
    name: `${PREFIX[n - 1][0].toUpperCase()}${PREFIX[n - 1].slice(1)}${kind}a`,
    atoms: atoms.map((a) => ({ ...a, p: mul(sub(a.p, mean), SCALE) })), bonds,
  };
}

/** Which 3D scene each Kimia topic uses, and which molecules it draws. tests/molecules.test.ts checks every topic is listed. */
export const CHEM_SCENES: { topic: number; scene: string; molecules: string[] }[] = [
  { topic: 0, scene: "Model kulit Bohr, Z = 1–20", molecules: [] },
  { topic: 1, scene: "NaCl (ion) dan molekul VSEPR dengan sudut ikat nyata", molecules: ["h2", "hcl", "o2", "n2", "co2", "bf3", "ch4", "nh3", "h2o", "c2h4", "c2h2"] },
  { topic: 2, scene: "Molekul H₂, O₂, H₂O pada 2H₂ + O₂ → 2H₂O", molecules: ["h2", "o2", "h2o"] },
  { topic: 3, scene: "Partikel terlarut per volume (molaritas)", molecules: [] },
  { topic: 4, scene: "Konsentrasi H⁺ dan OH⁻ menurut pH", molecules: [] },
  { topic: 5, scene: "Larutan, koloid, suspensi dan efek Tyndall", molecules: [] },
  { topic: 6, scene: "Diagram entalpi eksoterm dan endoterm", molecules: [] },
  { topic: 7, scene: "Laju menurut konsentrasi dan orde", molecules: [] },
  { topic: 8, scene: "Alkana, alkena, alkuna dengan semua atom H", molecules: ["hc-n-order"] },
];
