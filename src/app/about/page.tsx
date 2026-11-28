import Image from "next/image";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import photo from "@/assets/claudiu-harton.png";

export const metadata = pageMeta({
  title: "About · Harton Digital",
  description:
    "Harton Digital is the company of Claudiu Harton, a fullstack engineer with ten years inside European product teams. You work with him directly.",
  path: "/about",
});

export default function About() {
  return (
    <div className="container-page py-16">
      <h1 className="max-w-[20ch] text-3xl font-semibold">One senior engineer, working in the open.</h1>
      <div className="mt-10 flex flex-wrap items-start gap-10">
        <Image src={photo} alt="Claudiu Harton" width={224} height={224} priority className="rounded" />
        <div className="min-w-0 max-w-prose flex-1 basis-80">
          <p className="text-lg">
            Harton Digital is my company. I am Claudiu Harton, a fullstack engineer based in Romania. For ten years I
            have worked inside product teams in European retail and e-commerce, pensions and payments, and industrial
            energy software.
          </p>

          <h2 className="mt-10 text-xl font-semibold">What I am strongest at</h2>
          <p className="mt-4">
            Payments and marketplaces; sign-in, roles and permissions across several applications; taking a product
            from nothing to production with tests and a deployment you can trust; using AI coding tools inside a
            disciplined delivery process, with reviews and security checks on every change.
          </p>

          <h2 className="mt-10 text-xl font-semibold">How I work</h2>
          <p className="mt-4">
            Fixed scope in writing, a fixed price, weekly working software, and plain reporting when something slips.
          </p>

          <h2 className="mt-10 text-xl font-semibold">Capacity</h2>
          <p className="mt-4">I take a limited number of engagements. Current availability is shown on each offer page.</p>

          <p className="mt-10 flex flex-wrap gap-6">
            <a className="link" href={site.links.linkedin}>
              LinkedIn
            </a>
            <a className="link" href={site.links.github}>
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
