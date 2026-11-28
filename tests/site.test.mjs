// Checks the built site against the acceptance criteria in
// knowledge/specs/ch-portofolio/01-foundation.md. Run after `yarn build`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { offers } from "../src/content/offers.ts";
import { caseStudies } from "../src/content/case-studies.ts";
import { site, pages } from "../src/config/site.ts";
import { bookingLink } from "../src/lib/booking.ts";
import tailwind from "../tailwind.config.js";

const ROUTES = ["/", "/about", "/contact", "/privacy"];
// Run the suite twice to prove both states of the booking button: once on a build
// without NEXT_PUBLIC_BOOKING_URL, once with it set for both the build and the tests.
const BOOKING = process.env.NEXT_PUBLIC_BOOKING_URL;
const count = (h, re) => [...h.matchAll(re)].length;
const header = (h) => h.match(/<header[\s\S]*?<\/header>/)[0];
// Next.js writes each statically generated page to .next/server/app at build time.
// This layout is internal to Next 16; if an upgrade moves it, this is the one place to change.
const built = (name) => readFileSync(`.next/server/app/${name}`, "utf8");
const html = Object.fromEntries(ROUTES.map((r) => [r, built(r === "/" ? "index.html" : `${r.slice(1)}.html`)]));
const prerendered = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8")).routes;

const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/\s+/g, " ");
const hrefs = (h) => [...h.matchAll(/<a[^>]+href="([^"]+)"/g)].map((m) => m[1]);

test("AC1: the four routes are statically generated", () => {
  for (const r of ROUTES) assert.ok(prerendered[r], `${r} is not prerendered`);
});

test("AC2: copy, prices and links are in the HTML without JavaScript", () => {
  assert.match(text(html["/"]), /Production software at a fixed price, delivered in weeks\./);
  assert.match(text(html["/"]), /€3,000–5,000/);
  assert.match(text(html["/about"]), /One senior engineer, working in the open\./);
  assert.match(text(html["/contact"]), /Talk about an audit/);
  assert.match(text(html["/privacy"]), /no cookies/i);
});

test("AC3: every page has its own title, description, canonical and Open Graph tags", () => {
  const titles = new Set();
  for (const r of ROUTES) {
    const h = html[r];
    const title = h.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, `${r} has no title`);
    titles.add(title);
    assert.match(h, /<meta name="description" content="[^"]{40,}"/, `${r} description`);
    assert.ok(h.includes(`<link rel="canonical" href="${site.url}${r === "/" ? "" : r}"`), `${r} canonical`);
    assert.match(h, /<link rel="icon" href="\/icon\.svg/, `${r} favicon`);
    for (const p of ["og:title", "og:description", "og:image"]) assert.ok(h.includes(`property="${p}"`), `${r} ${p}`);
  }
  assert.equal(titles.size, ROUTES.length, "titles must differ per page");
  const sitemap = built("sitemap.xml.body");
  for (const r of ROUTES) assert.ok(sitemap.includes(`<loc>${site.url}${r === "/" ? "" : r}</loc>`), `sitemap ${r}`);
  assert.match(built("robots.txt.body"), /Sitemap: https:\/\/harton\.digital\/sitemap\.xml/);
});

test("AC4: shared layout: logo, navigation without dead links, one primary button, footer", () => {
  for (const r of ROUTES) {
    const h = html[r];
    assert.match(h, /<a[^>]+aria-label="Harton Digital, home"[^>]+href="\/"|<a[^>]+href="\/"[^>]+aria-label="Harton Digital, home"/, `${r} logo link`);
    assert.equal(count(header(h), /Book an audit call/g), 1, `${r} has one primary button in the header`);
    assert.deepEqual(hrefs(header(h)).filter((u) => u !== "/" && u !== bookingLink(BOOKING).href), pages.filter((p) => p.nav && p.published).map((p) => p.path), `${r} navigation`);
    assert.ok(hrefs(h).includes("/privacy"), `${r} footer privacy link`);
    for (const v of Object.values(site.company)) assert.ok(text(h).includes(v), `${r} footer shows ${v}`);
  }
  const internal = new Set(ROUTES.flatMap((r) => hrefs(html[r])).filter((u) => u.startsWith("/")));
  for (const u of internal) assert.ok(prerendered[u], `${u} must not 404`);
  assert.ok(hrefs(header(html["/"])).includes("/about"), "About is in the navigation");
});

