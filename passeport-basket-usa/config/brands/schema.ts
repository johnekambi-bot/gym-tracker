import { z } from "zod";

/** Identifiants des marques. Ajouter une marque = ajouter un fichier + l'enregistrer dans index.ts. */
export const BRAND_IDS = ["a", "b", "c"] as const;
export type BrandId = (typeof BRAND_IDS)[number];

/** Couleur au format OKLCH ou hexadécimal, injectée telle quelle dans les variables CSS. */
const color = z.string().min(1);

const palette = z.object({
  primary: color,
  primaryForeground: color,
  accent: color,
  accentForeground: color,
  background: color,
  foreground: color,
  muted: color,
  mutedForeground: color,
  border: color,
});

export const brandSchema = z.object({
  id: z.enum(BRAND_IDS),
  name: z.string().min(1),
  /** Nom court pour les en-têtes mobiles. */
  shortName: z.string().min(1),
  /** Domaine principal (sans protocole). Les domaines sont à confirmer. */
  domain: z.string().min(1),
  /** Domaines supplémentaires associés à la marque (www, préproduction…). */
  aliases: z.array(z.string()).default([]),
  tagline: z.string().min(1),
  description: z.string().min(1),
  logo: z.object({
    /** Chemin dans /public. Laisser vide tant que le logo n'existe pas : un logo texte est affiché. */
    src: z.string().optional(),
    alt: z.string().min(1),
  }),
  theme: z.object({
    light: palette,
    dark: palette,
    radius: z.string().default("0.75rem"),
    fonts: z.object({
      /** Clé d'une famille auto-hébergée déclarée dans app/fonts.css. */
      heading: z.enum(["fraunces", "outfit", "inter"]),
      body: z.enum(["inter", "outfit"]),
    }),
  }),
  seo: z.object({
    /**
     * Site média SEO principal : publie le blog et les pages piliers indexables.
     * Une seule marque doit être `primary`.
     */
    primary: z.boolean(),
    /** Chemins indexables sur une marque non principale (le reste : canonical vers la principale ou noindex). */
    indexablePaths: z.array(z.string()),
    /** Valeur de la balise de vérification Google Search Console (variable d'environnement de préférence). */
    googleSiteVerification: z.string().optional(),
    bingSiteVerification: z.string().optional(),
  }),
  sales: z.object({
    /** Titre de la page de vente. */
    salesPageTitle: z.string().min(1),
    /** Variante de page de vente (phase 9). */
    salesPageVariant: z.enum(["single-offer-stack", "three-tiers", "single-offer-upsell"]),
    /** Variante de grille de prix (phase 3, `config/offers.ts`). */
    pricingVariant: z.enum(["a", "b", "c"]),
  }),
  tracking: z.object({
    /** Domaine déclaré dans Plausible. */
    plausibleDomain: z.string().optional(),
    /** Identifiants publics. Chargés uniquement après consentement. */
    googleAdsId: z.string().optional(),
    ga4Id: z.string().optional(),
  }),
});

export type Brand = z.infer<typeof brandSchema>;
export type BrandInput = z.input<typeof brandSchema>;
