import Image from "next/image";
import Link from "next/link";
import { Bullets, Copy, Para, Section } from "@/components/copy";
import type { Block } from "@/content/case-studies";
import { caseStudies } from "@/content/case-studies";
import { offers } from "@/content/offers";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

// Only published case studies get a page; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.filter((c) => c.published).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug)!;
  return pageMeta({ title: `${study.title} · Harton Digital`, description: study.description, path: `/work/${study.slug}` });
}

function BlockSection({ block }: { block: Block }) {
  return (
    <Section title={block.heading}>
      {block.note && <Para text={block.note} className="mt-3 text-sm" />}
      {block.text?.map((para) => (
        <Para key={para} text={para} />
      ))}
      {block.items && <Bullets items={block.items} ordered={block.ordered} />}
      {block.after?.map((para) => (
        <Para key={para} text={para} />
      ))}
    </Section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug)!;
  const offer = offers.find((o) => o.slug === study.offer)!;
  return (
    <div className="container-page py-16">
      <p className="eyebrow">Case study</p>
      <h1 className="mt-3 max-w-[22ch] text-3xl font-semibold">{study.title}</h1>
      <Para text={study.summary} className="mt-6 max-w-prose text-lg text-muted" />

      <div className="mt-14 max-w-prose space-y-14">
        {study.blocks.map((block) => (
          <BlockSection key={block.heading} block={block} />
        ))}

        <section aria-label="Screens">
          <ul className="space-y-4">
            {study.media.map((m) =>
              typeof m === "string" ? (
                <li key={m} className="rounded border border-line bg-surface px-5 py-8 text-sm">
                  <Copy text={m} />
                </li>
              ) : (
                <li key={m.src}>
                  <Image src={m.src} alt={m.alt} width={m.width} height={m.height} className="rounded border border-line" />
                </li>
              ),
            )}
          </ul>
        </section>

        {study.afterMedia?.map((block) => (
          <BlockSection key={block.heading} block={block} />
        ))}

        <Section title="What this means for you">
          <Para text={study.outcome} />
          <p className="mt-4">
            <Link className="link" href={`/${offer.slug}`}>
              {offer.page.heading}
            </Link>
          </p>
        </Section>
      </div>
    </div>
  );
}
