// tests/site.test.mjs loads this file directly with node, which cannot resolve the "@/" alias:
// keep imports here relative, with the .ts extension.
import type { Offer } from "./offers.ts";

// Case studies, one per offer. Slugs and titles follow spec 02. Home's proof strip reads this list; spec 02 adds
// the pages under /work/<slug> and sets `published: true`.
export type CaseStudy = { slug: string; title: string; offer: Offer["slug"]; published: boolean };

export const caseStudies: CaseStudy[] = [
  {
    slug: "marketplace-engine",
    title: "A marketplace engine with payouts",
    offer: "marketplace",
    published: false,
  },
  {
    slug: "ngo-operations-suite",
    title: "Ten apps, one sign-in",
    offer: "build",
    published: false,
  },
  {
    slug: "receipts-ledger",
    title: "Receipts read by AI, checked by a person",
    offer: "audit",
    published: false,
  },
  {
    slug: "delivery-pipeline",
    title: "From spec to deploy",
    offer: "workshop",
    published: false,
  },
];
