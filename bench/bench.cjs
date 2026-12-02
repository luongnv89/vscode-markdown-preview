'use strict';
// Benchmark driver: 2 warm-up runs, then N measured runs (default 10) per
// scenario, each a fresh `node bench/run.cjs` process. Prints median/min/max.
//   node bench/bench.cjs <repoRoot> [runs] [scenario...]
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [root = path.resolve(__dirname, '..'), runsArg = '10', ...only] = process.argv.slice(2);
const runs = Number(runsArg);
const scenarios = only.length ? only : ['render', 'sanitize', 'landing'];

function once(scenario) {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'run.cjs'), root, scenario], {
    encoding: 'utf8',
  });
  if (r.status !== 0) throw new Error(scenario + ' failed: ' + r.stderr);
  return JSON.parse(r.stdout.trim().split('\n').pop()).ms;
}

const results = {};
for (const s of scenarios) {
  once(s);
  once(s);
  const times = Array.from({ length: runs }, () => once(s)).sort((a, b) => a - b);
  const mid = times.length >> 1;
  const median = times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2;
  results[s] = { median, min: times[0], max: times[times.length - 1], times };
}
process.stdout.write(JSON.stringify(results, null, 2) + '\n');
