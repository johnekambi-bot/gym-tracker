import { z } from "zod";

/**
 * Variables d'environnement serveur. Toutes optionnelles en phase 1 pour que le site
 * démarre sans comptes externes ; chaque fonctionnalité vérifie ce dont elle a besoin
 * et se désactive proprement (mode dégradé) si la variable manque.
 * Liste complète et documentée : .env.example
 */
const optional = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  BRAND: optional,
  DEFAULT_BRAND: optional,
  SITE_URL: optional,
  NEXT_PUBLIC_SUPABASE_URL: optional.pipe(z.url().optional()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optional,
  SUPABASE_SERVICE_ROLE_KEY: optional,
  CONSENT_HASH_SALT: optional,
});

export type ServerEnv = z.infer<typeof serverSchema>;

export function parseServerEnv(source: NodeJS.ProcessEnv): ServerEnv {
  const result = serverSchema.safeParse(source);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Variables d'environnement invalides : ${issues}`);
  }
  return result.data;
}

export const env = parseServerEnv(process.env);

export function isSupabaseConfigured(e: ServerEnv = env): boolean {
  return Boolean(e.NEXT_PUBLIC_SUPABASE_URL && e.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
