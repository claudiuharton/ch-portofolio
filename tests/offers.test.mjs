// Checks the offer pages and case studies against the acceptance criteria in
// knowledge/specs/ch-portofolio/02-offer-pages-and-case-studies.md. `yarn test` builds first.
import { test } from "node:test";
import assert from "node:assert/strict";
import { builtPage, has, hrefs, main, manifest as prerendered, text } from "./helpers.mjs";
import { offers } from "../src/content/offers.ts";
import { caseStudies } from "../src/content/case-studies.ts";
import { contentProblems } from "../src/content/check.ts";
import { site } from "../src/config/site.ts";
import { checkProductionBuild, findPlaceholders, splitPlaceholders } from "../src/lib/placeholders.ts";

const strings = (v) => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);
// Page tests cover published entries only: an unpublished pair has no page.
const live = { offers: offers.filter((o) => o.published), caseStudies: caseStudies.filter((c) => c.published) };
const offerPages = Object.fromEntries(live.offers.map((o) => [o.slug, builtPage(`/${o.slug}`)]));
const workPages = Object.fromEntries(live.caseStudies.map((c) => [c.slug, builtPage(`/work/${c.slug}`)]));
const all = { ...offerPages, ...workPages };

const SECTIONS = ["Who it is for", "What you receive", "Price and duration", "How it runs", "Matching case study", "What is not included", "Common questions", "Next step"];

test("AC1 + AC3: offer and case-study pages are statically generated; unknown addresses are not rendered on demand", () => {
  assert.deepEqual(offers.map((o) => o.slug), ["audit", "build", "marketplace", "workshop"]);
  assert.deepEqual(caseStudies.map((c) => c.slug), ["marketplace-engine", "ngo-operations-suite", "receipts-ledger", "delivery-pipeline"]);
  for (const o of live.offers) assert.ok(prerendered.routes[`/${o.slug}`], `/${o.slug}`);
  for (const c of live.caseStudies) assert.ok(prerendered.routes[`/work/${c.slug}`], `/work/${c.slug}`);
  // `fallback: false` means a slug outside the generated list gets the 404 page.
  assert.equal(prerendered.dynamicRoutes["/[offer]"].fallback, false);
  assert.equal(prerendered.dynamicRoutes["/work/[slug]"].fallback, false);
});

test("AC2: every offer page has the eight sections, in order, each with a heading", () => {
  for (const o of live.offers) {
    const headings = [...main(offerPages[o.slug]).matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => text(m[1]).trim());
    assert.deepEqual(headings, SECTIONS, o.slug);
  }
});

test("AC4: all copy, prices, questions and answers are in the HTML without JavaScript", () => {
  for (const o of live.offers) {
    for (const s of strings(o.page)) if (s !== o.page.description) assert.ok(has(offerPages[o.slug], s), `/${o.slug} is missing: ${s.slice(0, 60)}`);
    assert.equal([...offerPages[o.slug].matchAll(/<details/g)].length, o.page.questions.length, `${o.slug} questions use <details>`);
  }
  for (const c of live.caseStudies) {
    for (const s of [c.title, c.summary, c.outcome, ...strings(c.blocks), ...strings(c.afterMedia), ...c.media.filter((m) => typeof m === "string")]) assert.ok(has(workPages[c.slug], s), `/work/${c.slug} is missing: ${s.slice(0, 60)}`);
  }
});

test("AC5: title, description, canonical and Open Graph tags follow the metadata table", () => {
  const expected = [
    ...live.offers.map((o) => [`/${o.slug}`, o.page.heading, o.page.description, offerPages[o.slug]]),
    ...live.caseStudies.map((c) => [`/work/${c.slug}`, c.title, c.description, workPages[c.slug]]),
  ];
  assert.deepEqual(expected.map((e) => e[1]), ["Code and delivery audit", "Fixed-price build", "Service marketplace build", "On-site AI delivery workshop", "A marketplace engine with payouts", "Ten apps, one sign-in", "Receipts read by AI, checked by a person", "From spec to deploy"]);
  for (const [path, heading, description, h] of expected) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/'/g, "&#x27;");
    const title = `${heading} · Harton Digital`;
    assert.ok(h.includes(`<title>${esc(title)}</title>`), `${path} title`);
    assert.ok(h.includes(`<meta name="description" content="${esc(description)}"`), `${path} description`);
    assert.ok(h.includes(`<link rel="canonical" href="${site.url}${path}"`), `${path} canonical`);
    assert.ok(h.includes(`<meta property="og:title" content="${esc(title)}"`), `${path} og:title`);
    assert.ok(h.includes(`<meta property="og:description" content="${esc(description)}"`), `${path} og:description`);
    assert.ok(h.includes(`<meta property="og:url" content="${site.url}${path}"`), `${path} og:url`);
    assert.ok(h.includes(`<meta property="og:image" content="${site.url}/opengraph-image"`), `${path} og:image`);
  }
});

