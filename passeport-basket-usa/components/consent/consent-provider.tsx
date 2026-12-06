"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_SECONDS,
  createConsent,
  parseConsent,
  serializeConsent,
  type ConsentPurpose,
  type ConsentState,
} from "@/lib/consent/consent";

type Choices = Pick<ConsentState, ConsentPurpose>;
type Action = "accept_all" | "reject_all" | "custom";

type ConsentContextValue = {
  consent: ConsentState | null;
  /** Le bandeau est visible tant qu'aucun choix valide n'existe, ou à la demande. */
  bannerOpen: boolean;
  openPreferences: () => void;
  save: (choices: Choices, action: Action) => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

function writeCookie(state: ConsentState) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${serializeConsent(state)}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
}

function readCookie(): ConsentState | null {
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);
  return parseConsent(raw);
}

/**
 * Le cookie est lu côté navigateur après le montage : les pages restent statiques
 * et rien de soumis au consentement n'est chargé avant cette lecture.
 */
export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [forcedOpen, setForcedOpen] = useState(false);

  useEffect(() => {
    // Synchronisation ponctuelle avec un système externe (cookie) au montage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(readCookie());
    setReady(true);
  }, []);

  const save = useCallback((choices: Choices, action: Action) => {
    const state = createConsent(choices, crypto.randomUUID());
    writeCookie(state);
    setConsent(state);
    setForcedOpen(false);
    // Registre des consentements (preuve). Un échec réseau n'empêche pas la navigation.
    void fetch("/api/consent", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...state, action }),
      keepalive: true,
    }).catch(() => undefined);
  }, []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      bannerOpen: forcedOpen || (ready && consent === null),
      openPreferences: () => setForcedOpen(true),
      save,
    }),
    [consent, forcedOpen, ready, save],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent doit être utilisé dans <ConsentProvider>.");
  return ctx;
}
