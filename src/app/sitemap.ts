import type { MetadataRoute } from "next";
import { pages, site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.filter((p) => p.published).map((p) => ({ url: site.url + (p.path === "/" ? "" : p.path) }));
}
