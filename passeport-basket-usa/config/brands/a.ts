import type { BrandInput } from "./schema";

/** Marque A — offre unique à 397 € avec empilement de bonus. Domaine à confirmer. */
const brandA: BrandInput = {
  id: "a",
  name: "Passeport Basket USA",
  shortName: "Passeport Basket",
  domain: "passeportbasketusa.fr",
  aliases: ["www.passeportbasketusa.fr"],
  tagline: "Le plan en 30 jours pour préparer votre enfant à jouer et étudier aux États-Unis",
  description:
    "La méthode en français pour comprendre le système américain, vérifier l'éligibilité, se rendre visible et contacter les coachs, sans agence.",
  logo: { alt: "Passeport Basket USA" },
  theme: {
    light: {
      primary: "oklch(0.42 0.16 262)",
      primaryForeground: "oklch(0.99 0 0)",
      accent: "oklch(0.70 0.18 45)",
      accentForeground: "oklch(0.20 0.03 45)",
      background: "oklch(0.99 0.003 260)",
      foreground: "oklch(0.21 0.03 262)",
      muted: "oklch(0.955 0.01 260)",
      mutedForeground: "oklch(0.47 0.03 262)",
      border: "oklch(0.90 0.012 260)",
    },
    dark: {
      primary: "oklch(0.74 0.12 262)",
      primaryForeground: "oklch(0.18 0.03 262)",
      accent: "oklch(0.76 0.16 50)",
      accentForeground: "oklch(0.18 0.03 45)",
      background: "oklch(0.17 0.02 262)",
      foreground: "oklch(0.96 0.005 260)",
      muted: "oklch(0.24 0.02 262)",
      mutedForeground: "oklch(0.74 0.02 262)",
      border: "oklch(0.30 0.02 262)",
    },
    radius: "0.75rem",
    fonts: { heading: "outfit", body: "inter" },
  },
  seo: {
    primary: false,
    indexablePaths: ["/", "/formation", "/quiz"],
  },
  sales: {
    salesPageTitle: "Passeport Basket USA : le plan en 30 jours",
    salesPageVariant: "single-offer-stack",
    pricingVariant: "a",
  },
  tracking: {
    plausibleDomain: "passeportbasketusa.fr",
  },
};

export default brandA;
