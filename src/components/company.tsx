import { site } from "@/config/site";
import { Copy } from "./copy";

// Company identification, shown in the footer and on the contact and privacy pages.
// Values still to be supplied by the owner show as marked placeholders.
export function Company() {
  const { legalName, cui, regNo, office } = site.company;
  return (
    <address className="text-sm not-italic text-muted">
      <Copy text={`${legalName} · Tax ID ${cui} · Trade register ${regNo}`} />
      <br />
      <Copy text={office} />
    </address>
  );
}
