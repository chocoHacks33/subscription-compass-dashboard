const test = require("node:test");
const assert = require("node:assert/strict");
const { categoryOverlap } = require("../app.js");

test("Identify categories with multiple active services", () => {
  const plan = { status: 'Active', category: 'Design' };
  assert.equal(categoryOverlap([plan, plan, { ...plan, category: ' design ' }]), 'Review overlap in design');
  assert.equal(categoryOverlap([plan, { ...plan, status: 'Paused' }]), 'No repeated active categories');
});
