"use client";

import { useState } from "react";
import { arithmeticSum, arithmeticTerm, geometricSum, geometricTerm } from "@/lib/Series";
import { ConceptBar, useConcept } from "./lab";
import { useClock } from "./physicsKit";
import { ACCENT, Bar, Label, Pills, Readout, Slider, Stage, VizShell, fmt } from "./shared";

type Kind = "arithmetic" | "geometric";
const SUN = "#FB732A";
const MAX_HEIGHT = 4;
const MAX_TERMS: Record<Kind, number> = { arithmetic: 12, geometric: 8 };

/** Terms of a sequence as bars. The last term is orange, so the eye lands on U(n). */
export function SeriesTopic() {
  const [kind, setKind] = useState<Kind>("arithmetic");
  const [a, setA] = useState(2);
  const [step, setStep] = useState(2); // beda for arithmetic, rasio for geometric
  const [n, setN] = useState(6);

  const c = useConcept(8);
  const clk = useClock();
  const isArithmetic = kind === "arithmetic";
  const count = Math.min(n, MAX_TERMS[kind]);
  const term = (k: number) => (isArithmetic ? arithmeticTerm(a, step, k) : geometricTerm(a, step, k));
  const terms = Array.from({ length: count }, (_, i) => term(i + 1));
  const scale = MAX_HEIGHT / Math.max(...terms);
  const vis = c.engaged ? Math.max(1, Math.min(count, Math.ceil(c.progress * count))) : count;
  const frac = c.progress * count - (vis - 1);
  const grow = c.engaged ? Math.min(1, frac * 2.5) : 1;
  const sumStep = c.engaged && frac >= 0.5;
  const pls = 1 + 0.12 * Math.sin(clk * 8);
  const sum = isArithmetic ? arithmeticSum(a, step, vis) : geometricSum(a, step, vis);

  const switchKind = (next: Kind) => { c.stop(); setKind(next); setStep(2); setN((v) => Math.min(v, MAX_TERMS[next])); };

  return (
    <VizShell
      scene={
        <Stage camera={[0, 4, 12]}>
          <gridHelper args={[16, 16, "#C7C7CC", "#E3E3E8"]} />
          {terms.slice(0, vis).map((value, i) => {
            const x = i - (count - 1) / 2;
            const isLast = i === vis - 1;
            const h = value * scale * (isLast ? grow : 1);
            return (
              <group key={i}>
                <Bar x={x} width={0.6 * (isLast && c.engaged && !sumStep ? pls : 1)} depth={0.6} height={h} color={isLast ? SUN : ACCENT} />
                <Label position={[x, h + 0.35, 0]}>{fmt(value, 1)}</Label>
                {isLast && c.engaged && <Label position={[x, h + 1.0, 0]}>{sumStep ? `▲ S = ${fmt(sum, 1)}` : `U${vis} baru`}</Label>}
              </group>
            );
          })}
        </Stage>
      }
      controls={<>
        <ConceptBar c={c} active={sumStep ? 1 : 0} steps={["Suku baru muncul (jingga)", "Jumlah S ikut bertambah"]} />
        <Pills<Kind> options={[{ id: "arithmetic", label: "Aritmetika" }, { id: "geometric", label: "Geometri" }]} value={kind} onChange={switchKind} />
        <Slider label="Suku pertama (a)" value={a} min={1} max={10} onChange={setA} />
        {isArithmetic
          ? <Slider label="Beda (b)" value={step} min={0} max={5} onChange={setStep} />
          : <Slider label="Rasio (r)" value={step} min={0.5} max={3} step={0.5} onChange={setStep} />}
        <Slider label="Banyak suku (n)" value={count} min={2} max={MAX_TERMS[kind]} onChange={setN} />
      </>}
      readout={<Readout rows={[
        [`Suku ke-${vis} (jingga)`, fmt(terms[vis - 1], 2)],
        [`Jumlah ${vis} suku`, fmt(sum, 2)],
        ["Pola", isArithmetic ? `naik ${fmt(step)} tiap suku` : `dikali ${fmt(step)} tiap suku`],
      ]} />}
    />
  );
}