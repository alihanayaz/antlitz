import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/pages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ href }) => ({ url: new URL(href, siteUrl).href }));
}
