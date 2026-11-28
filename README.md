# harton.digital

The sales site of Harton Digital: what the company offers, proof of the work, and one action on every page, booking a call about a paid audit. Built with Next.js (App Router); every page is generated at build time.

## Run it

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build      # production build
yarn lint
yarn test       # checks a production build refuses placeholders, builds, then checks the built pages
```

## Where things live

- `src/config/site.ts`: company identification, email, links, and the list of pages that feeds the navigation and the sitemap. The bracketed company values are placeholders to replace before launch.
- `src/content/offers.ts`, `src/content/case-studies.ts`: the offers and case studies, with all the copy of their pages (`/audit`, `/work/…`). Home reads both. `published: true` links an entry and adds its page to the navigation.
- Text in square brackets such as `[CHECK: …]` is a placeholder for the owner. It shows marked on previews, and a production build fails until every one is resolved (`src/lib/placeholders.ts`).
- The tests load `src/config/site.ts`, `src/content/*.ts` and `src/lib/booking.ts` directly with Node. Keep imports in those files relative, with the `.ts` extension, and free of `next/*` and `.tsx` imports.
- `src/app/`: one folder per page; `[offer]` and `work/[slug]` are the two templates.
- `src/app/globals.css`: colour tokens for the light and dark themes. `tailwind.config.js`: type scale, radii and fonts.
- `public/brand/logo.png`: the logo, drawn in the accent colour through a CSS mask.

## Configuration

- `NEXT_PUBLIC_BOOKING_URL`: the calendar booking link behind "Book an audit call". It must start with `https://`; otherwise the button goes to `/contact`. The value is read at build time, so redeploy after changing it in Vercel.

## Deploys

Vercel builds every push. A branch or pull request gets a preview URL; a push to `main` is the production release at harton.digital. Vercel Web Analytics must be switched on in the Vercel project for page statistics to be recorded.
