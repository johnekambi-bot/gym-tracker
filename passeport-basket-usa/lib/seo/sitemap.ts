import type { MetadataRoute } from "next";
import type { Brand } from "@/config/brands";
import { indexingFor } from "./indexing";

/**
 * Pages publiques existantes en phase 1. À compléter : /formation (phase 9),
 * guides, blog, glossaire, outils (phase 8).
 */
export const STATIC_PUBLIC_PATHS = [
  "/",
  "/quiz",
  "/a-propos",
  "/contact",
  "/mentions-legales",
  "/cgv",
  "/confidentialite",
  "/cookies",
  "/retractation",
] as const;

/** Ne liste que les pages indexables de la marque, avec leur URL canonique. */
export function sitemapFor(
  brand: Brand,
  primary: Brand,
  urlFor: (b: Brand) => string,
): MetadataRoute.Sitemap {
  return STATIC_PUBLIC_PATHS.map((path) => indexingFor(brand, primary, path, urlFor))
    .filter((d) => d.index && d.canonical)
    .map((d) => ({ url: d.canonical! }));
}
