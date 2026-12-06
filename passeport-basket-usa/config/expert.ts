/**
 * Expert partenaire. L'accord n'est pas encore signé : tout est désactivé par défaut.
 *
 * Quand `enabled` est false, le site passe en version « guide indépendant » :
 * - pas de badge « Validé par » ni de bloc expert sur l'accueil, la page de vente et /a-propos ;
 * - pas d'upsell audit (`audit`, `audit_express`) ;
 * - pas d'offre Premium avec audit.
 *
 * Activation : renseigner les champs ci-dessous puis passer EXPERT_ENABLED=true
 * (ou `enabled: true`). La photo va dans /public/expert/.
 */
export type ExpertConfig = {
  enabled: boolean;
  name: string;
  title: string;
  photo?: string;
  /** Biographie courte, factuelle, validée par l'expert lui-même. */
  bio: string;
  /** Signature affichée sous les e-mails et le bloc « Validé par ». */
  signature: string;
  /** Libellé du badge de validation du contenu. */
  validationBadge: string;
};

export const expert: ExpertConfig = {
  enabled: process.env.EXPERT_ENABLED === "true",
  name: process.env.EXPERT_NAME ?? "[À COMPLÉTER : nom de l'expert]",
  title: process.env.EXPERT_TITLE ?? "[À COMPLÉTER : fonction]",
  photo: process.env.EXPERT_PHOTO || undefined,
  bio: "[À COMPLÉTER : biographie validée par l'expert]",
  signature: "[À COMPLÉTER]",
  validationBadge: "Contenu validé par notre expert",
};

/** Fonctionnalités qui dépendent de la présence de l'expert. */
export function expertFeatures(config: ExpertConfig = expert) {
  return {
    showExpertBlock: config.enabled,
    showValidationBadge: config.enabled,
    auditUpsell: config.enabled,
    premiumWithAudit: config.enabled,
  } as const;
}
