import type { Question, Topic } from "../data";
import { answerText, explanationText } from "./question";

/** A lesson card. `try` opens the 3D model; `example` reveals worked steps one by one. */
export interface Card {
  type: "concept" | "intuition" | "formula" | "try" | "example" | "trap";
  label: string;
  title: string;
  paragraph?: string;
  items?: string[];
  example?: { problem: string; steps: string[] };
}
export type Step = { kind: "card"; card: Card } | { kind: "flash" } | { kind: "check"; size: number; final: boolean };
/** `math` answers are formula lines and render in the same monospace style as the lesson's formula card. */
export interface Flashcard { front: string; answer: string; explanation: string; math?: boolean }

/** Share of a checkpoint that must be correct. 70%, rounded: 2 of 3, 3 of 4. */
export const PASS_RATIO = 0.7;
export const passMark = (total: number) => Math.round(total * PASS_RATIO);
export const isPassed = (score: number, total: number) => total > 0 && score >= passMark(total);
export const percent = (done: number, total: number) => (total <= 0 ? 0 : Math.round((Math.min(Math.max(done, 0), total) / total) * 100));

/**
 * One topic as small steps. Four visual lesson cards (concept, real-world intuition, formula, TKA trap),
 * a 3-question checkpoint, the 3D try-out and worked example, then recall flashcards and a 4-question final checkpoint.
 */
export function buildSteps(topic: Topic): Step[] {
  const card = (c: Card): Step => ({ kind: "card", card: c });
  return [
    card({ type: "concept", label: "Konsep inti", title: topic.title, paragraph: topic.explain.join("\n\n") }),
    ...(topic.intuition ? [card({ type: "intuition", label: "Gambaran nyata", title: "Bayangkan seperti ini", paragraph: topic.intuition })] : []),
    card({ type: "formula", label: "Rumus", title: "Rumus penting", items: topic.formulas }),
    { kind: "check", size: 3, final: false },
    card({ type: "try", label: "Coba sendiri", title: "Putar dan ubah modelnya", paragraph: topic.instructions }),
    card({ type: "example", label: "Contoh soal", title: "Selesaikan langkah demi langkah", example: topic.example }),
    ...(topic.trap ? [card({ type: "trap", label: "Jebakan TKA", title: "Kesalahan yang sering terjadi", paragraph: topic.trap })] : []),
    { kind: "flash" },
    { kind: "check", size: 4, final: true },
  ];
}

const LEVEL_ORDER = { Easy: 0, Medium: 1, Hard: 2 } as const;

/** 5–8 recall cards per topic: 3 hand-written, the formula sheet, the worked example, then up to 3 from the topic's questions. */
export function topicFlashcards(topic: Topic, questions: Question[]): Flashcard[] {
  const cards: Flashcard[] = [
    ...(topic.recall ?? []),
    { front: `Rumus inti: ${topic.title}`, answer: topic.formulas.join("\n"), explanation: topic.summary, math: true },
    { front: topic.example.problem, answer: topic.example.steps[topic.example.steps.length - 1], explanation: topic.example.steps.slice(0, -1).join(" ") || topic.summary },
    ...toFlashcards([...questions].sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]).slice(0, 3)),
  ];
  const seen = new Set<string>();
  return cards.filter((c) => !seen.has(c.front) && seen.add(c.front)).slice(0, 8);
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

/** Recall cards from missed questions: the right answer and why. */
export const toFlashcards = (qs: Question[]): Flashcard[] =>
  qs.map((q) => ({ front: q.prompt, answer: answerText(q), explanation: explanationText(q) }));
