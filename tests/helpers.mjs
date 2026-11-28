// Shared by the test files. Next.js writes each statically generated page to
// .next/server/app at build time. That layout and the manifest are internal to
// Next 16; if an upgrade moves them, this is the one place to change.
import { readFileSync } from "node:fs";

export const builtFile = (name) => readFileSync(`.next/server/app/${name}`, "utf8");
export const builtPage = (path) => builtFile(path === "/" ? "index.html" : `${path.slice(1)}.html`);
export const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));

export const text = (h) =>
  h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ");
// A placeholder inside a sentence is wrapped in <mark>, which leaves stray spaces in the text; compare without whitespace.
export const has = (h, s) => text(h).replace(/\s/g, "").includes(s.replace(/\s/g, ""));
export const hrefs = (h) => [...h.matchAll(/<a[^>]+href="([^"]+)"/g)].map((m) => m[1]);
export const count = (h, re) => [...h.matchAll(re)].length;
export const header = (h) => h.match(/<header[\s\S]*?<\/header>/)[0];
export const main = (h) => h.match(/<main[\s\S]*?<\/main>/)[0];
