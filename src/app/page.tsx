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

function OfferRow({ offer: o }: { offer: Offer }) {
  return (
    <div className="grid gap-x-8 gap-y-2 sm:grid-cols-[14rem_1fr_auto]">
      <h3 className="text-xl font-semibold">{o.name}</h3>
      <div>
        <p className="font-mono text-sm text-muted">
          {o.price} · {o.duration}
        </p>
        <p className="mt-2 max-w-prose">{o.summary}</p>
      </div>
      <Link className="link self-start" href={o.published ? `/${o.slug}` : "/contact"}>
        {o.published ? "See what you get" : "Ask about this"}
        <span className="sr-only">: {o.name}</span>
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="container-page py-16 sm:py-24">
        <h1 className="max-w-[18ch] text-3xl font-semibold">Production software at a fixed price, delivered in weeks.</h1>
        <p className="mt-6 max-w-prose text-lg text-muted">
          Harton Digital audits, builds and runs web products for companies that need them working, tested and live. One
          senior engineer does the work. An AI-assisted delivery pipeline is what makes a fixed price possible.
        </p>
        <div className="mt-8">
          <BookButton />
        </div>
      </section>

      <section className="container-page py-12">
        <h2 className="text-2xl font-semibold">Start small. Commit when you have seen the work.</h2>
        <ol className="mt-8 border-t border-line">
          {ladder.map((o) => (
            <li key={o.slug} className="border-b border-line py-6">
              <OfferRow offer={o} />
            </li>
          ))}
        </ol>
        <aside aria-label="Alongside the ladder" className="mt-10 rounded border border-line bg-surface px-5 py-6">
          <p className="eyebrow">Alongside any step</p>
          <div className="mt-3">
            <OfferRow offer={workshop} />
          </div>
        </aside>
      </section>

      <section className="container-page py-12">
        <h2 className="text-2xl font-semibold">Work you can inspect</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {caseStudies.map((c) => (
            <li key={c.slug} className="border-l-2 border-accent pl-5">
              <h3 className="text-lg font-semibold">
                {c.published ? (
                  <Link className="link" href={`/work/${c.slug}`}>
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

      <section className="container-page py-12">
        <h2 className="text-2xl font-semibold">How an engagement runs</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {steps.map(([name, body], i) => (
            <li key={name}>
              <p className="eyebrow">Step {i + 1}</p>
              <h3 className="mt-2 text-xl font-semibold">{name}</h3>
              <p className="mt-2 text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page py-12">
        <h2 className="text-2xl font-semibold">Who does the work</h2>
        <div className="mt-8 flex flex-wrap items-start gap-8">
          <Image src={photo} alt="Claudiu Harton" width={144} height={144} className="rounded-full" />
          <div className="min-w-0 max-w-prose flex-1 basis-72">
            <p>
              I am Claudiu Harton. I have spent ten years building software for European retail, financial services and
              energy companies, and I have taken my own products from the first commit to production. When you hire
              Harton Digital, you work with me directly.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <p className="max-w-prose text-xl font-semibold">The price does not change unless the scope changes in writing.</p>
        <div className="mt-6">
          <BookButton />
        </div>
      </section>
    </>
  );
}