test("AC6: each offer links to its case study and back, and every internal link is a built page", () => {
  const pairs = { audit: "receipts-ledger", build: "ngo-operations-suite", marketplace: "marketplace-engine", workshop: "delivery-pipeline" };
  for (const o of live.offers) {
    assert.equal(o.caseStudy, pairs[o.slug]);
    assert.ok(hrefs(main(offerPages[o.slug])).includes(`/work/${pairs[o.slug]}`), `/${o.slug} links to its case study`);
    assert.ok(hrefs(main(workPages[pairs[o.slug]])).includes(`/${o.slug}`), `${pairs[o.slug]} links back to /${o.slug}`);
  }
  for (const [slug, h] of Object.entries(all))
    for (const u of hrefs(h).filter((u) => u.startsWith("/"))) assert.ok(prerendered.routes[u], `${slug}: ${u} must not 404`);
});

const priceSection = (o) => main(offerPages[o.slug]).split(/<h2[^>]*>/).find((part) => part.startsWith("Price and duration"));

test("AC7: prices, durations and terms in the price section are exactly the agreed ones", () => {
  const must = {
    audit: ["€3,000 to €5,000, fixed", "The audit takes one to two weeks", "within 60 days of the read-out, half the audit fee is credited against it"],
    build: ["€6,000 to €10,000, fixed, for four to six weeks of work", "The guarantee is on scope and price"],
    marketplace: ["€12,000 to €20,000 for the build, fixed, in four to six weeks", "Then a monthly licence of", "which covers hosting, updates and security fixes"],
    workshop: ["€2,500 to €3,500 a day, so €5,000 to €7,000 for the two-day format", "Up to 12 developers", "Travel is billed at cost", "Remote delivery is possible on request"],
  };
  for (const o of live.offers) for (const s of must[o.slug]) assert.ok(has(priceSection(o), s), `/${o.slug} price section: ${s}`);
  assert.ok(has(main(offerPages.build), "30 days of fixes for defects after launch"));
  for (const s of ["One day", "Two days"]) assert.ok(text(main(offerPages.workshop)).includes(s));
  // The short price shown on Home and the price paragraph on the page must agree.
  for (const o of live.offers) {
    const [low, high] = o.price.match(/[\d,]+/g);
    assert.ok(o.page.price[0].startsWith(`€${low} to €${high.length < low.length ? low.slice(0, low.length - high.length) + high : high}`), `${o.slug}: Home says ${o.price}, the page says ${o.page.price[0].slice(0, 30)}`);
  }
});

test("AC8: the availability line from the data sits in the price section", () => {
  for (const o of live.offers) assert.ok(text(priceSection(o)).includes(`Availability: ${o.availability}`), `/${o.slug} availability`);
});

test("AC9: the call to action is the shared button, and the only one in the page body", () => {
  for (const o of live.offers) {
    const buttons = [...main(offerPages[o.slug]).matchAll(/<a[^>]+class="[^"]*bg-accent[^"]*"[^>]*>([^<]*)<\/a>/g)].map((m) => m[1]);
    assert.deepEqual(buttons, [o.page.cta], `/${o.slug}`);
    assert.equal(main(offerPages[o.slug]).includes("<button"), false);
  }
  assert.deepEqual(offers.map((o) => o.page.cta), ["Book an audit call", "Book an audit call", "Book an audit call", "Book a workshop call"]);
});

