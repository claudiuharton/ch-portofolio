import Link from "next/link";
import { pages } from "@/config/site";
import { BookButton } from "./book-button";
import { Company } from "./company";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <Link href="/" aria-label="Harton Digital, home" className="logo" />
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {pages
            .filter((p) => p.nav && p.published)
            .map((p) => (
              <Link key={p.path} href={p.path} className="text-fg no-underline hover:text-accent">
                {p.label}
              </Link>
            ))}
          <BookButton />
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-wrap items-start justify-between gap-6 py-8">
        <Company />
        <nav aria-label="Footer" className="flex gap-6 text-sm">
          <Link className="link" href="/privacy">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
