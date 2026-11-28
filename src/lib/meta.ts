import type { Metadata } from "next";
import { site } from "@/config/site";

// Per-page metadata. `title` is the full title, brand included; it is used as written
// for both <title> and og:title. A page-level openGraph object replaces the inherited
// one, so the image is named here.
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const { alt, size } = site.ogImage;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", images: [{ url: "/opengraph-image", ...size, alt }] },
  };
}
