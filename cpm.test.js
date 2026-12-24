// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const { pert, schedule } = require("./cpm.js");
const t = (id, duration, ...before) => ({ id, duration, before });

test("finds times, slack and the critical path", () => {
  const r = schedule([t("A", 3), t("B", 2, "A"), t("C", 5, "A"), t("D", 1, "B", "C")]);
  assert.strictEqual(r.length, 9);
  assert.deepStrictEqual(r.paths, [["A", "C", "D"]]);
  const b = r.tasks.find(x => x.id === "B");
  assert.deepStrictEqual([b.es, b.ef, b.ls, b.lf, b.slack], [3, 5, 6, 8, 3]);
});
test("lists every critical path when there is a tie", () => {
  const r = schedule([t("A", 1), t("B", 4, "A"), t("C", 4, "A"), t("D", 2, "B", "C")]);
  assert.deepStrictEqual(r.paths, [["A", "B", "D"], ["A", "C", "D"]]);
});
test("tasks can be listed in any order", () => {
  assert.strictEqual(schedule([t("B", 2, "A"), t("A", 3)]).length, 5);
});
test("rounding does not hide a critical task", () => {
  assert.strictEqual(schedule([t("A", 0.1), t("B", 0.2, "A"), t("C", 0.3)]).tasks.every(x => x.critical), true);
});
test("rejects loops, unknown tasks and duplicates", () => {
  assert.throws(() => schedule([t("A", 1, "B"), t("B", 1, "A")]), /loop/);
  assert.throws(() => schedule([t("A", 1, "Z")]), /not in the list/);
  assert.throws(() => schedule([t("A", 1), t("A", 2)]), /twice/);
});
test("PERT mean and variance", () => {
  assert.deepStrictEqual(pert(2, 5, 14), { mean: 6, variance: 4 });
  assert.throws(() => pert(5, 2, 9));
});
