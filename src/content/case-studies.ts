// tests load this file directly with node, which cannot resolve the "@/" alias:
// keep imports here relative, with the .ts extension.
import type { Diagram } from "./diagram.ts";
import type { Offer } from "./offers.ts";

// Case studies, one per offer, with all the copy of each page under /work/<slug>.
// Home's proof strip reads the short fields. Text in square brackets is a placeholder
// for the owner (src/lib/placeholders.ts).
export type Block = {
  heading: string;
  note?: string;
  text?: string[];
  items?: string[];
  ordered?: boolean;
  after?: string[];
};

// A screenshot or video the owner still has to supply (a placeholder string), or the
// file once it exists under public/.
export type Media = string | { src: string; alt: string; width: number; height: number };

export type CaseStudy = {
  slug: string;
  title: string;
  offer: Offer["slug"];
  published: boolean;
  description: string;
  summary: string;
  diagram: Diagram;
  blocks: Block[];
  media: Media[];
  afterMedia?: Block[];
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "marketplace-engine",
    diagram: { kind: "hub", label: "Four roles, one platform", center: "The platform", spokes: ["Customer", "Mechanic", "Admin", "Finance"] },
    title: "A marketplace engine with payouts",
    offer: "marketplace",
    published: true,
    description:
      "How a booking, quoting and payout platform for a UK mobile-mechanic start-up was built, and what it now offers other service marketplaces.",
    summary:
      "A booking, quoting and payout platform built for a UK mobile-mechanic start-up. It is the engine behind the service marketplace build.",
    blocks: [
      {
        heading: "The problem",
        text: [
          "A customer wants a repair done at their address. Someone has to price the job, find a vetted mechanic who is free, take payment safely and pay the mechanic. Run by phone, each of those steps is a place where a job is lost or a payment goes wrong.",
        ],
      },
      {
        heading: "What was built",
        items: [
          "A customer requests work and adds their vehicle and address.",
          "Staff price the job line by line and send a quote with a choice of time slots.",
          "The customer accepts. The job goes to a pool, and a vetted mechanic takes it.",
          "The customer's card is held when the job is confirmed. Payment is taken when the work is done, and the mechanic is paid through Stripe Connect.",
          "Mechanics join by invitation and pass vetting and insurance checks before they can take a job.",
          "Refund requests, rescheduling and split jobs each have their own approved path.",
          "Public pages for each service and each location.",
        ],
      },
      {
        heading: "How it was built",
        items: [
          "Four roles: customer, mechanic, admin and finance. Refund approval belongs to finance alone. Payment is captured by the mechanic who finishes the job or by finance, so no admin account can move money.",
          "Staff actions that change data are written to an audit log that the database refuses to edit or delete.",
          "Two-factor sign-in, and data export and erasure for privacy requests.",
          "Job status can only move along allowed transitions. Rules about money are enforced in the database as well as in the code.",
          "A staging and a production environment, a release check before every production deploy, a rollback procedure and nightly backups.",
        ],
      },
      {
        heading: "Facts",
        note: "[CHECK: refresh these figures before launch.]",
        items: [
          "4 roles",
          "29 data models",
          "69 database migrations",
          "12 scheduled jobs",
          "About 160 recorded architecture decisions",
          "Built on Next.js, TypeScript, Postgres and Stripe Connect",
        ],
      },
    ],
    media: [
      "[SCREENSHOT: the quote screen with line items and time slots, personal data removed]",
      "[SCREENSHOT: the mechanic's list of available jobs]",
      "[SCREENSHOT: the admin audit log]",
    ],
    afterMedia: [
      {
        heading: "Status",
        note: "[CHECK: confirm this sentence.]",
        text: ["The platform runs in production. The start-up has not yet opened it to the public."],
      },
    ],
    outcome:
      "The same engine is available under licence for other in-person services. You get the flow above under your brand in four to six weeks.",
  },
  {
    slug: "ngo-operations-suite",
    diagram: { kind: "hub", label: "One sign-in for every app", center: "Sign-in provider", spokes: ["Recruitment", "Coaching", "Weekly meetings", "Events", "Link shortener", "Volunteers", "Portal", "Video library"] },
    title: "Ten apps, one sign-in",
    offer: "build",
    published: true,
    description: "A suite of operations apps for a Romanian NGO network, all behind a single sign-in provider built for it.",
    summary:
      "A suite of operations apps for a Romanian NGO network, each built to a fixed scope, all behind a single sign-in provider built for it.",
    blocks: [
      {
        heading: "The problem",
        text: [
          "The organisation ran recruitment, coaching, weekly meetings, events and volunteer work on separate tools, each with its own accounts and passwords. Staff changed every year. Nobody could say who had access to what.",
        ],
      },
      {
        heading: "What was built",
        note: "[CHECK: confirm this list.]",
        items: [
          "A sign-in provider that every staff-facing app uses. People sign in with a code sent by email. Admins also use a one-time code from an authenticator app.",
          "Access is granted per person and per app. There is no open sign-up.",
          "A recruitment pipeline for applicants, with a public application form.",
          "A coaching programme app.",
          "Weekly meetings: a landing page, check-in at the door and feedback.",
          "Event registrations with a staff dashboard.",
          "A link shortener with QR codes and visit statistics.",
          "A message gateway that queues SMS and email for the apps.",
          "A portal that shows each person the apps they may open and their notifications.",
          "A video library by level, with a record of who watched what.",
          "A first version of an app for volunteer work.",
        ],
      },
      {
        heading: "How it was built",
        items: [
          "The sign-in provider follows the OpenID Connect standard, so a new app is connected by configuration.",
          "One client module is copied into each app and pinned by a checksum test, so sign-in behaves the same everywhere.",
          "Each app is small and has its own repository. New work is delivered against a written spec with testable requirements.",
          "Every app has a knowledge note that says where things are, how the apps talk to each other and what must not be broken.",
        ],
      },
      {
        heading: "Facts",
        note: "[CHECK: refresh these figures before launch.]",
        items: ["1 sign-in provider, 8 apps connected to it", "10 apps in production", "Built with TypeScript, mostly Next.js on Vercel; the message gateway runs on its own server"],
      },
    ],
    media: [
      "[SCREENSHOT: the sign-in screen with the emailed code step]",
      "[SCREENSHOT: the portal page listing a person's apps, names removed]",
      "[SCREENSHOT: door check-in on a phone]",
    ],
    outcome:
      "Internal tools do not need a platform project. One defined slice at a time, each at a fixed price, adds up to a system.",
  },
  {
    slug: "receipts-ledger",
    diagram: { kind: "hub", label: "Six ways in, one ledger", center: "The ledger", spokes: ["File upload", "Phone scanning app", "Email", "e-Factura", "Cloud drive folder", "Bank feeds"] },
    title: "Receipts read by AI, checked by a person",
    offer: "audit",
    published: true,
    description:
      "A ledger that collects receipts and invoices from six sources, reads them with AI and prepares the monthly package for the accountant.",
    summary:
      "A ledger that collects a company's receipts, invoices and bank statements, reads them with AI, and prepares the monthly package for the accountant. Harton Digital built it for its own bookkeeping and uses it every day.",
    blocks: [
      {
        heading: "The problem",
        text: [
          "Every month a small company gathers receipts from phones, invoices from email and the tax authority's e-invoicing system, and statements from banks, then sends them to an accountant. Documents go missing, and nobody knows which payment covered which invoice until the accountant asks.",
        ],
      },
      {
        heading: "What was built",
        items: [
          "Six ways in: file upload, a phone scanning app, email, the Romanian e-Factura system, a cloud drive folder and bank feeds.",
          "Each document is read by an AI model, which extracts the supplier, date, amounts and type.",
          "Nothing counts until a person confirms it. A review queue shows what the model read next to the original file.",
          "Each document is matched to the bank line that paid it.",
          "A monthly package for the accountant: one merged PDF and registers as spreadsheets, including a list of what is still missing.",
          "A companion Android app that only scans.",
        ],
      },
      {
        heading: "How it was built",
        items: [
          "A document cannot be confirmed without a date and a payment method. That rule is enforced in the application and again in the database.",
          "A month cannot be marked as sent unless the package the owner saw still matches the ledger.",
          "The same file uploaded twice is stored once.",
          "Access is checked on every request. Stored access tokens for the connected services are encrypted.",
          "Backups are encrypted, and there is a written restore procedure.",
          "A daily job collects from every source. A source that is not connected is skipped and reported, and the rest of the run continues.",
        ],
      },
      {
        heading: "Facts",
        note: "[CHECK: refresh these figures before launch.]",
        items: [
          "5 document sources and bank feeds",
          "3 scheduled jobs: daily collection, a 15-minute catch-up and the monthly package",
          "Built with Next.js and TypeScript on Cloudflare Workers, with Postgres",
          "In daily use by the company that built it",
        ],
      },
    ],
    media: [
      "[SCREENSHOT: the review queue, with a receipt beside the extracted fields, amounts and names removed]",
      "[SCREENSHOT: the monthly package screen]",
      "[SCREENSHOT: the phone scanning app]",
    ],
    outcome:
      "This is what the audit looks for in your product: AI used where a person still decides, rules that hold in the database, and a way to recover when something fails.",
  },
  {
    slug: "delivery-pipeline",
    diagram: { kind: "flow", label: "The pipeline, start to finish", steps: ["Spec", "Precedent", "Build", "Gates", "Review panel", "Ship"] },
    title: "From spec to deploy",
    offer: "workshop",
    published: true,
    description:
      "The delivery pipeline behind Harton Digital's fixed prices: acceptance criteria, tests first, automated gates and a four-reviewer panel.",
    summary:
      "The delivery pipeline behind Harton Digital's fixed prices. It is the method the products on this site were built with, and the subject of the on-site workshop.",
    blocks: [
      {
        heading: "The problem",
        text: [
          "AI coding tools write code quickly. Left alone they also write code nobody asked for, miss how the codebase already does things, and report work as finished when it is not. Speed without a process produces more to review and less to trust.",
        ],
      },
      {
        heading: "How the pipeline works",
        ordered: true,
        items: [
          "Spec. Every change starts as written requirements in a form that can be tested. If a requirement cannot be tested, work stops until it can.",
          "Precedent. Before any code is written, the pipeline finds how the codebase already solves similar problems and which other parts the change touches.",
          "Build. Each requirement gets a failing test first. Then the least code that makes it pass.",
          "Gates. The project's own lint, type checks, tests and build run, followed by a scan for leaked secrets and a static security scan. A failing gate is fixed in the code. It is never switched off.",
          "Review panel. Four independent reviewers read the change: one for consistency with the codebase, one for architecture, one for security, one for whether every requirement is met and tested. Each finding is then checked against the code before it is accepted or dismissed.",
          "Ship. A pull request, the project's own checks, a merge, and a deploy through the project's own release pipeline. Never from a laptop.",
        ],
        after: ["The loop of gates and review runs at most three times. If something is still failing after that, it stops and a person decides."],
      },
      {
        heading: "What keeps it honest",
        items: [
          "Each main repository has a knowledge note: where things are, the main flows, what must not be broken, and the commit it was checked against.",
          "Failures are reported as they happened. A step that was skipped is reported as skipped.",
          "I review the report of every change, and the pipeline stops for a person when a check stays red.",
        ],
      },
      {
        heading: "In practice",
        note: "[CHECK: confirm or remove these figures.]",
        items: [
          "The marketplace engine: about 380 commits on the main branch between July and November 2026, from about 350 merged pull requests.",
          "The receipts ledger: 60 merged pull requests in October and November 2026.",
        ],
      },
    ],
    media: [
      "[DEMO VIDEO]",
      "[SCREENSHOT: a pull request showing the requirement table and gate results, from one of Harton Digital's own repositories]",
    ],
    outcome: "Your team can work this way on your own codebase.",
  },
];
