"use client";

import { useMemo } from "react";
import { BackSide, Quaternion, Vector3 } from "three";
import { CPK, RADIUS, type Molecule } from "@/lib/molecules";

const BOND = "#8E97B5";
const GAP = 0.15; // distance between the cylinders of a double or triple bond

function BondRod({ from, to, order }: { from: Vector3; to: Vector3; order: 1 | 2 | 3 }) {
  const { mid, quat, length, side } = useMemo(() => {
    const dir = to.clone().sub(from), length = dir.length(), d = dir.clone().normalize();
    const quat = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d);
    let side = new Vector3().crossVectors(d, new Vector3(0, 0, 1));
    if (side.lengthSq() < 1e-6) side = new Vector3().crossVectors(d, new Vector3(0, 1, 0));
    return { mid: from.clone().add(to).multiplyScalar(0.5), quat, length, side: side.normalize() };
  }, [from, to]);
  const offsets = order === 1 ? [0] : order === 2 ? [-GAP / 2, GAP / 2] : [-GAP, 0, GAP];
  return (
    <>
      {offsets.map((o) => {
        const p = mid.clone().add(side.clone().multiplyScalar(o));
        return (
          <mesh key={o} position={p} quaternion={quat}>
            <cylinderGeometry args={[order === 1 ? 0.075 : 0.05, order === 1 ? 0.075 : 0.05, length, 12]} />
            <meshStandardMaterial color={BOND} />
          </mesh>
        );
      })}
    </>
  );
}

/** Ball-and-stick model. CPK colours, a thin outline so white H stays visible, one cylinder per bond order. */
export function MoleculeModel({ m, scale = 1, position = [0, 0, 0] }: { m: Molecule; scale?: number; position?: [number, number, number] }) {
  const pts = useMemo(() => m.atoms.map((a) => new Vector3(...a.p)), [m]);
  return (
    <group scale={scale} position={position}>
      {m.bonds.map((b, i) => <BondRod key={i} from={pts[b.a]} to={pts[b.b]} order={b.order} />)}
      {m.atoms.map((a, i) => (
        <group key={i} position={a.p}>
          <mesh><sphereGeometry args={[RADIUS[a.el], 28, 28]} /><meshStandardMaterial color={CPK[a.el]} roughness={0.45} /></mesh>
          <mesh scale={1.08}><sphereGeometry args={[RADIUS[a.el], 20, 20]} /><meshBasicMaterial color="#7C86A8" side={BackSide} /></mesh>
        </group>
      ))}
    </group>
  );
}
