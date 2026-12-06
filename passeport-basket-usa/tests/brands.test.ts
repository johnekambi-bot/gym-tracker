import { describe, expect, it } from "vitest";
import { brands, buildBrands, resolveBrandIdFromHost, selectBrandId } from "@/config/brands";

describe("résolution de la marque par domaine", () => {
  it("reconnaît le domaine principal de chaque marque", () => {
    expect(resolveBrandIdFromHost("passeportbasketusa.fr")).toBe("a");
    expect(resolveBrandIdFromHost("boursebasketusa.fr")).toBe("b");
    expect(resolveBrandIdFromHost("objectifcampus-basket.fr")).toBe("c");
  });

  it("ignore www, la casse, le port et le point final", () => {
    expect(resolveBrandIdFromHost("WWW.BourseBasketUSA.fr:443")).toBe("b");
    expect(resolveBrandIdFromHost("boursebasketusa.fr.")).toBe("b");
  });

  it("gère les sous-domaines localhost en développement", () => {
    expect(resolveBrandIdFromHost("c.localhost:3000")).toBe("c");
    expect(resolveBrandIdFromHost("z.localhost:3000")).toBeNull();
  });

  it("renvoie null pour un domaine inconnu", () => {
    expect(resolveBrandIdFromHost("exemple.com")).toBeNull();
    expect(resolveBrandIdFromHost(null)).toBeNull();
  });
});

describe("sélection de la marque", () => {
  it("la variable BRAND est prioritaire sur le domaine", () => {
    expect(selectBrandId({ envBrand: "c", host: "boursebasketusa.fr" })).toBe("c");
  });

  it("ignore une variable BRAND invalide", () => {
    expect(selectBrandId({ envBrand: "x", host: "boursebasketusa.fr" })).toBe("b");
  });

  it("retombe sur DEFAULT_BRAND puis sur « a »", () => {
    expect(selectBrandId({ host: "inconnu.fr", defaultBrand: "b" })).toBe("b");
    expect(selectBrandId({ host: "inconnu.fr" })).toBe("a");
  });
});

describe("configuration des marques", () => {
  it("une seule marque est le site SEO principal, et c'est B", () => {
    const primaries = Object.values(brands).filter((b) => b.seo.primary);
    expect(primaries.map((b) => b.id)).toEqual(["b"]);
  });

  it("applique les surcharges par variables d'environnement", () => {
    const custom = buildBrands({
      BRAND_A_DOMAIN: "nouveau-domaine.fr",
      BRAND_A_GOOGLE_ADS_ID: "AW-123",
    } as unknown as NodeJS.ProcessEnv);
    expect(custom.a.domain).toBe("nouveau-domaine.fr");
    expect(custom.a.tracking.googleAdsId).toBe("AW-123");
    expect(resolveBrandIdFromHost("nouveau-domaine.fr", custom)).toBe("a");
  });
});
