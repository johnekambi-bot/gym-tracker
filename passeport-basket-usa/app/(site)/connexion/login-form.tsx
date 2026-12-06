"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendMagicLink, signInWithGoogle, type LoginState } from "./actions";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(sendMagicLink, {
    status: "idle",
  });

  if (state.status === "sent") {
    return (
      <div role="status" className="border-border bg-muted rounded-[var(--radius)] border p-4">
        <p className="font-medium">Vérifiez votre boîte de réception.</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Nous venons de vous envoyer un lien de connexion. Il est valable une heure. Pensez à
          regarder dans les courriers indésirables.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-3">
        <input type="hidden" name="suivant" value={next} />
        <Label htmlFor="email">Votre adresse e-mail</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          aria-describedby={state.status === "error" ? "email-erreur" : undefined}
        />
        {state.status === "error" && (
          <p id="email-erreur" role="alert" className="text-sm text-red-700 dark:text-red-400">
            {state.message}
          </p>
        )}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Envoi…" : "Recevoir mon lien de connexion"}
        </Button>
      </form>

      <div className="text-muted-foreground flex items-center gap-3 text-sm">
        <span className="bg-border h-px flex-1" />
        ou
        <span className="bg-border h-px flex-1" />
      </div>

      <form action={signInWithGoogle}>
        <input type="hidden" name="suivant" value={next} />
        <Button type="submit" variant="outline" className="w-full">
          Continuer avec Google
        </Button>
      </form>
    </div>
  );
}
