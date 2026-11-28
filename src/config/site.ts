// tests/site.test.mjs loads this file directly with node, which cannot resolve the "@/" alias:
// keep imports here relative, with the .ts extension.
import { caseStudies } from "../content/case-studies.ts";
import { offers } from "../content/offers.ts";

// One place for facts about the company and the site. The four company values are
// owner inputs: replace the bracketed placeholders before launch.
export const site = {
  name: "Harton Digital",
  url: "https://harton.digital",
  description:
    "Harton Digital audits, builds and runs web products at a fixed price. One senior engineer does the work, with an AI-assisted delivery pipeline.",
  email: "claudiu@harton.digital",
  links: { linkedin: "https://www.linkedin.com/in/claudiuharton", github: "https://github.com/claudiuharton" },
  ogImage: { alt: "Harton Digital: production software at a fixed price", size: { width: 1200, height: 630 } },
  company: { legalName: "[LEGAL NAME]", cui: "[CUI]", regNo: "[REG NO]", office: "[REGISTERED OFFICE]" },
} as const;

// Every page of the site. Navigation and the sitemap are built from this list, so a
// page appears in them only once it is published. Spec 02 publishes the offer pages
// and adds /work.
export type Page = { path: string; label: string; nav: boolean; published: boolean };

export const pages: Page[] = [
  { path: "/", label: "Home", nav: false, published: true },
  ...offers.map((o) => ({ path: `/${o.slug}`, label: o.nav, nav: true, published: o.published })),
  { path: "/work", label: "Work", nav: true, published: false },
  ...caseStudies.map((c) => ({ path: `/work/${c.slug}`, label: c.title, nav: false, published: c.published })),
  { path: "/about", label: "About", nav: true, published: true },
  { path: "/contact", label: "Contact", nav: false, published: true },
  { path: "/privacy", label: "Privacy", nav: false, published: true },
];
