"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { safeNextPath } from "@/lib/safe-path";
import { requestOrigin } from "@/lib/request-origin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type LoginState = { status: "idle" | "sent" | "error"; message?: string };

const emailSchema = z.email({ message: "Adresse e-mail invalide." });

function callbackUrl(origin: string, next: string) {
  return `${origin}/auth/callback?suivant=${encodeURIComponent(next)}`;
}

export async function sendMagicLink(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = emailSchema.safeParse(String(formData.get("email") ?? "").trim());
  if (!parsed.success) return { status: "error", message: "Adresse e-mail invalide." };

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { status: "error", message: "La connexion n'est pas encore configurée sur ce site." };
  }

  const next = safeNextPath(String(formData.get("suivant") ?? ""));
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data,
    options: { emailRedirectTo: callbackUrl(await requestOrigin(), next), shouldCreateUser: true },
  });

  if (error) {
    console.error("[auth] lien magique", error.message);
    return { status: "error", message: "L'envoi a échoué. Réessayez dans quelques minutes." };
  }
  return { status: "sent" };
}

export async function signInWithGoogle(formData: FormData): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/connexion?erreur=config");

  const next = safeNextPath(String(formData.get("suivant") ?? ""));
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callbackUrl(await requestOrigin(), next) },
  });
  if (error || !data.url) redirect("/connexion?erreur=google");
  redirect(data.url);
}
