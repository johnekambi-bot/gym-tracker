import "server-only";
import { headers } from "next/headers";
import { getBrand, isBrandId, selectBrandId, type Brand } from "@/config/brands";

export const BRAND_HEADER = "x-brand";

/**
 * Marque de la requête en cours (Server Components, route handlers, metadata).
 * Si `BRAND` est défini (un déploiement par marque), on n'appelle pas headers() :
 * les pages restent statiques.
 */
export async function getCurrentBrand(): Promise<Brand> {
  const envBrand = process.env.BRAND;
  if (isBrandId(envBrand)) return getBrand(envBrand);

  const h = await headers();
  const fromProxy = h.get(BRAND_HEADER);
  if (isBrandId(fromProxy)) return getBrand(fromProxy);

  return getBrand(selectBrandId({ host: h.get("host"), defaultBrand: process.env.DEFAULT_BRAND }));
}

/** URL publique de la marque (sans barre finale). SITE_URL prime en local/préproduction. */
export function brandUrl(brand: Brand): string {
  const override = process.env.SITE_URL?.replace(/\/$/, "");
  if (override && process.env.BRAND) return override;
  return `https://${brand.domain}`;
}
