import { Para, Section } from "@/components/copy";
import { Portrait } from "@/components/portrait";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "About · Harton Digital",
  description:
    "Harton Digital is the company of Claudiu Harton, a fullstack engineer with ten years inside European product teams. You work with him directly.",
  path: "/about",
});

export default function About() {
  return (
    <div className="container-page py-16">
      <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="rise max-w-[18ch] text-4xl font-semibold">One senior engineer, working in the open.</h1>
          <p className="rise mt-6 max-w-prose text-lg text-muted" style={{ "--i": 1 } as React.CSSProperties}>
            Harton Digital is my company. I am Claudiu Harton, a fullstack engineer based in Romania. For ten years I
            have worked inside product teams in European retail and e-commerce, pensions and payments, and industrial
            energy software.
          </p>
        </div>
        <div className="lg:col-span-5">
          <Portrait index={2} />
        </div>
      </div>

      <div className="mt-20 space-y-12">
        <Section title="What I am strongest at">
          <Para text="Payments and marketplaces; sign-in, roles and permissions across several applications; taking a product from nothing to production with tests and a deployment you can trust; using AI coding tools inside a disciplined delivery process, with reviews and security checks on every change." />
        </Section>
        <Section title="How I work">
          <Para text="Fixed scope in writing, a fixed price, weekly working software, and plain reporting when something slips." />
        </Section>
        <Section title="Capacity">
          <Para text="I take a limited number of engagements. Current availability is shown on each offer page." />
        </Section>
        <Section title="Elsewhere">
          <p className="flex flex-wrap gap-6">
            <a className="link" href={site.links.linkedin}>
              LinkedIn
            </a>
            <a className="link" href={site.links.github}>
              GitHub
            </a>
          </p>
        </Section>
      </div>
    </div>
  );
}