test("AC10: the content check passes on the real data and fails on each kind of broken data", () => {
  assert.deepEqual(contentProblems(offers, caseStudies), []);
  const [a, ...rest] = offers;
  const broken = (page) => contentProblems([{ ...a, page: { ...a.page, ...page } }, ...rest], caseStudies);
  for (const page of [{ audience: [] }, { receive: [{ items: [] }] }, { price: [""] }, { steps: [] }, { proof: " " }, { excluded: [] }, { cta: "" }])
    assert.equal(broken(page).length, 1, JSON.stringify(page));
  assert.match(broken({ questions: a.page.questions.slice(0, 3) })[0], /3 questions/);
  assert.match(broken({ questions: [...a.page.questions, ...a.page.questions] })[0], /12 questions/);
  assert.match(contentProblems([{ ...a, caseStudy: "nope" }, ...rest], caseStudies).join(), /audit: no case study/);
  assert.match(contentProblems(offers, [...caseStudies, { ...caseStudies[0], slug: "orphan" }]).join(), /orphan: no offer/);
  assert.match(contentProblems([{ ...a, published: false }, ...rest], caseStudies).join(), /audit: it and its case study must be published together/);
  assert.equal(live.offers.length, 4, "all four offers are published");
});

test("AC11: placeholders are marked on the page and stop a production build", () => {
  assert.deepEqual(splitPlaceholders("Fee [PRICE: monthly] applies. [CHECK]"), [
    { text: "Fee ", placeholder: false },
    { text: "[PRICE: monthly]", placeholder: true },
    { text: " applies. ", placeholder: false },
    { text: "[CHECK]", placeholder: true },
  ]);
  assert.deepEqual(findPlaceholders({ a: { b: ["fine", "x [DEMO VIDEO] y"] }, c: "[LEGAL NAME]" }), ["a.b.1: [DEMO VIDEO]", "c: [LEGAL NAME]"]);
  assert.deepEqual(findPlaceholders("a new kind [TODO: later] and [SCREENSHOT the queue]"), [": [TODO: later]", ": [SCREENSHOT the queue]"]);
  const data = { site, offers, caseStudies };
  assert.throws(() => checkProductionBuild("production", data), /placeholder\(s\) must be resolved before a production build:\n  - site\.company\.legalName: \[LEGAL NAME\]/);
  assert.doesNotThrow(() => checkProductionBuild("production", { a: "ready [as written]", n: 1, o: null }));
  for (const env of [undefined, "preview", "development"]) assert.doesNotThrow(() => checkProductionBuild(env, data), `${env} builds must pass`);
  // Every placeholder in the copy is rendered inside a <mark>.
  for (const [slug, h] of Object.entries(all)) {
    const data = offers.find((o) => o.slug === slug) ?? caseStudies.find((c) => c.slug === slug);
    const tokens = findPlaceholders(data).map((f) => f.slice(f.indexOf(": ") + 2));
    assert.ok(tokens.length > 0, `${slug} still has owner placeholders`);
    const marked = [...h.matchAll(/<mark class="placeholder">([\s\S]*?)<\/mark>/g)].map((m) => text(m[1]));
    for (const token of tokens) assert.ok(marked.includes(token), `${slug}: ${token} is not marked`);
  }
});

test("Design: every diagram has content, and every in-page link has a section to land on", () => {
  for (const d of [...offers, ...caseStudies].map((x) => x.diagram)) {
    assert.ok(d.label, "diagram caption");
    assert.ok((d.kind === "flow" ? d.steps : [d.center, ...d.spokes]).every((x) => x.trim()) && (d.steps ?? d.spokes).length >= 3, d.label);
  }
  for (const [slug, h] of Object.entries(all)) {
    const ids = [...h.matchAll(/ id="([^"]*)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${slug}: duplicate ids`);
    const anchors = hrefs(h).filter((u) => u.startsWith("#"));
    assert.ok(anchors.length >= 4, `${slug}: has an "On this page" strip`);
    for (const a of anchors) assert.ok(a.length > 1 && ids.includes(a.slice(1)), `${slug}: ${a} has no section`);
  }
});

test("AC13: no page promises a client result; the only guarantee is on scope and price", () => {
  for (const [slug, h] of Object.entries(all)) {
    const t = text(main(h));
    assert.doesNotMatch(t, /\b(you will save|save you|increase your revenue|more revenue|\d+\s?% (faster|cheaper|more)|\d+x (faster|more)|guaranteed results?|we guarantee|ROI)\b/i, slug);
    for (const m of t.matchAll(/guarantee[a-z]*/gi)) assert.match(t.slice(m.index, m.index + 60), /^guarantee is on scope and price/, `${slug}: "${t.slice(m.index - 30, m.index + 40)}"`);
  }
});
