import { Company } from "@/components/company";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Privacy · Harton Digital",
  description: "What harton.digital records about visitors: no cookies, aggregate page statistics only, and who to contact.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <div className="container-page py-16">
      <h1 className="text-3xl font-semibold">Privacy</h1>
      <div className="mt-8 max-w-prose space-y-8">
        <section>
          <h2 className="text-xl font-semibold">Who is responsible</h2>
          <p className="mt-3">The data controller for this site is {site.company.legalName}.</p>
          <div className="mt-3">
            <Company />
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Cookies</h2>
          <p className="mt-3">This site sets no cookies and stores nothing on your device.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Page statistics</h2>
          <p className="mt-3">
            The site uses Vercel Web Analytics, which works without cookies. It records aggregate figures: which page was
            viewed, the referring site, and the country, browser and device type. It does not build a profile of you and
            does not follow you to other sites.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Booking a call</h2>
          <p className="mt-3">
            The booking button opens a calendar page run by a third-party calendar service. What you enter there (your
            name, email address and message) is handled under that service&apos;s terms and is used only to arrange and hold
            the call.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Hosting</h2>
          <p className="mt-3">
            The site is hosted by Vercel, which keeps standard server logs, including IP addresses, for security and
            operations.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3">
            To ask what data is held about you, or to have it corrected or deleted, write to{" "}
            <span className="select-all font-mono">{site.email}</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
