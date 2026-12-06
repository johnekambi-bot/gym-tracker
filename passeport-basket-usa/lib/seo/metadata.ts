import "server-only";
import type { Metadata } from "next";
import { getPrimarySeoBrand } from "@/config/brands";
import { brandUrl, getCurrentBrand } from "@/lib/brand";
import { indexingFor } from "@/lib/seo/indexing";

/**
 * Métadonnées d'une page publique : titre, description, canonical et robots
 * selon la règle des marques. À appeler depuis `generateMetadata` de chaque page.
 */
export async function pageMetadata(input: {
  path: string;
  title?: string;
  description?: string;
}): Promise<Metadata> {
  const brand = await getCurrentBrand();
  const decision = indexingFor(brand, getPrimarySeoBrand(), input.path, brandUrl);
  return {
    title: input.title,
    description: input.description ?? brand.description,
    alternates: decision.canonical
      ? { canonical: decision.canonical, languages: { "fr-FR": decision.canonical } }
      : undefined,
    robots: decision.index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: input.title ?? brand.name,
      description: input.description ?? brand.description,
      siteName: brand.name,
      locale: "fr_FR",
      type: "website",
      url: decision.canonical ?? undefined,
    },
  };
}
