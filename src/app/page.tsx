import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { caseStudies } from "@/content/case-studies";
import { offers, type Offer } from "@/content/offers";
import { pageMeta } from "@/lib/meta";
import photo from "@/assets/claudiu-harton.png";

export const metadata = pageMeta({
  title: "Harton Digital · Production software at a fixed price",
  description:
    "Audits, fixed-price builds, marketplace builds and on-site AI workshops from one senior engineer. Working, tested software in weeks, at a price agreed up front.",
  path: "/",
});

const steps = [
  ["Audit", "I read your code and how you ship it. You get a report, a priority list and a fixed quote."],
  ["Build", "A written scope, a fixed price, a date. You see working software every week."],
  ["Run", "You take the code in-house, or Harton Digital hosts and maintains it for a monthly fee."],
];

// The first three offers are the ladder; the workshop stands beside it.
const ladder = offers.filter((o) => o.slug !== "workshop");
const workshop = offers.find((o) => o.slug === "workshop")!;

// The ladder is drawn as a staircase on wide screens: each step starts further right
// and is filled more strongly than the one before, as the commitment grows.
const stair = [
  "lg:col-start-1 lg:col-end-7 lg:row-start-1 bg-surface",
  "lg:col-start-3 lg:col-end-9 lg:row-start-2 bg-tint",
  "lg:col-start-5 lg:col-end-13 lg:row-start-3 bg-accent text-accent-fg",
];

// The proof strip is a four-cell grid with two wide and two narrow cells.
const bento = ["lg:col-span-4 bg-tint", "lg:col-span-2 bg-surface", "lg:col-span-2 hatch bg-surface", "lg:col-span-4 bg-surface"];

function OfferBody({ offer: o, onAccent = false }: { offer: Offer; onAccent?: boolean }) {
  return (
    <>
      <p className={`font-mono text-sm ${onAccent ? "" : "text-muted"}`}>
        {o.price} · {o.duration}
      </p>
      <h3 className="mt-3 text-xl font-semibold">{o.name}</h3>
      <p className="mt-2 max-w-prose">{o.summary}</p>
      <p className="mt-4">
        <Link className={onAccent ? "underline underline-offset-4 hover:no-underline" : "link"} href={o.published ? `/${o.slug}` : "/contact"}>
          {o.published ? "See what you get" : "Ask about this"}
          <span className="sr-only">: {o.name}</span>
        </Link>
      </p>
    </>
  );
}

export default function Home() {
  return (
    <>
      <section className="container-page grid items-center gap-x-12 gap-y-10 pb-16 pt-12 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-7">
          <h1 className="rise text-4xl font-semibold">Production software at a fixed price, delivered in weeks.</h1>
          <p className="rise mt-6 max-w-prose text-lg text-muted" style={{ "--i": 1 } as React.CSSProperties}>
            Harton Digital audits, builds and runs web products for companies that need them working, tested and live. One
            senior engineer does the work. An AI-assisted delivery pipeline is what makes a fixed price possible.
          </p>
          <div className="rise mt-8" style={{ "--i": 2 } as React.CSSProperties}>
            <BookButton />
          </div>
        </div>
        <div className="rise relative mx-auto w-full max-w-xs lg:col-span-5 lg:max-w-sm" style={{ "--i": 3 } as React.CSSProperties}>
          <div aria-hidden className="absolute -bottom-4 -right-4 left-8 top-8 rounded border border-accent" />
          <Image src={photo} alt="Claudiu Harton" priority sizes="(min-width: 1024px) 24rem, 20rem" className="relative aspect-[4/5] w-full rounded object-cover" />
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-semibold">Start small. Commit when you have seen the work.</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <ol role="list" className="grid gap-4 lg:contents">
            {ladder.map((o, i) => (
              <li key={o.slug} className={`stair-in rounded border border-line ${stair[i] ?? "bg-surface"}`}>
                <div className="stair-hover p-6 lg:p-8">
                  <OfferBody offer={o} onAccent={i === 2} />
                </div>
              </li>
            ))}
          </ol>
          <aside aria-label="Alongside the ladder" className="rounded border border-dashed border-line p-6 lg:col-start-9 lg:col-end-13 lg:row-span-2 lg:row-start-1 lg:self-start">
            <p className="text-sm text-muted">Alongside any step</p>
            <div className="mt-4">
              <OfferBody offer={workshop} />
            </div>
          </aside>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-semibold">Work you can inspect</h2>
        <ul role="list" className="mt-10 grid gap-4 lg:grid-cols-6">
          {caseStudies.map((c, i) => (
            <li key={c.slug} className={`lift flex min-h-40 flex-col justify-between gap-8 rounded border border-line p-6 ${bento[i % bento.length]}`}>
              <p className="font-mono text-sm text-muted">{offers.find((o) => o.slug === c.offer)!.name}</p>
              <h3 className="text-xl font-semibold">
                {c.published ? (
                  <Link className="no-underline hover:underline hover:underline-offset-4" href={`/work/${c.slug}`}>
                    {c.title}
                  </Link>
                ) : (
                  c.title
                )}
              </h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-semibold">How an engagement runs</h2>
        <ol role="list" className="timeline mt-10 grid gap-x-0 gap-y-8 sm:grid-cols-3">
          {steps.map(([name, body]) => (
            <li key={name} className="pr-8 pt-5">
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="mt-2 text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page grid gap-x-12 gap-y-4 py-16 lg:grid-cols-12">
        <h2 className="text-2xl font-semibold lg:col-span-4">Who does the work</h2>
        <div className="lg:col-span-8">
          <p className="max-w-prose text-lg">
            I am Claudiu Harton. I have spent ten years building software for European retail, financial services and
            energy companies, and I have taken my own products from the first commit to production. When you hire
            Harton Digital, you work with me directly.
          </p>
        </div>
      </section>

      <section className="mt-8 bg-accent text-accent-fg">
        <div className="container-page flex flex-wrap items-center justify-between gap-8 py-14">
          <p className="max-w-[26ch] text-2xl font-semibold">The price does not change unless the scope changes in writing.</p>
          <BookButton tone="inverse" />
        </div>
      </section>
    </>
  );
}
