import { BookButton } from "@/components/book-button";
import { Company } from "@/components/company";
import { site } from "@/config/site";
import { bookingLink } from "@/lib/booking";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contact · Harton Digital",
  description: "Book a 30-minute call about an audit of your product, or write to Harton Digital by email.",
  path: "/contact",
});

export default function Contact() {
  return (
    <div className="container-page py-16">
      <h1 className="rise text-4xl font-semibold">Talk about an audit</h1>
      <p className="mt-6 max-w-prose text-lg text-muted">
        Book a 30-minute call. Tell me what the product is and what worries you about it. If an audit is not the right
        step, I will say so.
      </p>
      {bookingLink(process.env.NEXT_PUBLIC_BOOKING_URL).external && (
        <div className="mt-8">
          <BookButton />
        </div>
      )}
      <dl className="mt-12 max-w-prose border-t border-line">
        <div className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[8rem_1fr]">
          <dt className="text-sm text-muted">Email</dt>
          <dd className="select-all font-mono">{site.email}</dd>
        </div>
        <div className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[8rem_1fr]">
          <dt className="text-sm text-muted">LinkedIn</dt>
          <dd>
            <a className="link" href={site.links.linkedin}>
              Claudiu Harton
            </a>
          </dd>
        </div>
        <div className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[8rem_1fr]">
          <dt className="text-sm text-muted">Company</dt>
          <dd>
            <Company />
          </dd>
        </div>
      </dl>
    </div>
  );
}
