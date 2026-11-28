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

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
