import Link from "next/link";
import { bookingLink } from "@/lib/booking";

const style =
  "inline-block rounded bg-accent px-5 py-3 font-medium text-accent-fg no-underline transition-opacity hover:opacity-90";

export function BookButton({ label = "Book an audit call" }: { label?: string }) {
  const { href, external } = bookingLink(process.env.NEXT_PUBLIC_BOOKING_URL);
  return external ? (
    <a className={style} href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  ) : (
    <Link className={style} href={href}>
      {label}
    </Link>
  );
}
