import type { MetadataRoute } from "next";
import type { Brand } from "@/config/brands";
import { PRIVATE_PREFIXES } from "./indexing";

/** Robots des moteurs et des IA explicitement autorisés sur la marque SEO principale (section 11). */
export const ALLOWED_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
] as const;

export function robotsFor(brand: Brand, baseUrl: string): MetadataRoute.Robots {
  const disallow = [...PRIVATE_PREFIXES];
  const rules: MetadataRoute.Robots["rules"] = brand.seo.primary
    ? [
        { userAgent: [...ALLOWED_CRAWLERS], allow: "/", disallow },
        { userAgent: "*", allow: "/", disallow },
      ]
    : [{ userAgent: "*", allow: "/", disallow }];
  return { rules, sitemap: `${baseUrl}/sitemap.xml`, host: baseUrl };
}
