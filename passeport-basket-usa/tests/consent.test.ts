import { describe, expect, it } from "vitest";
import {
  CONSENT_MAX_AGE_SECONDS,
  CONSENT_VERSION,
  createConsent,
  parseConsent,
  serializeConsent,
  toGoogleConsent,
} from "@/lib/consent/consent";

const now = new Date("2026-12-06T10:00:00Z");

describe("cookie de consentement", () => {
  it("relit ce qui a été écrit", () => {
    const state = createConsent({ analytics: true, ads: false }, "id-1", now);
    expect(parseConsent(serializeConsent(state), now)).toEqual(state);
  });

  it("rejette les valeurs absentes ou corrompues", () => {
    expect(parseConsent(undefined, now)).toBeNull();
    expect(parseConsent("pas-du-json", now)).toBeNull();
    expect(
      parseConsent(
        encodeURIComponent(
          '{"v":1,"id":"x","analytics":"oui","ads":false,"ts":"2026-12-01T00:00:00Z"}',
        ),
        now,
      ),
    ).toBeNull();
  });

  it("redemande le consentement après changement de version", () => {
    const old = {
      ...createConsent({ analytics: true, ads: true }, "id", now),
      v: CONSENT_VERSION - 1,
    };
    expect(parseConsent(serializeConsent(old), now)).toBeNull();
  });

  it("expire après environ 6 mois", () => {
    const state = createConsent({ analytics: true, ads: true }, "id", now);
    const later = new Date(now.getTime() + (CONSENT_MAX_AGE_SECONDS + 60) * 1000);
    expect(parseConsent(serializeConsent(state), later)).toBeNull();
  });
});

describe("Consent Mode v2", () => {
  it("tout est refusé par défaut", () => {
    expect(toGoogleConsent(null)).toEqual({
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });

  it("la publicité ouvre les trois signaux publicitaires", () => {
    expect(toGoogleConsent({ analytics: false, ads: true })).toEqual({
      analytics_storage: "denied",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  });
});
