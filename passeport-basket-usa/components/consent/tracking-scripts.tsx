"use client";

import Script from "next/script";
import { useEffect } from "react";
import { toGoogleConsent } from "@/lib/consent/consent";
import { useConsent } from "./consent-provider";

type Props = {
  plausibleDomain?: string;
  plausibleScriptSrc: string;
  googleAdsId?: string;
  ga4Id?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * - Plausible : sans cookie, chargé pour tous.
 * - Google (Ads / GA4) : Consent Mode v2 avec tout « denied » par défaut, et gtag.js
 *   chargé UNIQUEMENT après un consentement à au moins une finalité Google.
 */
export function TrackingScripts({
  plausibleDomain,
  plausibleScriptSrc,
  googleAdsId,
  ga4Id,
}: Props) {
  const { consent } = useConsent();
  const googleIds = [googleAdsId, ga4Id].filter((v): v is string => Boolean(v));
  const googleAllowed = Boolean(consent && (consent.ads || consent.analytics));
  const loadGoogle = googleIds.length > 0 && googleAllowed;

  // Mise à jour du Consent Mode à chaque changement de choix (y compris un retrait).
  useEffect(() => {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", toGoogleConsent(consent));
    }
  }, [consent]);

  return (
    <>
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src={plausibleScriptSrc}
          strategy="afterInteractive"
        />
      )}
      {loadGoogle && (
        <>
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',${JSON.stringify({ ...toGoogleConsent(null), wait_for_update: 500 })});
gtag('consent','update',${JSON.stringify(toGoogleConsent(consent))});
gtag('js',new Date());
${googleIds.map((id) => `gtag('config',${JSON.stringify(id)});`).join("\n")}`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleIds[0]!)}`}
            strategy="afterInteractive"
          />
        </>
      )}
    </>
  );
}
