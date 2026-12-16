import { test } from "node:test";
import assert from "node:assert/strict";
import { subjects } from "../lib/data";
import { answerText } from "../lib/question";
import { buildSteps, isPassed, passMark, percent, pickQuestions, toFlashcards } from "../lib/learn";

const seeded = () => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

test("pass mark: 2 of 3 and 3 of 4 pass, one short fails", () => {
  assert.equal(passMark(3), 2);
  assert.equal(passMark(4), 3);
  assert.ok(isPassed(2, 3) && isPassed(3, 4) && isPassed(4, 4));
  assert.ok(!isPassed(1, 3) && !isPassed(2, 4) && !isPassed(0, 0));
});

test("percent is clamped and rounded", () => {
  assert.equal(percent(0, 7), 0);
  assert.equal(percent(3, 7), 43);
  assert.equal(percent(9, 7), 100);
  assert.equal(percent(1, 0), 0);
});

test("every topic path alternates content and checkpoints and ends with the final checkpoint", () => {
  for (const s of subjects) for (const t of s.topics) {
    const steps = buildSteps(t);
    assert.equal(steps[0].kind, "card", `${t.title} starts with a card`);
    const last = steps[steps.length - 1];
    assert.ok(last.kind === "check" && last.final, `${t.title} ends with the final checkpoint`);
    assert.equal(steps.filter((x) => x.kind === "check" && x.final).length, 1);
    steps.forEach((x, i) => { if (x.kind === "check") assert.notEqual(steps[i - 1].kind, "check", "no two checkpoints in a row"); });
  }
});

test("pickQuestions prefers the topic, fills from the subject, never repeats", () => {
  const geometry = subjects[0];
  const topicPool = geometry.questions.filter((q) => q.topic === 1);
  const picked = pickQuestions(topicPool, geometry.questions, 4, seeded());
  assert.equal(picked.length, 4);
  assert.equal(new Set(picked).size, 4);
  assert.ok(topicPool.every((q) => picked.includes(q)), "all topic questions come first");
});

test("pickQuestions never returns more than the pool holds", () => {
  const few = subjects[0].questions.slice(0, 2);
  assert.equal(pickQuestions(few, few, 4, seeded()).length, 2);
});

test("every topic can fill both checkpoint sizes", () => {
  for (const s of subjects) for (let t = 0; t < s.topics.length; t++) {
    const pool = s.questions.filter((q) => q.topic === t);
    assert.equal(pickQuestions(pool, s.questions, 4).length, 4, `${s.id}-${t}`);
  }
});

test("flashcards show the right answer and drop the 'Benar:' prefix", () => {
  const q = subjects[0].questions[0];
  const [card] = toFlashcards([q]);
  assert.equal(card.front, q.prompt);
  assert.equal(card.answer, answerText(q));
  assert.ok(!card.explanation.includes("Benar:"));
});