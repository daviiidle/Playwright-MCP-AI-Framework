const fs = require('node:fs');
const path = require('node:path');

const resultsPath = path.join(process.cwd(), 'test-results', 'results.json');

if (!fs.existsSync(resultsPath)) {
  console.log('No Playwright JSON result file found.');
  process.exit(0);
}

const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
const suites = results.suites ?? [];

let tests = 0;
let failed = 0;

const visitSuite = (suite) => {
  for (const spec of suite.specs ?? []) {
    tests += spec.tests?.length ?? 0;
    failed += (spec.tests ?? []).filter((item) => item.outcome === 'unexpected').length;
  }
  for (const child of suite.suites ?? []) {
    visitSuite(child);
  }
};

for (const suite of suites) {
  visitSuite(suite);
}

console.log(`Playwright CI summary: ${tests} tests, ${failed} unexpected failures.`);
