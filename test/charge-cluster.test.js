const test = require("node:test");
const assert = require("node:assert/strict");
const { chargeCluster } = require("../app.js");

test("Total simultaneous charges on the next renewal date", () => {
  const plan = { status: 'Active', monthlyCost: 5, renewalDate: '2999-01-01' };
  assert.equal(chargeCluster([plan, plan, { ...plan, status: 'Paused' }]), '2 charges totaling $10.00');
  assert.equal(chargeCluster([plan]), '');
  assert.equal(chargeCluster([]), '');
});
