import brandA from "./a";
import brandB from "./b";
import brandC from "./c";
import { BRAND_IDS, brandSchema, type Brand, type BrandId, type BrandInput } from "./schema";

export { BRAND_IDS, type Brand, type BrandId };

const inputs: Record<BrandId, BrandInput> = { a: brandA, b: brandB, c: brandC };

/**
 * Surcharges par variables d'environnement, pour ne rien coder en dur :
 * BRAND_A_DOMAIN, BRAND_A_GOOGLE_ADS_ID, BRAND_A_GA4_ID, BRAND_A_PLAUSIBLE_DOMAIN,
 * BRAND_A_GOOGLE_SITE_VERIFICATION, BRAND_A_BING_SITE_VERIFICATION (idem pour B et C).
 * Les identifiants publics (Ads, GA4) ne sont jamais secrets ; ils sont lus côté serveur.
 */
function withEnvOverrides(input: BrandInput, env: NodeJS.ProcessEnv): BrandInput {
  const p = `BRAND_${input.id.toUpperCase()}_`;
  const v = (k: string) => env[p + k]?.trim() || undefined;
  return {
    ...input,
    domain: v("DOMAIN") ?? input.domain,
    seo: {
      ...input.seo,
      googleSiteVerification: v("GOOGLE_SITE_VERIFICATION") ?? input.seo.googleSiteVerification,
      bingSiteVerification: v("BING_SITE_VERIFICATION") ?? input.seo.bingSiteVerification,
    },
    tracking: {
      plausibleDomain: v("PLAUSIBLE_DOMAIN") ?? input.tracking.plausibleDomain,
      googleAdsId: v("GOOGLE_ADS_ID") ?? input.tracking.googleAdsId,
      ga4Id: v("GA4_ID") ?? input.tracking.ga4Id,
    },
  };
}

export function buildBrands(env: NodeJS.ProcessEnv = process.env): Record<BrandId, Brand> {
  const out = {} as Record<BrandId, Brand>;
  for (const id of BRAND_IDS) {
    out[id] = brandSchema.parse(withEnvOverrides(inputs[id], env));
  }
  const primaries = BRAND_IDS.filter((id) => out[id].seo.primary);
  if (primaries.length !== 1) {
    throw new Error(
      `Exactement une marque doit avoir seo.primary = true (trouvé : ${primaries.length}).`,
    );
  }
  return out;
}

export const brands = buildBrands();

export function isBrandId(value: unknown): value is BrandId {
  return typeof value === "string" && (BRAND_IDS as readonly string[]).includes(value);
}

export function getBrand(id: BrandId): Brand {
  return brands[id];
}

/** La marque qui porte le contenu SEO (blog, pages piliers). Cible des canonicals. */
export function getPrimarySeoBrand(all: Record<BrandId, Brand> = brands): Brand {
  return BRAND_IDS.map((id) => all[id]).find((b) => b.seo.primary)!;
}

function normalizeHost(host: string): string {
  return host.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
}

/**
 * Trouve la marque à partir du nom d'hôte de la requête.
 * - domaine principal ou alias exact ;
 * - variante avec ou sans « www. » ;
 * - en développement : `a.localhost`, `b.localhost`, `c.localhost`.
 * Renvoie `null` si aucune marque ne correspond.
 */
export function resolveBrandIdFromHost(
  host: string | null | undefined,
  all: Record<BrandId, Brand> = brands,
): BrandId | null {
  if (!host) return null;
  const h = normalizeHost(host);
  const bare = h.replace(/^www\./, "");

  for (const id of BRAND_IDS) {
    const b = all[id];
    const known = [b.domain, ...b.aliases].map(normalizeHost);
    if (known.includes(h) || known.map((d) => d.replace(/^www\./, "")).includes(bare)) return id;
  }

  const local = /^([a-z])\.localhost$/.exec(h);
  if (local && isBrandId(local[1])) return local[1];

  return null;
}

/**
 * Ordre de priorité :
 * 1. variable `BRAND` (un déploiement par marque → pages statiques) ;
 * 2. domaine de la requête (un seul déploiement pour toutes les marques) ;
 * 3. variable `DEFAULT_BRAND`, sinon « a ».
 */
export function selectBrandId(options: {
  envBrand?: string | undefined;
  host?: string | null | undefined;
  defaultBrand?: string | undefined;
  all?: Record<BrandId, Brand>;
}): BrandId {
  if (isBrandId(options.envBrand)) return options.envBrand;
  const fromHost = resolveBrandIdFromHost(options.host, options.all);
  if (fromHost) return fromHost;
  return isBrandId(options.defaultBrand) ? options.defaultBrand : "a";
}
