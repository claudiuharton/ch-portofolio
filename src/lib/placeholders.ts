// Placeholders are notes to the owner left inside copy and config, such as
// "[CHECK: …]" or "[LEGAL NAME]". They show marked on previews so the owner can find
// them, and they must never reach production.
// Any bracketed note that starts with two or more capitals counts, so a new kind of
// note ("[TODO: …]") is caught without being listed here.
const TOKEN = /\[[A-Z]{2}[^\]]*\]/g;

// Splits text so the placeholders in it can be rendered marked.
export function splitPlaceholders(text: string): { text: string; placeholder: boolean }[] {
  const parts: { text: string; placeholder: boolean }[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index), placeholder: false });
    parts.push({ text: m[0], placeholder: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), placeholder: false });
  return parts;
}

// Every placeholder left anywhere in the given data, with the path to it.
export function findPlaceholders(value: unknown, path = ""): string[] {
  if (typeof value === "string") return [...value.matchAll(TOKEN)].map((m) => `${path}: ${m[0]}`);
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => findPlaceholders(v, path ? `${path}.${k}` : k));
  return [];
}

// Stops a production build (VERCEL_ENV "production") and lists what the owner must
// resolve. Previews and local builds pass, and show the placeholders marked.
export function checkProductionBuild(vercelEnv: string | undefined, data: unknown): void {
  if (vercelEnv !== "production") return;
  const found = findPlaceholders(data);
  if (found.length)
    throw new Error(`${found.length} placeholder(s) must be resolved before a production build:\n${found.map((f) => `  - ${f}`).join("\n")}`);
}
