"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A main-navigation link that marks the section of the site you are in.
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const path = usePathname();
  // "page" for the page itself, "true" for a page inside this section (a case study under Work).
  const current = path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined;
  return (
    <Link href={href} aria-current={current} className="nav-link text-sm text-fg no-underline aria-[current]:text-accent">
      {children}
    </Link>
  );
}
