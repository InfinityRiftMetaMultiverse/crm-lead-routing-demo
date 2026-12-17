const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "K-181": ["done", "Rep A assigned, call task set"],
  "K-182": ["review", "Manager alerted, Rep C is full"],
  "K-183": ["done", "Added to the existing record"],
  "K-184": ["stop", "No follow-up created"],
  "K-185": ["review", "Sales manager asked to pick"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 40 changes K-182", () => {
  const row = run(40).find((r) => r.id === "K-182");
  assert.deepEqual([row.result, row.out], ["done", "Rep C assigned, call task set"]);
});
