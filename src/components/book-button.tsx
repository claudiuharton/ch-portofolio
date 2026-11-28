import Link from "next/link";
import { bookingLink } from "@/lib/booking";

const base = "press inline-block rounded px-5 py-3 font-medium no-underline";
// "inverse" is for a button that sits on an accent-coloured band.
const tones = { accent: "bg-accent text-accent-fg", inverse: "bg-bg text-fg" };

export function BookButton({ label = "Book an audit call", tone = "accent" }: { label?: string; tone?: keyof typeof tones }) {
  const { href, external } = bookingLink(process.env.NEXT_PUBLIC_BOOKING_URL);
  const style = `${base} ${tones[tone]}`;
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
