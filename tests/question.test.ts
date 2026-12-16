import { test } from "node:test";
import assert from "node:assert/strict";
import { subjects, type Question } from "../lib/data";
import { isComplete, isCorrect, questionErrors, questionId, typeOf } from "../lib/question";

const base = { topic: 0, level: "Easy" as const, prompt: "p", hint: "h" };
const multi: Question = { ...base, type: "multi", options: ["a", "b", "c", "d"], answers: [0, 2], why: ["", "", "", ""] };
const statements: Question = { ...base, type: "statements", statements: [{ text: "x", correct: true, why: "w" }, { text: "y", correct: false, why: "w" }] };

test("multi needs exactly the right set, in any order", () => {
  assert.ok(isCorrect(multi, [2, 0]));
  assert.ok(!isCorrect(multi, [0]));
  assert.ok(!isCorrect(multi, [0, 1, 2]));
  assert.ok(!isComplete(multi, []));
});

test("statements need every verdict, all correct", () => {
  assert.ok(!isComplete(statements, [true]));
  assert.ok(isCorrect(statements, [true, false]));
  assert.ok(!isCorrect(statements, [true, true]));
});

test("question ids are unique within each subject", () => {
  for (const s of subjects) assert.equal(new Set(s.questions.map(questionId)).size, s.questions.length, s.id);
});

test("every question is valid and every subject has all three types", () => {
  for (const s of subjects) {
    for (const q of s.questions) {
      assert.deepEqual(questionErrors(q), [], q.prompt);
      assert.ok(q.topic >= 0 && q.topic < s.topics.length, q.prompt);
    }
    assert.equal(new Set(s.questions.map(typeOf)).size, 3, s.id);
  }
});
