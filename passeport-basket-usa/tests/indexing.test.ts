import { describe, expect, it } from "vitest";
import { brands } from "@/config/brands";
import { indexingFor } from "@/lib/seo/indexing";
import { robotsFor } from "@/lib/seo/robots";
import { sitemapFor } from "@/lib/seo/sitemap";

const url = (b: { domain: string }) => `https://${b.domain}`;
const { a, b } = brands;

describe("règle d'indexation des marques", () => {
  it("la marque principale indexe ses pages publiques avec un canonical vers elle-même", () => {
    expect(indexingFor(b, b, "/guides/bourse-basket-usa", url)).toEqual({
      index: true,
      canonical: "https://boursebasketusa.fr/guides/bourse-basket-usa",
    });
    expect(indexingFor(b, b, "/", url)).toEqual({
      index: true,
      canonical: "https://boursebasketusa.fr",
    });
  });

  it("une marque secondaire indexe seulement l'accueil, la vente et le quiz", () => {
    expect(indexingFor(a, b, "/", url).index).toBe(true);
    expect(indexingFor(a, b, "/formation", url).index).toBe(true);
    expect(indexingFor(a, b, "/quiz/", url).index).toBe(true);
    expect(indexingFor(a, b, "/a-propos", url)).toEqual({ index: false, canonical: null });
  });

  it("le contenu éditorial d'une marque secondaire pointe vers la marque principale", () => {
    expect(indexingFor(a, b, "/blog/cout-universite", url)).toEqual({
      index: false,
      canonical: "https://boursebasketusa.fr/blog/cout-universite",
    });
  });

  it("les zones privées ne sont jamais indexées", () => {
    for (const path of ["/app", "/app/cours", "/admin", "/resultats/abc", "/paiement/succes"]) {
      expect(indexingFor(b, b, path, url)).toEqual({ index: false, canonical: null });
    }
  });

  it("ne confond pas un préfixe privé avec une page publique", () => {
    expect(indexingFor(b, b, "/a-propos", url).index).toBe(true);
  });
});

describe("robots.txt et sitemap", () => {
  it("autorise explicitement les robots IA sur la marque principale uniquement", () => {
    const primary = JSON.stringify(robotsFor(b, url(b)).rules);
    const secondary = JSON.stringify(robotsFor(a, url(a)).rules);
    expect(primary).toContain("ClaudeBot");
    expect(primary).toContain("GPTBot");
    expect(secondary).not.toContain("ClaudeBot");
    expect(primary).toContain("/admin");
  });

  it("le sitemap d'une marque secondaire ne liste que ses pages indexables", () => {
    expect(sitemapFor(a, b, url).map((e) => e.url)).toEqual([
      "https://passeportbasketusa.fr",
      "https://passeportbasketusa.fr/quiz",
    ]);
    expect(sitemapFor(b, b, url).length).toBeGreaterThan(5);
  });
});
