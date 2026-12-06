import type { BrandInput } from "./schema";

/** Marque C — offre à 297 €, audit en upsell seulement. Domaine à confirmer. */
const brandC: BrandInput = {
  id: "c",
  name: "Objectif Campus",
  shortName: "Objectif Campus",
  domain: "objectifcampus-basket.fr",
  aliases: ["www.objectifcampus-basket.fr"],
  tagline: "Du club français au campus américain : la méthode pas à pas pour les parents",
  description:
    "Une méthode claire pour accompagner votre enfant basketteur vers un lycée ou une université aux États-Unis, en gardant la main sur chaque décision.",
  logo: { alt: "Objectif Campus" },
  theme: {
    light: {
      primary: "oklch(0.50 0.19 25)",
      primaryForeground: "oklch(0.99 0 0)",
      accent: "oklch(0.40 0.09 250)",
      accentForeground: "oklch(0.98 0 0)",
      background: "oklch(0.99 0.004 60)",
      foreground: "oklch(0.22 0.02 30)",
      muted: "oklch(0.955 0.01 60)",
      mutedForeground: "oklch(0.47 0.02 30)",
      border: "oklch(0.90 0.012 60)",
    },
    dark: {
      primary: "oklch(0.72 0.16 25)",
      primaryForeground: "oklch(0.18 0.03 25)",
      accent: "oklch(0.74 0.10 250)",
      accentForeground: "oklch(0.18 0.03 250)",
      background: "oklch(0.17 0.012 30)",
      foreground: "oklch(0.96 0.005 60)",
      muted: "oklch(0.24 0.014 30)",
      mutedForeground: "oklch(0.74 0.015 30)",
      border: "oklch(0.30 0.014 30)",
    },
    radius: "1rem",
    fonts: { heading: "outfit", body: "outfit" },
  },
  seo: {
    primary: false,
    indexablePaths: ["/", "/formation", "/quiz"],
  },
  sales: {
    salesPageTitle: "Objectif Campus : la méthode pour les parents",
    salesPageVariant: "single-offer-upsell",
    pricingVariant: "c",
  },
  tracking: {
    plausibleDomain: "objectifcampus-basket.fr",
  },
};

export default brandC;
