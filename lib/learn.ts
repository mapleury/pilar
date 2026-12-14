import type { Question, Topic } from "./data";

/** A lesson card. `try` opens the 3D model; `example` reveals worked steps one by one. */
export interface Card {
  type: "concept" | "formula" | "try" | "example";
  label: string;
  title: string;
  paragraph?: string;
  items?: string[];
  example?: { problem: string; steps: string[] };
}
export type Step = { kind: "card"; card: Card } | { kind: "check"; size: number; final: boolean };
export interface Flashcard { front: string; answer: string; explanation: string }

/** Share of a checkpoint that must be correct. 70%, rounded: 2 of 3, 3 of 4. */
export const PASS_RATIO = 0.7;
export const passMark = (total: number) => Math.round(total * PASS_RATIO);
export const isPassed = (score: number, total: number) => total > 0 && score >= passMark(total);
export const percent = (done: number, total: number) => (total <= 0 ? 0 : Math.round((Math.min(Math.max(done, 0), total) / total) * 100));

/**
 * One topic as small steps: concept cards and the formula, a 3-question checkpoint,
 * then the 3D try-out and a worked example, ending with a 4-question final checkpoint.
 */
export function buildSteps(topic: Topic): Step[] {
  const card = (c: Card): Step => ({ kind: "card", card: c });
  return [
    ...topic.explain.map((paragraph, i) => card({ type: "concept", label: `Konsep ${i + 1}`, title: topic.title, paragraph })),
    card({ type: "formula", label: "Rumus", title: "Rumus penting", items: topic.formulas }),
    { kind: "check", size: 3, final: false },
    card({ type: "try", label: "Coba sendiri", title: "Putar dan ubah modelnya", paragraph: topic.instructions }),
    card({ type: "example", label: "Contoh soal", title: "Selesaikan langkah demi langkah", example: topic.example }),
    { kind: "check", size: 4, final: true },
  ];
}

const shuffled = <T,>(list: T[], rng: () => number) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/** Topic questions first, then filled from the rest of the subject. Never repeats, never exceeds the pool. */
export function pickQuestions(topicPool: Question[], subjectPool: Question[], size: number, rng: () => number = Math.random): Question[] {
  const first = shuffled(topicPool, rng).slice(0, size);
  const rest = shuffled(subjectPool.filter((q) => !first.includes(q)), rng);
  return [...first, ...rest].slice(0, size);
}

/** Recall cards from missed questions. The explanation of the right option, without its "Benar:" prefix. */
export const toFlashcards = (qs: Question[]): Flashcard[] =>
  qs.map((q) => ({ front: q.prompt, answer: q.options[q.answer], explanation: q.why[q.answer].replace(/^Benar:\s*/, "") }));