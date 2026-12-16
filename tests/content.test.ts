import { test } from "node:test";
import assert from "node:assert/strict";
import { subjects } from "../lib/data";
import { buildSteps, topicFlashcards } from "../lib/learn";

const every = (fn: (s: (typeof subjects)[number], i: number) => void) => subjects.forEach((s) => s.topics.forEach((_, i) => fn(s, i)));
const STUB = /coming soon|segera hadir|\btodo\b|\btbd\b|lorem/i;
const ASCII_MATH = /\^|sqrt\(|\s\*\s|->|<=|>=/;

test("every topic ships intuition, a TKA trap and 3 recall cards", () => every((s, i) => {
  const t = s.topics[i], id = `${s.id}-${i} ${t.title}`;
  assert.ok(t.intuition && t.intuition.length > 30, `${id}: intuition`);
  assert.ok(t.trap && t.trap.length > 30, `${id}: trap`);
  assert.equal(t.recall?.length, 3, `${id}: 3 recall cards`);
  t.recall!.forEach((c) => assert.ok(c.front && c.answer && c.explanation, `${id}: recall card complete`));
}));

test("every topic has exactly the 4 visual lesson cards: concept, intuition, formula, trap", () => every((s, i) => {
  const types = buildSteps(s.topics[i]).flatMap((x) => (x.kind === "card" ? [x.card.type] : [])).filter((t) => t !== "try" && t !== "example");
  assert.deepEqual(types, ["concept", "intuition", "formula", "trap"], `${s.id}-${i}`);
}));

test("every topic has 5–8 unique flashcards with a prompt, answer and a one-line intuition", () => every((s, i) => {
  const cards = topicFlashcards(s.topics[i], s.questions.filter((q) => q.topic === i));
  assert.ok(cards.length >= 5 && cards.length <= 8, `${s.id}-${i}: ${cards.length} cards`);
  assert.equal(new Set(cards.map((c) => c.front)).size, cards.length);
  cards.forEach((c) => assert.ok(c.front.trim() && c.answer.trim() && c.explanation.trim(), `${s.id}-${i}: empty side`));
}));

test("no placeholder text anywhere in topic content or flashcards", () => every((s, i) => {
  const t = s.topics[i];
  const text = [t.title, t.summary, ...t.explain, ...t.formulas, t.instructions, t.example.problem, ...t.example.steps, t.intuition, t.trap, ...(t.recall ?? []).flatMap((c) => [c.front, c.answer, c.explanation])].join("\n");
  assert.ok(!STUB.test(text), `${s.id}-${i}: placeholder text`);
}));

test("math is written with the same unicode symbols everywhere (no ^, sqrt(, *, ->, <=, >=)", () => every((s, i) => {
  const t = s.topics[i];
  const text = [...t.formulas, ...t.explain, ...t.example.steps, t.example.problem, t.intuition, t.trap, ...(t.recall ?? []).flatMap((c) => [c.front, c.answer, c.explanation])].join("\n");
  const hit = text.match(ASCII_MATH);
  assert.ok(!hit, `${s.id}-${i} ${t.title}: ASCII math "${hit?.[0]}"`);
}));
