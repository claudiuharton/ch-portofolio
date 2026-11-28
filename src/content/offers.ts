// The offers, in ladder order, with all the copy of each offer page. Home reads the
// short fields; src/app/[offer]/page.tsx renders `page`. Text in square brackets, such
// as [CHECK: …], is a placeholder for the owner: it shows marked on previews and stops
// a production build (src/lib/placeholders.ts).
import type { Diagram } from "./diagram.ts";

export type List = { title?: string; items: string[] };

export type OfferPage = {
  heading: string;
  description: string;
  lead: string;
  availabilityNote?: string;
  cta: string;
  audience: string[];
  receive: List[];
  price: string[];
  terms?: List;
  steps: string[];
  proof: string;
  excluded: string[];
  questions: { q: string; a: string }[];
};

export type Offer = {
  slug: "audit" | "build" | "marketplace" | "workshop";
  name: string;
  nav: string;
  price: string;
  duration: string;
  summary: string;
  availability: string;
  published: boolean;
  caseStudy: "marketplace-engine" | "ngo-operations-suite" | "receipts-ledger" | "delivery-pipeline";
  diagram: Diagram;
  page: OfferPage;
};

export const offers: Offer[] = [
  {
    slug: "audit",
    name: "Audit",
    nav: "Audit",
    price: "€3,000–5,000",
    duration: "1–2 weeks",
    summary: "A written review of your product's code and delivery, with a fixed-price quote for the fixes.",
    availability: "[AVAILABILITY: next audit start date]",
    published: true,
    caseStudy: "receipts-ledger",
    diagram: { kind: "hub", label: "What the audit report covers", center: "Your product", spokes: ["Architecture", "Security", "Tests", "Dependencies", "Release process", "Readiness for AI tooling"] },
    page: {
      heading: "Code and delivery audit",
      description:
        "A fixed-price review of your product's code and release process. Written report, ranked findings and a fixed quote for the fixes, in one to two weeks.",
      lead: "Find out what is wrong with your product, what to fix first and what the fixes cost. One to two weeks, at a fixed price.",
      cta: "Book an audit call",
      audience: [
        "You have a product in production and releases have become slow or risky.",
        "You inherited a codebase from an agency or a freelancer and need to know what you own.",
        "You are about to invest in a rewrite or a new team and want a second opinion first.",
        "Your developers use AI coding tools and you want to know where that is safe and where it is not.",
      ],
      receive: [
        {
          items: [
            "A written report covering architecture, security, tests, dependencies, the release process and readiness for AI tooling.",
            "Findings ranked by risk and by the cost of fixing them. Each one points to the file or the step where it occurs.",
            "A fixed-price quote for the fixes that matter most.",
            "A 90-minute read-out with your team, with time for questions.",
            "The report is yours to keep and to share with any other supplier.",
          ],
        },
      ],
      price: [
        "€3,000 to €5,000, fixed. The price depends on the size of the codebase and is agreed in writing before the audit starts. The audit takes one to two weeks.",
        "If you order a build within 60 days of the read-out, half the audit fee is credited against it.",
      ],
      steps: [
        "A 30-minute call. You describe the product and what worries you. Harton Digital confirms the scope and the price in writing.",
        "A confidentiality agreement is signed. You give read access to the repository and the release pipeline, and to a staging environment if you have one.",
        "I read the code, run it, and follow one change through your release process from commit to production. I use an AI-assisted pipeline to cover more of the codebase in the time. Every finding in the report is one I have checked against the code myself.",
        "You receive the report and the quote.",
        "The read-out. Your team can challenge any finding.",
      ],
      proof:
        "The audit checks your product against the standards Harton Digital builds to. The receipts ledger shows those standards on a working product: access checks on every request, rules enforced in the database, backups that have a restore procedure.",
      excluded: [
        "Fixing the findings. That is quoted in the report as a separate fixed-price build.",
        "Penetration testing or a compliance certification.",
        "Load testing against production.",
        "Native mobile apps, unless agreed in the scope.",
      ],
      questions: [
        {
          q: "Do you need access to production?",
          a: "No. Read access to the repository and the pipeline is enough. A staging environment helps if you have one.",
        },
        {
          q: "Will our code be sent to an AI provider?",
          a: "[CHECK: state exactly which tool and plan is used and what its data terms say.] Parts of the code are read with an AI coding tool under commercial terms that exclude training on your code. If your policy does not allow that, say so on the first call and the audit runs without it. It then takes longer and the price reflects that.",
        },
        {
          q: "Which technologies do you cover?",
          a: "TypeScript, React, Next.js, Vue, Nuxt, Node.js, Java with Spring Boot, and Postgres. Ask about anything else before booking.",
        },
        {
          q: "What if the audit finds nothing serious?",
          a: "Then the report says so, with the evidence. The price is the same. You paid for a clear answer.",
        },
        {
          q: "Who does the work?",
          a: "I do. Harton Digital is one senior engineer with ten years of enterprise experience. Nothing is subcontracted.",
        },
        {
          q: "Are we obliged to order the fixes from you?",
          a: "No. The report is written so that any competent team can act on it.",
        },
      ],
    },
  },
  {
    slug: "build",
    name: "Fixed-price build",
    nav: "Build",
    price: "€6,000–10,000",
    duration: "4–6 weeks",
    summary: "One defined slice of product, tested and deployed, with 30 days of fixes.",
    availability: "[AVAILABILITY: next build start date]",
    published: true,
    caseStudy: "ngo-operations-suite",
    diagram: { kind: "flow", label: "How a build runs", steps: ["Written scope", "Failing test", "Code", "Weekly demo", "Launch", "30 days of fixes"] },
    page: {
      heading: "Fixed-price build",
      description:
        "One working slice of your product, tested and deployed, in four to six weeks. The price is agreed in writing before work starts.",
      lead: "One working slice of your product, tested and running in production, in four to six weeks. The price is agreed in writing before work starts.",
      availabilityNote: "Harton Digital takes on two builds per quarter.",
      cta: "Book an audit call",
      audience: [
        "You know what the first version of your product has to do and can describe it in a page.",
        "Your company needs an internal tool and the team has no time to build it.",
        "An audit named a part of your product that should be rebuilt.",
      ],
      receive: [
        {
          items: [
            "A web application with sign-in, roles and permissions.",
            "Payments where the product needs them.",
            "An admin area for your own staff.",
            "Automated tests for every agreed requirement.",
            "A release pipeline with a staging and a production environment.",
            "The source code in your own repository from the first day.",
            "A short handover document: how to run it, how to release it, what not to break.",
            "30 days of fixes for defects after launch.",
          ],
        },
      ],
      price: [
        "€6,000 to €10,000, fixed, for four to six weeks of work. [DECIDE: payment schedule.]",
        "The guarantee is on scope and price. The scope is written down as testable requirements before work starts. The price does not change unless you change the scope in writing.",
      ],
      steps: [
        "A scoping call, then a written scope. Each requirement is stated so that it can be tested.",
        "I build it. Each requirement gets a failing test first, then the code. Security scans and an automated review run before anything is merged. This pipeline is what makes the price possible.",
        "A demo on staging every week. You see working software, and you can correct course early.",
        "Launch to production.",
        "30 days of fixes for anything that does not meet the written scope.",
      ],
      proof: "A suite of operations apps for a Romanian NGO network, built one fixed scope at a time and all behind one sign-in.",
      excluded: [
        "Native mobile apps.",
        "Brand design from scratch. The build uses your existing brand or a clean standard component set.",
        "Writing your content.",
        "Open-ended support after the 30 days. That is available for a monthly fee. [PRICE: monthly support fee]",
        "Third-party costs such as hosting, payment fees and email delivery. These are billed to you directly by the providers.",
      ],
      questions: [
        {
          q: "Who owns the code?",
          a: "You do, in full, once the build is paid. It is in your repository from the first day.",
        },
        {
          q: "What happens if we change our mind halfway?",
          a: "You describe the change. Harton Digital prices it and states its effect on the date. Work on it starts when you agree in writing.",
        },
        {
          q: "What is it built with?",
          a: "By default Next.js, TypeScript and Postgres, hosted on Vercel. If your team has a different standard, raise it on the scoping call.",
        },
        {
          q: "What do you need from us?",
          a: "One person who can decide, for about an hour a week. Slow decisions are the usual cause of a late project.",
        },
        {
          q: "What happens after the 30 days?",
          a: "Your own team takes over with the handover document, or you add monthly support.",
        },
        {
          q: "Can you work inside our team's process?",
          a: "Yes. I can work in your repository and follow your pull-request rules.",
        },
      ],
    },
  },
  {
    slug: "marketplace",
    name: "Marketplace build",
    nav: "Marketplace",
    price: "€12,000–20,000 plus a monthly licence",
    duration: "4–6 weeks",
    summary: "A two-sided marketplace on a proven engine, under your brand.",
    availability: "[AVAILABILITY: next marketplace start date]",
    published: true,
    caseStudy: "marketplace-engine",
    diagram: { kind: "flow", label: "The job flow you get", steps: ["Request", "Quote", "Accept", "Provider takes the job", "Card held", "Payment and payout"] },
    page: {
      heading: "Service marketplace build",
      description:
        "A two-sided service marketplace under your brand, with bookings, quotes and provider payouts. Live in four to six weeks on a licensed engine.",
      lead: "A two-sided service marketplace under your brand, live in four to six weeks. Customers request work, providers get paid, and you take your fee on each job.",
      cta: "Book an audit call",
      audience: [
        "You are starting a marketplace for a service that is delivered in person: repairs, home services, care, tuition, inspections.",
        "You already have providers and customers and still run bookings by phone and spreadsheet.",
        "It is not for marketplaces that sell goods. There is no stock, basket or shipping.",
      ],
      receive: [
        {
          items: [
            "A web application on your domain, in your brand.",
            "Four roles: customer, provider, admin and finance.",
            "The full job flow: a customer requests work, your staff send a quote, the customer accepts, a provider takes the job, the customer's card is held, and payment is taken when the job is done.",
            "Provider onboarding by invitation, with vetting steps and payouts through Stripe Connect. [CHECK: confirm how payouts are set up.]",
            "A platform fee you set, refunds, and invoices.",
            "Email notifications for each step.",
            "Two-factor sign-in, an audit log of every staff action, and data export and erasure for privacy requests.",
            "Public pages for your services and locations, built to be found in search.",
            "A staging and a production environment.",
          ],
        },
      ],
      price: [
        "€12,000 to €20,000 for the build, fixed, in four to six weeks. Then a monthly licence of [PRICE: monthly licence fee], which covers hosting, updates and security fixes.",
      ],
      terms: {
        title: "What you own and what you license",
        items: [
          "You own your brand, your data and your relationships with customers and providers. You can export your data at any time.",
          "The marketplace engine stays the property of Harton Digital and is licensed to you for the monthly fee. That is why the build costs a fraction of a custom one.",
          "A price to buy the source code outright is available on request.",
          "If Harton Digital stops trading, the code is handed over to you. This is written into the contract.",
        ],
      },
      steps: [
        "A scoping call. You describe your service, your fee and how a job should flow.",
        "A written scope listing what the engine does as it stands and every change you need, with one fixed price.",
        "I set up your deployment and make the changes. You get a demo on staging every week.",
        "Launch on your domain.",
        "The monthly licence starts at launch.",
      ],
      proof:
        "The engine was built for a UK mobile-mechanic start-up and runs in production there. [CHECK: confirm this wording.]",
      excluded: [
        "Finding your providers and customers. A marketplace needs both sides, and software does not bring them.",
        "Native mobile apps.",
        "Goods, stock and shipping.",
        "Your terms and conditions and any licence your sector requires. You bring those.",
        "Payment provider fees, which Stripe charges you directly.",
        "Changes to the job flow after launch. These are quoted at a fixed price.",
      ],
      questions: [
        {
          q: "Why a licence and not a one-off sale?",
          a: "A custom marketplace of this depth is a long and expensive project. Licensing an engine that already works gets you live in weeks. If you later want to own the code, there is a buy-out price.",
        },
        {
          q: "What happens to our data if we leave?",
          a: "You export it and take it with you. The data is yours.",
        },
        {
          q: "Is our marketplace shared with other clients?",
          a: "No. [CHECK: confirm.] Each client has its own deployment and its own database.",
        },
        {
          q: "Which countries and currencies does it support?",
          a: "[CHECK: list the supported countries and currencies.] Payouts follow what Stripe Connect supports in your country. This is confirmed on the scoping call before any price is agreed.",
        },
        {
          q: "Can the job flow be changed for our service?",
          a: "Yes. The scope lists every change and its price before work starts.",
        },
        {
          q: "Who looks after it once it is live?",
          a: "I do. [DECIDE: support hours and response times to state here.]",
        },
      ],
    },
  },
  {
    slug: "workshop",
    name: "On-site AI workshop",
    nav: "Workshop",
    price: "€2,500–3,500 a day",
    duration: "1 or 2 days",
    summary: "One or two days with your developers, on your codebase.",
    availability: "[AVAILABILITY: next free workshop dates]",
    published: true,
    caseStudy: "delivery-pipeline",
    diagram: { kind: "flow", label: "What the team practises", steps: ["Spec", "Precedent", "Tests first", "Gates", "Review", "Pull request"] },
    page: {
      heading: "On-site AI delivery workshop",
      description:
        "One or two days on site with your developers, on your codebase: specs, tests first, automated gates and review, from ticket to pull request.",
      lead: "One or two days with your developers, on your own codebase. The team takes a real ticket from a written spec to a reviewed pull request, using the pipeline Harton Digital delivers its own fixed-price work with.",
      cta: "Book a workshop call",
      audience: [
        "A development team of 4 to 12 people who already use AI coding assistants, each in their own way.",
        "An engineering manager who wants one agreed, safe way of working with them.",
        "It is not an introduction for non-technical staff.",
      ],
      receive: [
        {
          title: "One day",
          items: [
            "The method, in the morning: a spec with testable requirements, a search for how the codebase already does similar things, tests before code, automated gates, and a review panel.",
            "Hands-on work in the afternoon, in your repository, on a ticket you choose.",
            "The pipeline configuration files, set up for that repository, to keep.",
            "The slides and a written summary.",
          ],
        },
        {
          title: "Two days",
          items: [
            "Everything in the one-day format.",
            "Knowledge notes for your repository, so the tools start from what your team already knows.",
            "Security and secret-scanning gates added to the pipeline.",
            "A second ticket, taken further by the team with less help.",
            "A one-page set of team rules that you agree on in the room.",
          ],
        },
      ],
      price: [
        "€2,500 to €3,500 a day, so €5,000 to €7,000 for the two-day format. Up to 12 developers. Travel is billed at cost. Workshops are held on site. Remote delivery is possible on request.",
      ],
      steps: [
        "A preparation call with the engineering manager. You choose the repository and the tickets.",
        "A confidentiality agreement is signed and I read the repository beforehand, so the day starts in your code.",
        "The workshop, at your office.",
        "[CHECK: confirm.] A short follow-up call two weeks later, for the questions that come up in real use.",
      ],
      proof: "The pipeline taught in the workshop is the one that built the products on this site.",
      excluded: [
        "Licences for the AI tools. Each developer needs their own. [CHECK: state the tool and plan each participant needs.]",
        "Rolling the pipeline out across all your repositories.",
        "Ongoing coaching after the workshop.",
        "Any promise about how much faster your team will be. That depends on your code and your people.",
      ],
      questions: [
        {
          q: "Which tools does the workshop use?",
          a: "[CHECK: confirm] The pipeline is built on Claude Code. The method (specs, tests first, gates, review) carries over to other tools.",
        },
        {
          q: "Does our code leave our machines?",
          a: "Your developers work on their own laptops with their own tool accounts, under your company's terms with the tool provider. I see the code under the confidentiality agreement.",
        },
        {
          q: "What does the repository need?",
          a: "It has to run locally, and it helps a great deal if it has tests and a release pipeline. If it has neither, the first hour of the afternoon is spent adding the minimum.",
        },
        {
          q: "In which language is it held?",
          a: "English. Romanian on request.",
        },
        {
          q: "Can it be done remotely?",
          a: "On request. On site works better, because people ask more when they are in the room.",
        },
        {
          q: "Who runs it?",
          a: "I do, in person.",
        },
      ],
    },
  },
];
