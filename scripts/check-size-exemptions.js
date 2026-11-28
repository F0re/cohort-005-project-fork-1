// Fails when the change adds a file to a size-limit exemption in
// .oxlintrc.json (an override that turns max-lines or max-lines-per-function
// off). The lists hold files that were already too big; a new file is written
// to fit the limit.
// Usage: node scripts/check-size-exemptions.js [base-ref]

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const SIZE_RULES = ["max-lines", "max-lines-per-function"];

const base = process.argv[2] ?? firstRef(["origin/main", "main"]);

function firstRef(refs) {
  for (const ref of refs) {
    try {
      execFileSync("git", ["rev-parse", "--verify", "--quiet", ref]);
      return ref;
    } catch {}
  }
  return undefined;
}

// .oxlintrc.json allows comments; drop whole-line ones before parsing.
const parse = (text) => JSON.parse(text.replace(/^\s*\/\/.*$/gm, ""));

function exempted(config) {
  const entries = new Set();
  for (const override of config.overrides ?? []) {
    for (const rule of SIZE_RULES) {
      if (override.rules?.[rule] !== "off") continue;
      for (const file of override.files) entries.add(`${rule} ${file}`);
    }
  }
  return entries;
}

if (!base) {
  console.log("No base ref to compare against; skipping.");
  process.exit(0);
}

const before = exempted(
  parse(
    execFileSync("git", ["show", `${base}:.oxlintrc.json`], {
      encoding: "utf8",
    })
  )
);
const added = [
  ...exempted(parse(readFileSync(".oxlintrc.json", "utf8"))),
].filter((entry) => !before.has(entry));

if (added.length > 0) {
  console.error(
    "This change adds files to a size-limit exemption in .oxlintrc.json:\n"
  );
  for (const entry of added) console.error(`  ${entry}`);
  console.error(`
Those lists are for files that were over the limit before. Write the new file
with shorter functions, or fewer lines, and remove the entry. When you move
code out of an exempt file, the new file is not exempt.`);
  process.exit(1);
}
