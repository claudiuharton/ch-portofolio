// The offers, in ladder order. Home reads this list; each offer page (spec 02)
// sets `published: true` when its route exists, which also adds it to the navigation.
export type Offer = {
  slug: "audit" | "build" | "marketplace" | "workshop";
  name: string;
  nav: string;
  price: string;
  duration: string;
  summary: string;
  availability: string;
  published: boolean;
};

export const offers: Offer[] = [
  {
    slug: "audit",
    name: "Audit",
    nav: "Audit",
    price: "€3,000–5,000",
    duration: "1–2 weeks",
    summary: "A written review of your product's code and delivery, with a fixed-price quote for the fixes.",
    availability: "[AVAILABILITY: next start date]",
    published: false,
  },
  {
    slug: "build",
    name: "Fixed-price build",
    nav: "Build",
    price: "€6,000–10,000",
    duration: "4–6 weeks",
    summary: "One defined slice of product, tested and deployed, with 30 days of fixes.",
    availability: "[AVAILABILITY: next start date]",
    published: false,
  },
  {
    slug: "marketplace",
    name: "Marketplace build",
    nav: "Marketplace",
    price: "€12,000–20,000 plus a monthly licence",
    duration: "4–6 weeks",
    summary: "A two-sided marketplace on a proven engine, under your brand.",
    availability: "[AVAILABILITY: next start date]",
    published: false,
  },
  {
    slug: "workshop",
    name: "On-site AI workshop",
    nav: "Workshop",
    price: "€2,500–3,500 a day",
    duration: "1 or 2 days",
    summary: "One or two days with your developers, on your codebase.",
    availability: "[AVAILABILITY: next start date]",
    published: false,
  },
];
