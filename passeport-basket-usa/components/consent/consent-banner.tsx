"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { CONSENT_PURPOSES, PURPOSE_LABELS, type ConsentPurpose } from "@/lib/consent/consent";
import { useConsent } from "./consent-provider";

/**
 * Bandeau conforme CNIL : « Tout refuser » et « Tout accepter » ont la même forme et
 * le même niveau ; « Personnaliser » permet un choix par finalité. Aucune case précochée.
 */
export function ConsentBanner() {
  const { consent, bannerOpen, save } = useConsent();
  const [customizing, setCustomizing] = useState(false);
  const [choices, setChoices] = useState<Record<ConsentPurpose, boolean>>({
    analytics: false,
    ads: false,
  });
  const titleId = useId();

  if (!bannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="border-border bg-background/95 fixed inset-x-0 bottom-0 z-50 border-t p-4 shadow-2xl backdrop-blur sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md sm:rounded-[var(--radius)] sm:border"
    >
      <h2 id={titleId} className="font-heading text-lg font-semibold">
        Vos choix sur les cookies
      </h2>
      <p className="text-muted-foreground mt-2 text-sm">
        Nous mesurons l&apos;audience sans cookie. Avec votre accord, nous utilisons aussi des
        cookies Google pour les statistiques détaillées et la mesure de nos annonces. Vous pouvez
        changer d&apos;avis à tout moment via le lien « Gérer les cookies » en bas de page.{" "}
        <Link href="/cookies" className="underline underline-offset-2">
          En savoir plus
        </Link>
      </p>

      {customizing && (
        <fieldset className="mt-4 space-y-3">
          <legend className="sr-only">Finalités</legend>
          {CONSENT_PURPOSES.map((purpose) => (
            <label key={purpose} className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-[var(--primary)]"
                checked={choices[purpose]}
                onChange={(e) => setChoices((c) => ({ ...c, [purpose]: e.target.checked }))}
              />
              <span>
                <span className="font-medium">{PURPOSE_LABELS[purpose].title}</span>
                <span className="text-muted-foreground block">
                  {PURPOSE_LABELS[purpose].description}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          onClick={() => save({ analytics: false, ads: false }, "reject_all")}
        >
          Tout refuser
        </Button>
        <Button
          variant="outline"
          onClick={() => save({ analytics: true, ads: true }, "accept_all")}
        >
          Tout accepter
        </Button>
        {customizing ? (
          <Button
            className="col-span-2"
            variant="secondary"
            onClick={() => save(choices, "custom")}
          >
            Enregistrer mes choix
          </Button>
        ) : (
          <Button
            className="col-span-2"
            variant="ghost"
            onClick={() => {
              // Repart du choix actuel (aucune case cochée s'il n'y en a pas).
              setChoices({ analytics: consent?.analytics ?? false, ads: consent?.ads ?? false });
              setCustomizing(true);
            }}
          >
            Personnaliser
          </Button>
        )}
      </div>
    </div>
  );
}

export function ManageCookiesButton({ className }: { className?: string }) {
  const { openPreferences } = useConsent();
  return (
    <button type="button" onClick={openPreferences} className={className}>
      Gérer les cookies
    </button>
  );
}
