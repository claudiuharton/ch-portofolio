import { splitPlaceholders } from "@/lib/placeholders";
import { sectionId } from "./page-nav";

// Renders a piece of copy, marking any owner placeholder in it.
export function Copy({ text }: { text: string }) {
  return (
    <>
      {splitPlaceholders(text).map((part, i) =>
        part.placeholder ? (
          <mark key={i} className="placeholder">
            {part.text}
          </mark>
        ) : (
          part.text
        ),
      )}
    </>
  );
}

// Lists, styled by what they say so a reader can tell them apart at a glance:
// "plain" for neutral facts, "check" for what is included, "cross" for what is not,
// "cards" for short parallel statements, "steps" for a numbered sequence.
// The class names are written out in full so Tailwind keeps their styles.
const listClass = { plain: "list-plain", check: "list-check", cross: "list-cross", cards: "list-cards", steps: "list-steps" };
type ListStyle = keyof typeof listClass;

export function Bullets({ items, style = "plain" }: { items: string[]; style?: ListStyle }) {
  const List = style === "steps" ? "ol" : "ul";
  return (
    // role="list": without native markers Safari stops announcing these as lists.
    <List role="list" className={`${listClass[style]} mt-4`}>
      {items.map((item) => (
        <li key={item}>
          <Copy text={item} />
        </li>
      ))}
    </List>
  );
}

export function Para({ text, className = "mt-4" }: { text: string; className?: string }) {
  return (
    <p className={className}>
      <Copy text={text} />
    </p>
  );
}

// A section laid out like a row of a specification sheet: its heading in a narrow
// left column, its content beside it. One column on small screens.
export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id={sectionId(title)} className="grid scroll-mt-20 gap-x-10 gap-y-3 border-t border-line pt-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="max-w-prose [&>:first-child]:mt-0">{children}</div>
    </section>
  );
}
