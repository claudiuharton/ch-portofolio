// Where "Book an audit call" goes. Only an https URL from the environment is
// trusted; anything else falls back to the contact page, so the button is never dead.
export function bookingLink(url: string | undefined): { href: string; external: boolean } {
  return url && /^https:\/\//.test(url) ? { href: url, external: true } : { href: "/contact", external: false };
}
