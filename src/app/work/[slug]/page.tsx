import Image from "next/image";
import Link from "next/link";
import { Bullets, Copy, Para, Section } from "@/components/copy";
import { DiagramFigure } from "@/components/diagram";
import { PageNav } from "@/components/page-nav";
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

// The closing section; also the last "On this page" link.
const OUTCOME = "What this means for you";

function BlockSection({ block }: { block: Block }) {
  return (
    <Section title={block.heading}>
      {block.note && <Para text={block.note} className="mt-3 text-sm" />}
      {block.text?.map((para) => (
        <Para key={para} text={para} />
      ))}
      {block.items && <Bullets items={block.items} style={block.ordered ? "steps" : "plain"} />}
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
    <>
    <div className="container-page pt-16">
      <p className="rise text-sm text-muted">
        <Link className="link" href="/work">
          Work
        </Link>{" "}
        / Case study
      </p>
      <h1 className="rise mt-3 max-w-[20ch] text-4xl font-semibold">{study.title}</h1>
      <Para text={study.summary} className="rise mt-6 max-w-prose text-lg text-muted" />

      <div className="mt-12">
        <DiagramFigure diagram={study.diagram} />
      </div>
    </div>
    <PageNav titles={[...study.blocks, ...(study.afterMedia ?? [])].map((b) => b.heading).concat(OUTCOME)} />
    <div className="container-page pb-16">
      <div className="mt-10 space-y-12">
        {study.blocks.map((block) => (
          <BlockSection key={block.heading} block={block} />
        ))}

        <section aria-label="Screens">
          <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {study.media.map((m) =>
              typeof m === "string" ? (
                <li key={m} className="hatch flex aspect-video items-center rounded border border-line bg-surface p-5 text-sm">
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

        <Section title={OUTCOME}>
          <Para text={study.outcome} />
          <p className="mt-4">
            <Link className="link" href={`/${offer.slug}`}>
              {offer.page.heading}
            </Link>
          </p>
        </Section>
        <nav aria-label="More case studies" className="border-t border-line pt-8">
          <p className="text-sm text-muted">More work</p>
          <ul role="list" className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {caseStudies
              .filter((c) => c.published && c.slug !== study.slug)
              .map((c) => (
                <li key={c.slug}>
                  <Link className="link" href={`/work/${c.slug}`}>
                    {c.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </div>
    </>
  );
}