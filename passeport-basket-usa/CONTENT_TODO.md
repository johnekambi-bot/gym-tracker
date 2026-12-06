# CONTENT_TODO — faits à vérifier et contenus à fournir

Toute mention `[À VÉRIFIER]` ou `[À COMPLÉTER]` du site doit figurer ici.
Règle : aucun chiffre, aucune règle, aucun témoignage inventé (section 0).

## À compléter par le propriétaire

| Où                                           | Quoi                                                                                                          |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `config/company.ts` / variables `COMPANY_*`  | Raison sociale, forme, capital, immatriculation, adresse, TVA, directeur de la publication, e-mail de contact |
| `config/company.ts` / `COMPANY_MEDIATOR_*`   | Médiateur de la consommation (nom, site, adresse)                                                             |
| `config/expert.ts` / `EXPERT_*`              | Nom, fonction, photo, biographie et signature de l'expert (après signature de l'accord)                       |
| `/a-propos`                                  | Histoire du projet                                                                                            |
| `config/brands/*.ts`                         | Domaines définitifs, logos                                                                                    |
| `config/site.ts` / `ACCESS_CONTENT_DURATION` | Durée d'accès au contenu : « à vie » ou un nombre de mois                                                     |
| `/cgv` article 8                             | Modalités de vérification de la garantie « Dossier prêt »                                                     |
| `/confidentialite`                           | Région Supabase, mécanisme de transfert de chaque sous-traitant, durées de conservation                       |

## À vérifier (juriste / avocat)

| Où                       | Point                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `/mentions-legales`      | Mentions applicables si la société est établie aux Émirats                                      |
| `config/company.ts`      | Adresse de Vercel Inc. (hébergeur)                                                              |
| `config/company.ts` (AE) | Mention de TVA et loi applicable pour une société aux Émirats                                   |
| `/cgv` article 4         | Conséquences d'un impayé en paiement fractionné                                                 |
| `/cgv` article 6         | Parcours si la case de renonciation n'est pas cochée (accès différé à J+14 ?)                   |
| `/cgv` article 7         | Régime de l'audit (prestation de service, article L221-28, 1°)                                  |
| `/cgv` article 9         | Références de la garantie légale de conformité des contenus numériques (L224-25-12 et suivants) |
| `/cgv` article 11        | Fermeture de la plateforme européenne de règlement en ligne des litiges (RLL) en 2025           |
| `/confidentialite`       | Âge du consentement numérique ; parcours « joueur » mineur du quiz                              |
| `/cookies`               | Durée des cookies Supabase et Google Ads ; consentement nécessaire pour le cookie d'affiliation |

## Faits réglementaires (phase 7)

Le cahier des charges cite des chiffres et des règles (règle des 5 saisons en 5 ans, doctrine NCAA
de mai 2026 sur l'amateurisme, budgets College Board 2025-26, frais de Montverde et d'IMG, plafond
de partage de revenus, seuil NIL Go, etc.). **Aucun n'a encore été publié sur le site.** Chacun
sera vérifié sur la source officielle au moment de la rédaction du module concerné, puis consigné
ici avec sa source et sa date.
