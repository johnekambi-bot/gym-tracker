/**
 * Consentement aux cookies (lignes directrices CNIL) :
 * - aucune finalité soumise à consentement n'est active par défaut ;
 * - refuser est aussi simple qu'accepter ;
 * - le choix est conservé 6 mois, puis redemandé ;
 * - toute nouvelle version de la politique (CONSENT_VERSION) redemande le consentement.
 *
 * Plausible (mesure d'audience sans cookie) n'est pas soumis au consentement.
 */
export const CONSENT_COOKIE = "pb_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 182; // ≈ 6 mois

export const CONSENT_PURPOSES = ["analytics", "ads"] as const;
export type ConsentPurpose = (typeof CONSENT_PURPOSES)[number];

export type ConsentState = {
  v: number;
  /** Identifiant aléatoire du choix, pour le registre des consentements. */
  id: string;
  analytics: boolean;
  ads: boolean;
  /** Horodatage ISO du choix. */
  ts: string;
};

export const PURPOSE_LABELS: Record<ConsentPurpose, { title: string; description: string }> = {
  analytics: {
    title: "Mesure d'audience Google Analytics",
    description:
      "Statistiques détaillées de visite (GA4). Notre mesure de base, Plausible, n'utilise aucun cookie et reste active.",
  },
  ads: {
    title: "Publicité et mesure des conversions",
    description:
      "Mesure de l'efficacité de nos annonces Google Ads (savoir si une annonce a mené à une inscription ou un achat).",
  },
};

export function createConsent(
  choices: Pick<ConsentState, ConsentPurpose>,
  id: string,
  now: Date = new Date(),
): ConsentState {
  return {
    v: CONSENT_VERSION,
    id,
    analytics: choices.analytics,
    ads: choices.ads,
    ts: now.toISOString(),
  };
}

export function serializeConsent(state: ConsentState): string {
  return encodeURIComponent(JSON.stringify(state));
}

/** Lit la valeur du cookie. Renvoie `null` si absente, invalide, ancienne version ou expirée. */
export function parseConsent(
  raw: string | null | undefined,
  now: Date = new Date(),
): ConsentState | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(decodeURIComponent(raw));
    if (typeof data !== "object" || data === null) return null;
    const d = data as Record<string, unknown>;
    if (d.v !== CONSENT_VERSION) return null;
    if (typeof d.id !== "string" || typeof d.ts !== "string") return null;
    if (typeof d.analytics !== "boolean" || typeof d.ads !== "boolean") return null;
    const ts = Date.parse(d.ts);
    if (Number.isNaN(ts)) return null;
    if (now.getTime() - ts > CONSENT_MAX_AGE_SECONDS * 1000) return null;
    return { v: d.v, id: d.id, analytics: d.analytics, ads: d.ads, ts: d.ts };
  } catch {
    return null;
  }
}

/** Correspondance avec Google Consent Mode v2. */
export function toGoogleConsent(state: Pick<ConsentState, ConsentPurpose> | null) {
  const g = (on: boolean | undefined) => (on ? "granted" : "denied");
  return {
    analytics_storage: g(state?.analytics),
    ad_storage: g(state?.ads),
    ad_user_data: g(state?.ads),
    ad_personalization: g(state?.ads),
  } as const;
}
