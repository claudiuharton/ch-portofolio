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
      <h1 className="text-3xl font-semibold">Work you can inspect</h1>
      <ul className="mt-10 max-w-prose border-t border-line">
        {caseStudies
          .filter((c) => c.published)
          .map((c) => (
            <li key={c.slug} className="border-b border-line py-6">
              <h2 className="text-xl font-semibold">
                <Link className="link" href={`/work/${c.slug}`}>
                  {c.title}
                </Link>
              </h2>
              <p className="mt-2 text-muted">{c.summary}</p>
            </li>
          ))}
      </ul>
    </div>
  );
}
