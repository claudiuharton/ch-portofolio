import { splitPlaceholders } from "@/lib/placeholders";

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

export function Bullets({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={`mt-4 space-y-2 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}>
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
export function Section({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-8 gap-x-10 gap-y-2 border-t border-line pt-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <h2 className="text-lg font-semibold lg:pt-1">{title}</h2>
      <div className="max-w-prose [&>:first-child]:mt-0">{children}</div>
    </section>
  );
}
