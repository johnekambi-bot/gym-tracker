import type { MetadataRoute } from "next";
import { getPrimarySeoBrand } from "@/config/brands";
import { brandUrl, getCurrentBrand } from "@/lib/brand";
import { sitemapFor } from "@/lib/seo/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const brand = await getCurrentBrand();
  return sitemapFor(brand, getPrimarySeoBrand(), brandUrl);
}
