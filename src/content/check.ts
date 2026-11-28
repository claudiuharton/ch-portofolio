import type { CaseStudy } from "./case-studies.ts";
import type { Offer } from "./offers.ts";

// Structural rules for the content: every offer page has its eight sections, four to
// six questions and a case study that points back to it and is published with it.
// Returns what is wrong.
export function contentProblems(offers: Offer[], caseStudies: CaseStudy[]): string[] {
  const problems: string[] = [];
  const empty = (v: unknown) => (Array.isArray(v) ? v.length === 0 || v.some(empty) : typeof v !== "string" || v.trim() === "");
  for (const o of offers) {
    const p = o.page;
    const sections: Record<string, unknown> = {
      "who it is for": p.audience,
      "what you receive": p.receive.flatMap((l) => l.items),
      "price and duration": p.price,
      "how it runs": p.steps,
      "matching case study": p.proof,
      "what is not included": p.excluded,
      "common questions": p.questions.flatMap((x) => [x.q, x.a]),
      "call to action": p.cta,
    };
    for (const [name, value] of Object.entries(sections)) if (empty(value)) problems.push(`${o.slug}: section "${name}" is missing or empty`);
    if (p.questions.length < 4 || p.questions.length > 6) problems.push(`${o.slug}: has ${p.questions.length} questions, needs 4 to 6`);
    const study = caseStudies.find((c) => c.slug === o.caseStudy);
    if (study?.offer !== o.slug) problems.push(`${o.slug}: no case study is paired with it`);
    else if (study.published !== o.published) problems.push(`${o.slug}: it and its case study must be published together, because each links to the other`);
  }
  for (const c of caseStudies)
    if (offers.find((o) => o.slug === c.offer)?.caseStudy !== c.slug) problems.push(`${c.slug}: no offer is paired with it`);
  return problems;
}
