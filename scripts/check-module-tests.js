// Fails when a folder in app/modules/ ships without tests. A module is a deep
// module with a test suite behind its entry points (app/modules/README.md).
// Usage: node scripts/check-module-tests.js

import { existsSync, readdirSync } from "node:fs";

const ROOT = "app/modules";

const untested = readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => {
    const tests = `${ROOT}/${name}/tests`;
    return (
      !existsSync(tests) ||
      !readdirSync(tests).some((file) => /\.test\.tsx?$/.test(file))
    );
  });

if (untested.length > 0) {
  console.error("These modules have no *.test.ts file in tests/:\n");
  for (const name of untested) console.error(`  ${ROOT}/${name}`);
  console.error(`
Add tests that call the module's entry points. If the code is a set of moved
queries rather than a module, leave it where it was.`);
  process.exit(1);
}
