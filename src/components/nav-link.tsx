"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A main-navigation link that marks the section of the site you are in.
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const path = usePathname();
  const current = path === href || path.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className="nav-link text-sm text-fg no-underline aria-[current]:text-accent">
      {children}
    </Link>
  );
}
