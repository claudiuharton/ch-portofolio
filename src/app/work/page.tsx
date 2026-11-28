import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Work · Harton Digital",
  description: "Three products and the method behind them, each described in enough detail to judge the engineering.",
  path: "/work",
});

export default function Work() {
  return (
    <div className="container-page py-16">
      <h1 className="rise text-4xl font-semibold">Work you can inspect</h1>
      <ul role="list" className="mt-12 border-t border-line">
        {caseStudies
          .filter((c) => c.published)
          .map((c) => (
            <li key={c.slug} className="grid gap-x-10 gap-y-2 border-b border-line py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <h2 className="text-2xl font-semibold">
                <Link className="link" href={`/work/${c.slug}`}>
                  {c.title}
                </Link>
              </h2>
              <p className="max-w-prose text-muted">{c.summary}</p>
            </li>
          ))}
      </ul>
    </div>
  );
}
