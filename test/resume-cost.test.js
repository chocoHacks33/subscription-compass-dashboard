const test = require("node:test");
const assert = require("node:assert/strict");
const { resumeForecast } = require("../app.js");

test("Forecast annual spend if paused services resume", () => {
  const plan = { status: 'Paused', monthlyCost: 3 };
  assert.equal(resumeForecast([plan, { ...plan, status: 'Active' }]), '$72.00 if all resume');
  assert.equal(resumeForecast([]), 'No paused services');
});
