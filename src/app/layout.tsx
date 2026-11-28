import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/config/site";
import { Footer, Header } from "@/components/chrome";
import { caseStudies } from "@/content/case-studies";
import { offers } from "@/content/offers";
import { checkProductionBuild } from "@/lib/placeholders";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

// Placeholders for the owner are allowed on previews, where they show marked. The
// production build stops here and lists them. Unpublished entries are checked too,
// because Home shows their name and price.
checkProductionBuild(process.env.VERCEL_ENV, { site, offers, caseStudies });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
