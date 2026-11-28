import Link from "next/link";
import { pages } from "@/config/site";
import { BookButton } from "./book-button";
import { Company } from "./company";
import { NavLink } from "./nav-link";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <Link href="/" aria-label="Harton Digital, home" className="logo" />
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {pages
            .filter((p) => p.nav && p.published)
            .map((p) => (
              <NavLink key={p.path} href={p.path}>
                {p.label}
              </NavLink>
            ))}
          <BookButton />
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-wrap items-start justify-between gap-6 py-8">
        <Company />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {pages
            .filter((p) => p.published && p.path !== "/" && !p.path.startsWith("/work/"))
            .map((p) => (
              <Link key={p.path} className="link" href={p.path}>
                {p.label}
              </Link>
            ))}
        </nav>
      </div>
    </footer>
  );
}
