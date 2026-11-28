// What a diagram shows. The drawing itself is in src/components/diagram.tsx.
export type Diagram =
  | { kind: "flow"; label: string; steps: string[] }
  | { kind: "hub"; label: string; center: string; spokes: string[] };