test("AC5: the booking button is never a dead link", () => {
  assert.deepEqual(bookingLink(undefined), { href: "/contact", external: false });
  assert.deepEqual(bookingLink(""), { href: "/contact", external: false });
  assert.deepEqual(bookingLink("https://calendar.app.google/x"), { href: "https://calendar.app.google/x", external: true });
  assert.deepEqual(bookingLink("http://calendar.app.google/x"), { href: "/contact", external: false });
  assert.deepEqual(bookingLink("calendar.app.google/x"), { href: "/contact", external: false });
  assert.deepEqual(bookingLink("javascript:alert(1)"), { href: "/contact", external: false });
  // The rendered button follows bookingLink: a new tab only for the external calendar URL.
  for (const r of ROUTES) {
    const button = header(html[r]).match(/<a[^>]*>Book an audit call<\/a>/)[0];
    if (BOOKING) assert.ok(button.includes(`href="${BOOKING}"`) && button.includes('target="_blank"') && button.includes('rel="noopener noreferrer"'), button);
    else assert.ok(button.includes('href="/contact"') && !button.includes("target="), button);
  }
});

test("AC6 + AC16: Home sections in order, fed by the offers and case-study data", () => {
  const t = text(html["/"]);
  const order = [
    "Production software at a fixed price, delivered in weeks.",
    "Start small. Commit when you have seen the work.",
    "Work you can inspect",
    "How an engagement runs",
    "Who does the work",
    "The price does not change unless the scope changes in writing.",
  ].map((s) => t.indexOf(s));
  assert.ok(order.every((i) => i >= 0), `missing section: ${order}`);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.equal(count(html["/"], />Book an audit call</g), 3, "header, hero and closing buttons");
  for (const step of ["I read your code and how you ship it.", "You see working software every week.", "hosts and maintains it for a monthly fee."]) assert.ok(t.includes(step), step);
  assert.match(html["/"], /<img[^>]+alt="Claudiu Harton"/);
  const ladder = html["/"].match(/<ol[\s\S]*?<\/ol>/)[0];
  for (const o of offers) {
    assert.equal(ladder.includes(`>${o.name}<`), o.slug !== "workshop", `${o.name}: the workshop stands beside the ladder, the others are in it`);
    assert.ok(new RegExp(`<a[^>]+href="${o.published ? "/" + o.slug : "/contact"}"[^>]*>[^<]*<span[^>]*>: (<!-- -->)?${o.name}</span>`).test(html["/"]), `${o.name} has a link`);
  }
  assert.equal(offers.length, 4);
  for (const o of offers) {
    assert.deepEqual(Object.keys(o), ["slug", "name", "nav", "price", "duration", "summary", "availability", "published"]);
    for (const v of Object.values(o)) assert.ok(v !== "", `${o.slug} has no empty field`);
    assert.ok(t.includes(o.duration) && t.includes(o.summary), `Home reads ${o.slug} from the data`);
  }
  assert.equal(caseStudies.length, 4);
  for (const o of offers) for (const v of [o.name, o.price]) assert.ok(t.includes(v), `Home shows ${v}`);
  for (const c of caseStudies) {
    assert.ok(t.includes(c.title), `Home shows ${c.title}`);
    assert.ok(offers.some((o) => o.slug === c.offer), `${c.slug} matches an offer`);
  }
});

