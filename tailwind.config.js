// Design tokens. Colours live as CSS variables in src/app/globals.css (light and dark);
// type, spacing and radii are defined here and nowhere else.
/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      bg: "var(--bg)",
      surface: "var(--surface)",
      fg: "var(--fg)",
      muted: "var(--muted)",
      line: "var(--line)",
      accent: "var(--accent)",
      "accent-fg": "var(--accent-fg)",
      tint: "var(--tint)",
    },
    fontFamily: {
      sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      mono: ["var(--font-mono)", "ui-monospace", "monospace"],
    },
    fontSize: {
      sm: ["0.875rem", "1.5"],
      base: ["1rem", "1.6"],
      lg: ["1.125rem", "1.55"],
      xl: ["1.375rem", "1.3"],
      "2xl": ["1.75rem", "1.2"],
      "3xl": ["clamp(2rem, 6vw, 3.25rem)", "1.08"],
      "4xl": ["clamp(2.25rem, 5.4vw, 3.75rem)", "1.04"],
    },
    // One shape for the whole site: near-square corners, like a printed document.
    borderRadius: { none: "0", DEFAULT: "2px", full: "9999px" },
    extend: { maxWidth: { page: "68rem", prose: "40rem" } },
  },
};

export default config;
