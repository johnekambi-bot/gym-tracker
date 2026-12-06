import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export { safeNextPath } from "@/lib/safe-path";

export type Role = "member" | "expert" | "admin";

export type SessionUser = {
  id: string;
  email: string | null;
  role: Role;
};

/** Utilisateur connecté (vérifié auprès de Supabase) ou `null`. */
export async function getSessionUser(): Promise<SessionUser | null> {
  // Toujours évalué à la requête, même si Supabase n'est pas configuré au build.
  await connection();
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .maybeSingle();

  const role = (profile?.role as Role | undefined) ?? "member";
  return { id: data.user.id, email: data.user.email ?? null, role };
}

export async function requireUser(next = "/app"): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect(`/connexion?suivant=${encodeURIComponent(next)}`);
  return user;
}

export async function requireStaff(next = "/admin"): Promise<SessionUser> {
  const user = await requireUser(next);
  if (user.role !== "admin" && user.role !== "expert") redirect("/app");
  return user;
}
