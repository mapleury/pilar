import { test } from "node:test";
import assert from "node:assert/strict";
import { subjects } from "../lib/data";
import { firstTopics } from "../lib/topicState";

test("firstTopics has every subject, each starting at topic 0", () => {
  const first = firstTopics();
  assert.deepEqual(Object.keys(first).sort(), subjects.map((s) => s.id).sort());
  assert.ok(Object.values(first).every((t) => t === 0));
});

test("firstTopics returns a fresh object each time", () => {
  assert.notEqual(firstTopics(), firstTopics());
});