import type { MetadataRoute } from "next";
import { brandUrl, getCurrentBrand } from "@/lib/brand";
import { robotsFor } from "@/lib/seo/robots";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const brand = await getCurrentBrand();
  return robotsFor(brand, brandUrl(brand));
}
