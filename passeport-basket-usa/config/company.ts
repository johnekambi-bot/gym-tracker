/**
 * Société qui encaisse. Non choisie (France ou Émirats arabes unis) : tout est configurable.
 * Les champs `[À COMPLÉTER]` sont affichés tels quels dans les pages légales pour être repérés.
 * Toutes les pages légales sont des MODÈLES à faire valider par un avocat.
 */
export type Jurisdiction = "FR" | "AE";

export type CompanyConfig = {
  jurisdiction: Jurisdiction;
  legalName: string;
  legalForm: string;
  shareCapital: string;
  /** SIREN/RCS en France, numéro de licence commerciale aux Émirats. */
  registrationLabel: string;
  registrationNumber: string;
  address: string;
  /** Numéro de TVA intracommunautaire (FR) ou TRN (AE). */
  vatLabel: string;
  vatNumber: string;
  /** Mention à afficher sur les prix et factures. */
  vatNotice: string;
  publicationDirector: string;
  contactEmail: string;
  host: { name: string; address: string; website: string };
  /** Médiateur de la consommation (obligatoire pour un vendeur établi en France). */
  mediator: { name: string; website: string; address: string };
  /** Loi applicable et juridiction compétente pour les CGV. */
  governingLaw: string;
};

const PLACEHOLDER = "[À COMPLÉTER]";

const env = (key: string) => process.env[key]?.trim() || PLACEHOLDER;

const jurisdiction: Jurisdiction = process.env.COMPANY_JURISDICTION === "AE" ? "AE" : "FR";

export const company: CompanyConfig = {
  jurisdiction,
  legalName: env("COMPANY_LEGAL_NAME"),
  legalForm: env("COMPANY_LEGAL_FORM"),
  shareCapital: env("COMPANY_SHARE_CAPITAL"),
  registrationLabel:
    jurisdiction === "FR" ? "SIREN / RCS" : "Numéro de licence commerciale (trade licence)",
  registrationNumber: env("COMPANY_REGISTRATION_NUMBER"),
  address: env("COMPANY_ADDRESS"),
  vatLabel:
    jurisdiction === "FR" ? "N° de TVA intracommunautaire" : "TRN (Tax Registration Number)",
  vatNumber: env("COMPANY_VAT_NUMBER"),
  vatNotice:
    jurisdiction === "FR"
      ? "Prix indiqués toutes taxes comprises (TTC), TVA française applicable."
      : "Prix indiqués toutes taxes comprises. La TVA applicable est calculée selon votre pays de résidence. [À VÉRIFIER avec le comptable]",
  publicationDirector: env("COMPANY_PUBLICATION_DIRECTOR"),
  contactEmail: env("COMPANY_CONTACT_EMAIL"),
  host: {
    name: "Vercel Inc.",
    address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis [À VÉRIFIER]",
    website: "https://vercel.com",
  },
  mediator: {
    name: env("COMPANY_MEDIATOR_NAME"),
    website: env("COMPANY_MEDIATOR_WEBSITE"),
    address: env("COMPANY_MEDIATOR_ADDRESS"),
  },
  governingLaw:
    jurisdiction === "FR"
      ? "droit français"
      : "[À COMPLÉTER : loi applicable — attention, les règles protectrices du consommateur de son pays de résidence restent applicables]",
};

export function isPlaceholder(value: string): boolean {
  return value.includes("[À COMPLÉTER]");
}