test("AC7: About carries sector experience, strengths, photo and links, and no CV download", () => {
  const h = html["/about"];
  const t = text(h);
  assert.match(t, /retail and e-commerce, pensions and payments, and industrial energy software/);
  assert.match(t, /payments and marketplaces/i);
  assert.match(h, /<img[^>]+alt="Claudiu Harton"[^>]+src="\/_next\/image/, "photo goes through the image optimiser");
  assert.ok(count(t, /,/g) < 25, "no long technology lists");
  assert.ok(hrefs(h).includes(site.links.linkedin) && hrefs(h).includes(site.links.github));
  assert.doesNotMatch(h, /download|\.pdf|curriculum/i);
});

test("AC8: Contact shows the button, the email as text and no form", () => {
  const h = html["/contact"];
  assert.ok(text(h).includes(site.email));
  assert.ok(hrefs(h).includes(site.links.linkedin));
  assert.doesNotMatch(h, /<form/);
  // With a calendar URL the page carries its own button; without one the header button already points here.
  assert.equal(count(h, />Book an audit call</g), BOOKING ? 2 : 1);
  for (const v of Object.values(site.company)) assert.ok(count(text(h), new RegExp(v.replace(/[[\]]/g, "\\$&"), "g")) >= 2, `Contact shows ${v} besides the footer`);
});

test("AC9: Privacy states controller, no cookies, analytics, booking service and contact", () => {
  const t = text(html["/privacy"]);
  for (const re of [/controller/i, /no cookies/i, /aggregate/i, /calendar/i, new RegExp(site.email.replace(".", "\\."))]) assert.match(t, re);
  assert.ok(t.includes(site.company.legalName));
  assert.match(t, /which page was viewed, the referring site, and the country, browser and device type/);
});

test("AC10: company identification comes from one config object", () => {
  assert.deepEqual(Object.keys(site.company), ["legalName", "cui", "regNo", "office"]);
});

const css = readFileSync("src/app/globals.css", "utf8");
const tokens = (block) => Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

test("AC11: tokens are defined once, both themes meet AA, motion preference is respected", () => {
  const dark = css.match(/prefers-color-scheme:\s*dark\)\s*\{\s*:root\s*\{([^}]+)\}/)?.[1];
  const light = css.match(/:root\s*\{([^}]+)\}/)?.[1];
  assert.ok(light && dark, "light and dark token blocks");
  assert.equal(tokens(light).accent, "#2553a5");
  for (const t of [tokens(light), tokens(dark)]) {
    assert.deepEqual(Object.keys(t).sort(), Object.keys(tokens(light)).sort());
    for (const [fg, bg] of [["fg", "bg"], ["fg", "surface"], ["muted", "bg"], ["muted", "surface"], ["accent", "bg"], ["accent", "surface"], ["accent-fg", "accent"]])
      assert.ok(contrast(t[fg], t[bg]) >= 4.5, `${fg} on ${bg}: ${contrast(t[fg], t[bg]).toFixed(2)}`);
  }
  // Type families, type scale and radii are defined once, in the Tailwind theme, replacing its defaults.
  for (const k of ["colors", "fontFamily", "fontSize", "borderRadius"]) assert.ok(Object.keys(tailwind.theme[k]).length >= 2, k);
  for (const [name, value] of Object.entries(tailwind.theme.colors)) assert.ok(/^(transparent|currentColor|var\(--[a-z-]+\))$/.test(value), `colour ${name} must come from a token`);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /:focus-visible/);
});

test("AC12: Vercel Web Analytics only; nothing loaded from other hosts", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.ok(pkg.dependencies["@vercel/analytics"]);
  assert.match(readFileSync("src/app/layout.tsx", "utf8"), /<Analytics\s*\/>/);
  for (const r of ROUTES) assert.doesNotMatch(html[r], /<(?!a\s|meta\s|link rel="canonical")[a-z]+[^>]+(src|href|srcset)="https?:\/\/(?!harton\.digital)/i, `${r} loads a third-party resource`);
});

test("AC14 + AC15: the Vite app and the AWS workflow are gone", () => {
  for (const f of ["src/claudiu-portfolio.tsx", "src/App.tsx", "src/ThemeContext.tsx", "vite.config.ts", "index.html", ".github/workflows/deploy-to-aws.yml"]) assert.ok(!existsSync(f), f);
  assert.doesNotMatch(readFileSync("package.json", "utf8"), /vite/);
});

test("AC17: README says what the site is, how to run it and where copy lives", () => {
  const readme = readFileSync("README.md", "utf8");
  for (const s of ["yarn dev", "src/content", "src/config/site.ts", "Vercel"]) assert.ok(readme.includes(s), s);
  assert.ok(readme.split("\n").length < 50, "the README stays short");
});
