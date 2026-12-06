import { describe, expect, it } from "vitest";
import { expertFeatures } from "@/config/expert";
import { parseServerEnv } from "@/lib/env";
import { safeNextPath } from "@/lib/safe-path";
import { brandThemeCss } from "@/lib/theme";
import { brands } from "@/config/brands";

describe("redirection après connexion", () => {
  it("accepte les chemins internes", () => {
    expect(safeNextPath("/app/cours")).toBe("/app/cours");
  });
  it("refuse les redirections externes", () => {
    for (const bad of ["https://evil.example", "//evil.example", "/\\evil.example", "", null]) {
      expect(safeNextPath(bad)).toBe("/app");
    }
  });
});

describe("expert", () => {
  const base = { name: "", title: "", bio: "", signature: "", validationBadge: "" };
  it("sans accord signé, mode guide indépendant : ni badge ni audit", () => {
    expect(expertFeatures({ ...base, enabled: false })).toEqual({
      showExpertBlock: false,
      showValidationBadge: false,
      auditUpsell: false,
      premiumWithAudit: false,
    });
  });
  it("activé, toutes les fonctionnalités liées sont ouvertes", () => {
    expect(Object.values(expertFeatures({ ...base, enabled: true })).every(Boolean)).toBe(true);
  });
});

describe("variables d'environnement", () => {
  it("démarre sans aucune variable (mode dégradé)", () => {
    expect(() => parseServerEnv({} as unknown as NodeJS.ProcessEnv)).not.toThrow();
  });
  it("refuse une URL Supabase invalide", () => {
    expect(() =>
      parseServerEnv({ NEXT_PUBLIC_SUPABASE_URL: "pas-une-url" } as unknown as NodeJS.ProcessEnv),
    ).toThrow();
  });
});

describe("thème de marque", () => {
  it("injecte les couleurs claires et sombres et les typographies", () => {
    const css = brandThemeCss(brands.b);
    expect(css).toContain(`--primary:${brands.b.theme.light.primary}`);
    expect(css).toContain("html.dark{");
    expect(css).toContain('"Fraunces Variable"');
  });
});
