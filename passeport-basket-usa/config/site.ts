/** Constantes publiques communes à toutes les marques. */

export const LOCALE = "fr-FR";

/** Mention obligatoire en pied de page et sur la page de vente (section 12 du cahier des charges). */
export const LEGAL_DISCLAIMER =
  "Non affilié à la NCAA, à la NAIA, à la NJCAA ni à la FFBB. NCAA est une marque de la National Collegiate Athletic Association. Aucune garantie de bourse ou d'admission. Ce contenu ne constitue pas un conseil juridique, fiscal ou en immigration.";

/** Liens du pied de page légal. */
export const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgv", label: "CGV" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/cookies", label: "Cookies" },
  { href: "/retractation", label: "Droit de rétractation" },
] as const;

/** Texte exact de la case à cocher (non précochée) au paiement. */
export const WITHDRAWAL_WAIVER_TEXT =
  "Je demande l'accès immédiat au contenu numérique et je reconnais perdre mon droit de rétractation dès le début de l'accès.";

/** Durées liées à l'offre (configurables, à confirmer). */
export const ACCESS = {
  updatesMonths: Number(process.env.ACCESS_UPDATES_MONTHS ?? 12),
  /** "lifetime" ou un nombre de mois. À confirmer par le propriétaire. */
  contentAccess: process.env.ACCESS_CONTENT_DURATION ?? "lifetime",
  guaranteeDays: Number(process.env.GUARANTEE_DAYS ?? 30),
} as const;
