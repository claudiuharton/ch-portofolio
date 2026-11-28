import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { Bullets, Copy, Para, Section } from "@/components/copy";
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

export default async function OfferPage({ params }: Props) {
  const { offer: slug } = await params;
  const offer = offers.find((o) => o.slug === slug)!;
  const p = offer.page;
  const study = caseStudies.find((c) => c.slug === offer.caseStudy)!;
  return (
    <div className="container-page py-16">
      <h1 className="max-w-[20ch] text-3xl font-semibold">{p.heading}</h1>
      <Para text={p.lead} className="mt-6 max-w-prose text-lg text-muted" />

      <div className="mt-14 max-w-prose space-y-14">
        <Section title="Who it is for">
          <Bullets items={p.audience} />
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
          <Bullets items={p.steps} ordered />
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
          <Bullets items={p.excluded} />
        </Section>

        <Section title="Common questions">
          <div className="mt-4 border-t border-line">
            {p.questions.map(({ q, a }) => (
              <details key={q} className="border-b border-line py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <Para text={a} className="mt-3" />
              </details>
            ))}
          </div>
        </Section>

        <Section title="Next step">
          <div className="mt-6">
            <BookButton label={p.cta} />
          </div>
        </Section>
      </div>
    </div>
  );
}
