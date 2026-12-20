// Synthetic effort estimates in weeks. A provider needs its gateway's
// interface before it can finish its own integration and conformance tests.
const gateways = [
  { name: 'Gateway A', weeks: 2, providers: [1, 2, 3, 5] },
  { name: 'Gateway B', weeks: 4, providers: [1, 2, 3, 4] },
  { name: 'Gateway C', weeks: 5, providers: [1, 2, 4, 5] },
];

function simulate(week, deadline, sandbox = false) {
  if (![week, deadline].every(Number.isInteger) || week < 0 || deadline < 1) {
    throw new RangeError('Use whole weeks and a positive deadline.');
  }
  const rows = gateways.map(({ name, weeks, providers }) => {
    // A sandbox allows parallel work, but launch still needs a live gateway.
    const finish = providers.map(work => sandbox ? Math.max(weeks, work) : weeks + work);
    return { name, weeks, finish, ready: finish.filter(w => w <= week).length };
  });
  const completion = rows.flatMap(row => row.finish);
  return {
    rows, total: completion.length,
    ready: completion.filter(w => w <= week).length,
    onTime: completion.filter(w => w <= deadline).length,
    lastWeek: Math.max(...completion),
  };
}

if (typeof module !== 'undefined') module.exports = { simulate };
