import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Only the production deployment on Vercel may be indexed. Previews and local builds are not.
export default function robots(): MetadataRoute.Robots {
  const rules = process.env.VERCEL_ENV === "production" ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" };
  return { rules, sitemap: `${site.url}/sitemap.xml` };
}
