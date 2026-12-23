const test = require("node:test");
const assert = require("node:assert/strict");
const { staleDates } = require("../app.js");

test("Flag active renewal dates that need refreshing", () => {
  const plan = { status: 'Active', renewalDate: '2000-01-01' };
  assert.equal(staleDates([plan, { ...plan, status: 'Paused' }]), 'Past renewal dates to check · 1');
  assert.equal(staleDates([{ ...plan, renewalDate: '2999-01-01' }]), 'No past active renewals');
});
