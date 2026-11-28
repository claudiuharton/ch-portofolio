import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { Bullets, Copy, Para, Section } from "@/components/copy";
import { DiagramFigure } from "@/components/diagram";
import { PageNav } from "@/components/page-nav";
import { caseStudies } from "@/content/case-studies";
import { offers } from "@/content/offers";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ offer: string }> };

// Only published offers get a page; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return offers.filter((o) => o.published).map((o) => ({ offer: o.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { offer: slug } = await params;
  const offer = offers.find((o) => o.slug === slug)!;
  return pageMeta({ title: `${offer.page.heading} · Harton Digital`, description: offer.page.description, path: `/${offer.slug}` });
}

const SECTIONS = ["Who it is for", "What you receive", "Price and duration", "How it runs", "Matching case study", "What is not included", "Common questions", "Next step"];

export default async function OfferPage({ params }: Props) {
  const { offer: slug } = await params;
  const offer = offers.find((o) => o.slug === slug)!;
  const p = offer.page;
  const study = caseStudies.find((c) => c.slug === offer.caseStudy)!;
  return (
    <>
    <div className="container-page pt-16">
      <div className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="rise max-w-[18ch] text-4xl font-semibold">{p.heading}</h1>
          <Para text={p.lead} className="rise mt-6 max-w-prose text-lg text-muted" />
        </div>
        {/* The two figures a buyer looks for first, set apart from the prose. */}
        <dl className="rise grid grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line lg:col-span-4 lg:grid-cols-1">
          <div className="bg-tint p-5">
            <dt className="text-sm text-muted">Price</dt>
            <dd className="mt-1 font-mono text-lg">{offer.price}</dd>
          </div>
          <div className="bg-surface p-5">
            <dt className="text-sm text-muted">Duration</dt>
            <dd className="mt-1 font-mono text-lg">{offer.duration}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-12">
        <DiagramFigure diagram={offer.diagram} />
      </div>
    </div>
    <PageNav titles={SECTIONS} />
    <div className="container-page pb-16">
      <div className="mt-10 space-y-12">
        <Section title="Who it is for">
          <Bullets items={p.audience} style="cards" />
        </Section>

        <Section title="What you receive">
          {p.receive.map((list) => (
            <div key={list.title ?? "all"}>
              {list.title && <h3 className="mt-6 text-lg font-semibold">{list.title}</h3>}
              <Bullets items={list.items} />
            </div>
          ))}
        </Section>

        <Section title="Price and duration">
          {p.price.map((para) => (
            <Para key={para} text={para} />
          ))}
          <p className="mt-4 font-mono text-sm text-muted">
            Availability: <Copy text={offer.availability} />
            {p.availabilityNote && ` ${p.availabilityNote}`}
          </p>
          {p.terms && (
            <>
              <h3 className="mt-8 text-lg font-semibold">{p.terms.title}</h3>
              <Bullets items={p.terms.items} />
            </>
          )}
        </Section>

        <Section title="How it runs">
          <Bullets items={p.steps} style="steps" />
        </Section>

        <Section title="Matching case study">
          <Para text={p.proof} />
          <p className="mt-4">
            <Link className="link" href={`/work/${study.slug}`}>
              {study.title}
            </Link>
          </p>
        </Section>

        <Section title="What is not included">
          <Bullets items={p.excluded} style="cross" />
        </Section>

        <Section title="Common questions">
          <div>
            {p.questions.map(({ q, a }) => (
              <details key={q} className="faq border-b border-line py-4 first:pt-0">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <Para text={a} className="mt-3" />
              </details>
            ))}
          </div>
        </Section>

        <Section title="Next step">
          <BookButton label={p.cta} />
        </Section>
      </div>
    </div>
    </>
  );
}
