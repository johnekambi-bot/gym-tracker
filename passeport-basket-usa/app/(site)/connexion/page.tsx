import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { isSupabaseConfigured } from "@/lib/env";
import { safeNextPath } from "@/lib/safe-path";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Connexion à l'espace membre",
  robots: { index: false, follow: false },
};

const ERRORS: Record<string, string> = {
  lien: "Ce lien de connexion est invalide ou a expiré. Demandez-en un nouveau.",
  google: "La connexion avec Google a échoué. Réessayez ou utilisez votre e-mail.",
  config: "La connexion n'est pas encore configurée sur ce site.",
};

export default async function ConnexionPage({
  searchParams,
}: {
  searchParams: Promise<{ suivant?: string; erreur?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.suivant);
  const error = params.erreur ? ERRORS[params.erreur] : undefined;

  return (
    <Container className="max-w-md py-16">
      <h1 className="text-3xl font-bold">Espace membre</h1>
      <p className="text-muted-foreground mt-2">
        Pas de mot de passe : nous vous envoyons un lien de connexion par e-mail.
      </p>
      {!isSupabaseConfigured() && (
        <Notice className="mt-6">
          Mode développement : Supabase n&apos;est pas configuré (voir <code>.env.example</code>).
        </Notice>
      )}
      {error && (
        <p role="alert" className="mt-6 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <Card className="mt-6">
        <LoginForm next={next} />
      </Card>
    </Container>
  );
}
