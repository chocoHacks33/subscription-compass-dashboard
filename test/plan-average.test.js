const test = require("node:test");
const assert = require("node:assert/strict");
const { averageCost } = require("../app.js");

test("Show average monthly cost per active plan", () => {
  const plan = { status: 'Active', monthlyCost: 10 };
  assert.equal(averageCost([plan, { ...plan, monthlyCost: 0 }, { status: 'Paused', monthlyCost: 50 }]), '$5.00 per active plan');
  assert.equal(averageCost([]), 'No active plans');
});
