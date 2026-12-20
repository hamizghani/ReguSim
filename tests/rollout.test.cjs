const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate } = require('../examples/rollout/model.js');

test('launch at the deadline counts, and later launches stay late', () => {
  assert.equal(simulate(0, 6).ready, 0);
  assert.equal(simulate(6, 6).ready, 6);
  assert.equal(simulate(10, 6).onTime, 6);
  assert.equal(simulate(10, 6).ready, 12);
});

test('sandbox overlaps integration but cannot bypass gateway readiness', () => {
  assert.equal(simulate(4, 6, true).rows[2].ready, 0);
  assert.equal(simulate(5, 6, true).ready, 12);
  for (let week = 0; week <= 10; week++) {
    const baseline = simulate(week, 6);
    const parallel = simulate(week, 6, true);
    assert.ok(parallel.ready >= baseline.ready);
    assert.equal(baseline.ready, baseline.rows.reduce((n, r) => n + r.ready, 0));
  }
});

test('deadline changes classification, not the schedule', () => {
  assert.deepEqual(simulate(5, 3).rows, simulate(5, 9).rows);
  assert.equal(simulate(10, 9).onTime, 11);
  assert.throws(() => simulate(-1, 6), RangeError);
  assert.throws(() => simulate(0, 0), RangeError);
});
