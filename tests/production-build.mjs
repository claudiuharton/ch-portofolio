// Proves the placeholder guard is wired into the real build: a production build
// (VERCEL_ENV=production) must fail and list the placeholders while any remain.
// `yarn test` runs this first; the normal build that follows replaces its output.
import { spawnSync } from "node:child_process";
import { caseStudies } from "../src/content/case-studies.ts";
import { offers } from "../src/content/offers.ts";
import { site } from "../src/config/site.ts";
import { findPlaceholders } from "../src/lib/placeholders.ts";

const expected = findPlaceholders({ site, offers, caseStudies });
const build = spawnSync("node_modules/.bin/next", ["build"], { env: { ...process.env, VERCEL_ENV: "production" }, encoding: "utf8" });
const output = build.stdout + build.stderr;

if (expected.length === 0) {
  if (build.status !== 0) throw new Error(`No placeholders remain, but the production build failed:\n${output.slice(-2000)}`);
  console.log("production build: passes, no placeholders remain");
} else {
  if (build.status === 0) throw new Error(`${expected.length} placeholders remain, but the production build passed. The guard in src/app/layout.tsx is not working.`);
  for (const line of expected) if (!output.includes(line)) throw new Error(`The production build failed without listing "${line}"`);
  console.log(`production build: refused, listing all ${expected.length} placeholders`);
}
