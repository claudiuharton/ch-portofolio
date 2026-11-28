import { site } from "@/config/site";

// Company identification, shown in the footer and on the contact and privacy pages.
export function Company() {
  const { legalName, cui, regNo, office } = site.company;
  return (
    <address className="text-sm not-italic text-muted">
      {legalName} · Tax ID {cui} · Trade register {regNo}
      <br />
      {office}
    </address>
  );
}
