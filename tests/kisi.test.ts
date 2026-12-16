import { test } from "node:test";
import assert from "node:assert/strict";
import { subjects } from "../lib/data";
import { coverageByCourse, kisi } from "../lib/Kisi";

test("every kisi-kisi reference points to a real subject and topic", () => {
  for (const e of kisi) for (const item of e.scope) for (const r of item.topics) {
    const s = subjects.find((x) => x.id === r.subject);
    assert.ok(s, `${item.item}: unknown subject ${r.subject}`);
    assert.ok(Number.isInteger(r.topic) && r.topic >= 0 && r.topic < s.topics.length, `${item.item}: topic ${r.topic} does not exist in ${r.subject}`);
  }
});

test("kisi-kisi ids are unique and every element has scope items", () => {
  assert.equal(new Set(kisi.map((e) => e.id)).size, kisi.length);
  assert.ok(kisi.every((e) => e.scope.length > 0));
});

test("coverage: Matematika and Fisika are complete, Kimia are complete", () => {
  const c = Object.fromEntries(coverageByCourse().map((x) => [x.course, x]));
  assert.equal(c.Matematika.percent, 100);
  assert.deepEqual(c.Matematika.missing, []);
  assert.equal(c.Fisika.percent, 100);
  assert.deepEqual(c.Fisika.missing, []);
  assert.equal(c.Kimia.percent, 100);
  assert.equal(c.Matematika.taught + c.Matematika.missing.length, c.Matematika.total);
});

test("every Fisika topic is covered by at least one kisi-kisi item", () => {
  const physics = subjects.find((s) => s.id === "physics")!;
  const used = new Set(kisi.flatMap((e) => e.scope.flatMap((i) => i.topics.filter((r) => r.subject === "physics").map((r) => r.topic))));
  physics.topics.forEach((t, i) => assert.ok(used.has(i), `Topik Fisika ${i} (${t.title}) tidak ada di kisi-kisi`));
});
