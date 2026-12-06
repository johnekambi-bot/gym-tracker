import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { CONSENT_VERSION } from "@/lib/consent/consent";
import { getCurrentBrand } from "@/lib/brand";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const bodySchema = z.object({
  id: z.uuid(),
  v: z.literal(CONSENT_VERSION),
  analytics: z.boolean(),
  ads: z.boolean(),
  ts: z.iso.datetime(),
  /** Action de l'utilisateur, pour prouver un choix explicite. */
  action: z.enum(["accept_all", "reject_all", "custom"]),
});

/**
 * Registre des consentements (preuve du choix, art. 7.1 RGPD).
 * On ne stocke ni adresse IP ni cookie : seulement l'identifiant aléatoire du choix,
 * les finalités, la version, la marque et une empreinte salée du user-agent.
 */
export async function POST(request: NextRequest) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });

  const supabase = createSupabaseAdminClient();
  if (!supabase) return NextResponse.json({ ok: true, stored: false });

  const brand = await getCurrentBrand();
  const salt = process.env.CONSENT_HASH_SALT ?? "";
  const ua = request.headers.get("user-agent") ?? "";
  const uaHash = createHash("sha256")
    .update(salt + ua)
    .digest("hex")
    .slice(0, 32);

  const { error } = await supabase.from("consent_records").insert({
    consent_id: parsed.data.id,
    brand: brand.id,
    version: parsed.data.v,
    analytics: parsed.data.analytics,
    ads: parsed.data.ads,
    action: parsed.data.action,
    chosen_at: parsed.data.ts,
    user_agent_hash: uaHash,
  });

  if (error) {
    console.error("[consent] enregistrement impossible", error.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
