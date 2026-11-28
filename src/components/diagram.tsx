import type { Diagram } from "@/content/diagram";

// Diagrams drawn from the page's own content. Each one is complete as static markup;
// where the browser supports scroll-driven animation, it assembles itself as it
// scrolls into view (see .diagram rules in globals.css).

function Figure({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="diagram rounded border border-line bg-surface p-6 sm:p-8">
      <figcaption className="text-sm text-muted">{label}</figcaption>
      {children}
    </figure>
  );
}

// A sequence: the steps of a process, joined by a line, read left to right
// (top to bottom on a phone).
function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <Figure label={label}>
      <ol role="list" className="flow mt-6">
        {steps.map((step, i) => (
          <li key={step} style={{ "--i": i } as React.CSSProperties}>
            <span aria-hidden className="flow-node" />
            <span className="flow-label">{step}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

// One thing in the middle and everything connected to it.
function Hub({ label, center, spokes }: { label: string; center: string; spokes: string[] }) {
  // Geometry of the drawing, in viewBox units. SIDE is the room for a label on each side.
  const W = 800;
  const SIDE = 260;
  const BOX = 90;
  const H = Math.max(220, Math.ceil(spokes.length / 2) * 54 + 40);
  const cx = W / 2;
  const cy = H / 2;
  const half = Math.ceil(spokes.length / 2);
  const points = spokes.map((name, i) => {
    const left = i < half;
    const row = left ? i : i - half;
    const rows = left ? half : spokes.length - half;
    return { name, left, x: left ? SIDE : W - SIDE, y: (H / (rows + 1)) * (row + 1) };
  });
  return (
    <Figure label={label}>
      {/* On a phone the drawing would be too small to read, so the same content is a list. */}
      <p className="mt-4 font-semibold sm:hidden">{center}</p>
      <ul role="list" className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted sm:hidden">
        {spokes.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${center}: ${spokes.join(", ")}`} className="mt-4 hidden w-full sm:block">
        {points.map((p, i) => (
          <g key={p.name} style={{ "--i": i } as React.CSSProperties}>
            <path className="hub-line" pathLength={1} d={`M ${cx + (p.left ? -BOX : BOX)} ${cy} C ${cx + (p.left ? -BOX - 40 : BOX + 40)} ${cy}, ${p.x + (p.left ? 50 : -50)} ${p.y}, ${p.x + (p.left ? 8 : -8)} ${p.y}`} />
            <rect className="hub-dot" x={p.x - 4} y={p.y - 4} width={8} height={8} />
            <text className="hub-text" x={p.x + (p.left ? -14 : 14)} y={p.y + 5} textAnchor={p.left ? "end" : "start"}>
              {p.name}
            </text>
          </g>
        ))}
        <rect className="hub-center" x={cx - BOX} y={cy - 26} width={BOX * 2} height={52} rx={2} />
        <text className="hub-center-text" x={cx} y={cy + 5} textAnchor="middle">
          {center}
        </text>
      </svg>
    </Figure>
  );
}

export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  return diagram.kind === "flow" ? <Flow {...diagram} /> : <Hub {...diagram} />;
}
