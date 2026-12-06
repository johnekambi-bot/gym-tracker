import type { Brand } from "@/config/brands";

/** Zones jamais indexées, quelle que soit la marque. */
export const PRIVATE_PREFIXES = [
  "/app",
  "/admin",
  "/api",
  "/auth",
  "/connexion",
  "/resultats",
  "/paiement",
  "/offre-speciale",
  "/bienvenue",
] as const;

/** Contenu éditorial publié uniquement par la marque SEO principale. */
export const EDITORIAL_PREFIXES = ["/guides", "/blog", "/glossaire", "/faq", "/outils"] as const;

export type IndexingDecision = {
  index: boolean;
  /** URL canonique absolue, ou null si la page n'est pas indexée et n'a pas d'équivalent. */
  canonical: string | null;
};

function matches(pathname: string, prefixes: readonly string[]): boolean {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function normalizePath(pathname: string): string {
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

/**
 * Règle des marques (section 1 « Contenu dupliqué ») :
 * - zones privées : noindex partout ;
 * - marque principale (B) : tout le public est indexable, canonical vers elle-même ;
 * - autres marques : seules `indexablePaths` (accueil, vente, quiz) sont indexées ;
 *   le contenu éditorial pointe en canonical vers la marque principale ; le reste est noindex.
 */
export function indexingFor(
  brand: Brand,
  primary: Brand,
  rawPathname: string,
  urlFor: (b: Brand) => string = (b) => `https://${b.domain}`,
): IndexingDecision {
  const pathname = normalizePath(rawPathname);
  const self = `${urlFor(brand)}${pathname === "/" ? "" : pathname}`;

  if (matches(pathname, PRIVATE_PREFIXES)) return { index: false, canonical: null };
  if (brand.seo.primary) return { index: true, canonical: self };
  if (brand.seo.indexablePaths.includes(pathname)) return { index: true, canonical: self };
  if (matches(pathname, EDITORIAL_PREFIXES)) {
    return { index: false, canonical: `${urlFor(primary)}${pathname}` };
  }
  return { index: false, canonical: null };
}
