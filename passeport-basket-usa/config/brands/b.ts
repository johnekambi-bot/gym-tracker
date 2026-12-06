import type { BrandInput } from "./schema";

/** Marque B — site média SEO principal, trois paliers (197 / 397 / 597 €). Domaine à confirmer. */
const brandB: BrandInput = {
  id: "b",
  name: "Bourse Basket USA",
  shortName: "Bourse Basket",
  domain: "boursebasketusa.fr",
  aliases: ["www.boursebasketusa.fr"],
  tagline: "Le guide en français pour jouer au basket et étudier aux États-Unis",
  description:
    "Guides, outils et formation pour les parents qui préparent un projet de basket et d'études aux États-Unis : NCAA, NAIA, JUCO, lycée américain, coûts et éligibilité.",
  logo: { alt: "Bourse Basket USA" },
  theme: {
    light: {
      primary: "oklch(0.45 0.13 160)",
      primaryForeground: "oklch(0.99 0 0)",
      accent: "oklch(0.80 0.15 85)",
      accentForeground: "oklch(0.22 0.04 85)",
      background: "oklch(0.99 0.004 150)",
      foreground: "oklch(0.22 0.025 160)",
      muted: "oklch(0.955 0.012 150)",
      mutedForeground: "oklch(0.46 0.025 160)",
      border: "oklch(0.90 0.014 150)",
    },
    dark: {
      primary: "oklch(0.76 0.12 160)",
      primaryForeground: "oklch(0.18 0.03 160)",
      accent: "oklch(0.83 0.14 85)",
      accentForeground: "oklch(0.20 0.04 85)",
      background: "oklch(0.17 0.015 160)",
      foreground: "oklch(0.96 0.005 150)",
      muted: "oklch(0.24 0.018 160)",
      mutedForeground: "oklch(0.74 0.02 160)",
      border: "oklch(0.30 0.018 160)",
    },
    radius: "0.5rem",
    fonts: { heading: "fraunces", body: "inter" },
  },
  seo: {
    primary: true,
    indexablePaths: [],
  },
  sales: {
    salesPageTitle: "La formation Bourse Basket USA",
    salesPageVariant: "three-tiers",
    pricingVariant: "b",
  },
  tracking: {
    plausibleDomain: "boursebasketusa.fr",
  },
};

export default brandB;
