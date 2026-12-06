# PLAN — Passeport Basket USA

Découpage détaillé du projet en 10 phases (section 14 du cahier des charges).
Chaque phase se termine par : tests + build verts → commit → mise à jour de `PROGRESS.md`.
Les choix techniques courants sont consignés dans `DECISIONS.md`, les faits à vérifier dans `CONTENT_TODO.md`.

Légende : ☐ à faire · ☑ fait · ⚠ dépend d'une décision ou d'un accès humain.

---

## Phase 1 — Fondations

1. ☑ Squelette Next.js (App Router, Server Components), TypeScript strict, Tailwind CSS v4, composants façon shadcn/ui (`components/ui`).
2. ☑ Outillage : ESLint (flat config `eslint-config-next`), Prettier (+ tri des classes Tailwind), Vitest, scripts `lint`, `typecheck`, `test`, `build`.
3. ☑ Configuration centralisée, sans valeur en dur :
   - `config/brands/{a,b,c}.ts` + `config/brands/index.ts` (schéma Zod, registre, résolution par domaine) ;
   - `config/expert.ts` (`enabled` false par défaut → mode « guide indépendant ») ;
   - `config/company.ts` (société France ou Émirats, TVA, mentions `[À COMPLÉTER]`) ;
   - `config/site.ts` (mentions de non-affiliation, contact, constantes publiques) ;
   - `lib/env.ts` (lecture et validation Zod des variables d'environnement) + `.env.example`.
4. ☑ Multi-marques : `proxy.ts` (ex-middleware, Next 16) qui associe le domaine à une marque et pose l'en-tête `x-brand` ; variable `BRAND` prioritaire (un projet Vercel par marque = pages statiques). Thème (couleurs, typographies) injecté en variables CSS par marque.
5. ☑ Règles d'indexation par marque (base) : `robots.ts`, métadonnées, `noindex` sur les marques non-SEO hors pages autorisées. (Sitemap complet + llms.txt en phase 8.)
6. ☑ Authentification Supabase : lien magique + Google, `/connexion`, `/auth/callback`, `/auth/deconnexion`, protection de `/app` et `/admin` (rôles `member`, `expert`, `admin`), rafraîchissement de session dans le proxy. Fonctionne en mode dégradé si Supabase n'est pas configuré.
7. ☑ Migration SQL initiale (`supabase/migrations/0001_fondations.sql`) : `profiles` (+ rôle), `athletes`, `consent_records`, `audit_log`, déclencheur de création de profil, RLS stricte, fonctions `is_staff()`.
8. ☑ Design system : jetons (couleurs, rayons, espacements) en variables CSS par marque, mode clair/sombre, typographies auto-hébergées (Fontsource), composants de base (Button, Card, Input, Label, Badge, Container), en-tête et pied de page de marque avec mentions légales obligatoires.
9. ☑ Pages légales (modèles) : `/mentions-legales`, `/cgv`, `/confidentialite`, `/cookies`, `/retractation`, avec emplacements `[À COMPLÉTER]` et avertissement « à faire valider par un avocat ».
10. ☑ Consentement cookies conforme CNIL : bandeau (« Tout refuser » aussi simple que « Tout accepter »), personnalisation, cookie `pb_consent` versionné, registre côté serveur (`/api/consent` → `consent_records`), Consent Mode v2 (`default: denied`), gtag/GA4 chargés seulement après consentement, Plausible sans cookie.
11. ☑ Pages publiques provisoires : `/` (squelette de l'accueil), `/a-propos`, `/contact`, 404.
12. ☑ CI GitHub Actions : install, lint, typecheck, tests, build.
13. ☑ Documents : `README.md`, `DECISIONS.md`, `PROGRESS.md`, `CONTENT_TODO.md`.

## Phase 2 — Tunnel d'entrée

1. ☐ `config/quiz-scoring.ts` (pondérations documentées) et `config/recruiting-rules.ts` (dates clés par sexe et division, chaque règle avec source + date, `[À VÉRIFIER]` sinon).
2. ☐ Moteur de quiz pur et testé (`lib/quiz/`) : 12 questions, score sur 100, 3 priorités, fenêtre de calendrier, alertes amateurisme et « 5 saisons en 5 ans ».
3. ☐ UI `/quiz` : un écran par question, barre de progression, mobile d'abord, sauvegarde locale des réponses.
4. ☐ Capture d'e-mail avant le rapport complet (aperçu flouté), consentement RGPD explicite, double opt-in configurable.
5. ☐ Tables `quiz_responses`, `reports` ; `/resultats/[id]` (lien non devinable).
6. ☐ `lib/email/` : interface fournisseur + implémentation Brevo (contacts, attributs, listes, transactionnel) + implémentation « console » pour le dev ; modèles React Email (rapport).
7. ☐ Offre Kit Éligibilité (37 €) sur la page de résultats (bouton Checkout branché en phase 3).
8. ☐ Tests Vitest (scoring, calendrier, alertes) + Playwright (quiz complet sur mobile).

## Phase 3 — Paiements

1. ☐ `scripts/stripe-seed.ts` : produits + prix par `lookup_key` (dont 3 × 139 €, abonnement Club, variantes de prix par marque).
2. ☐ `config/offers.ts` (offres par marque) + `config/entitlements.ts` (droits par offre).
3. ☐ Checkout : bump `bump_modeles`, paiement en 3 fois, codes promo, Stripe Tax, adresse de facturation, case de renonciation au droit de rétractation (non précochée) stockée en metadata.
4. ☐ Webhooks idempotents (`stripe_events`) : création/rattachement du compte, droits, retrait sur remboursement, abonnements.
5. ☐ Upsell un clic (`audit`, PaymentIntent off-session sur moyen enregistré) → downsell (`audit_express`) ; compteur réel `AUDIT_MONTHLY_CAP`.
6. ☐ Opt-in explicite du Club après 12 mois.
7. ☐ E-mails transactionnels (accès, reçu, confirmation de renonciation sur support durable).
8. ☐ Conversions Google Ads / Plausible (après consentement).

## Phase 4 — Plateforme

1. ☐ Pipeline MDX (`/content`) + frontmatter Zod + composants MDX (section 6.2) + glossaire alimenté par `<MotAmericain>`.
2. ☐ Tableau de bord « Mon Passeport », profil parent/enfant (collecte minimale), plan personnalisé.
3. ☐ Lecteur de leçon : en-tête (date de vérification), sommaire, navigation, progression auto, « Résumer », « Écouter » (Web Speech fr-FR), notes, favoris, actions à cocher, bandeau « Mis à jour le… ».
4. ☐ Quiz de leçon + examen de module (80 %) depuis `/content/quizzes/*.json`.
5. ☐ Gamification : XP, niveaux, `config/badges.ts`, séries, certificat PDF.
6. ☐ Flashcards (répétition espacée simple).

## Phase 5 — Outils

Convertisseur de notes (`config/grade-conversion-fr.ts`), calculateur de coût (+ version publique avec capture), comparateur d'offres, calendrier personnalisé (.ics), mini-CRM des coachs (relances e-mail), générateur d'e-mails aux coachs (+ option IA).

## Phase 6 — Assistant IA

Indexation (pgvector, repli plein texte), endpoint de réponse citant les leçons, détection des sujets sensibles, file de relecture `/admin/questions`, limites d'usage, journalisation, e-mails.

## Phase 7 — Contenu

15 modules (~75 leçons) rédigés module par module avec recherche et vérification des sources officielles au moment de la rédaction ; quiz, glossaire (≥ 80), flashcards (≥ 150), kit modèles, échantillon vérifié de 30 écoles.

## Phase 8 — SEO et GEO

Pages piliers et 30 articles (marque B), JSON-LD complet, sitemap par marque, robots détaillés (robots IA autorisés sur B), `llms.txt` / `llms-full.txt`, canonicals vers B.

## Phase 9 — Page de vente et séquences e-mail

`/formation` en 3 variantes (A : offre unique + bonus ; B : 3 paliers ; C : 297 € + audit en upsell), séquences Brevo complètes.

## Phase 10 — Admin et finitions

Back-office (statistiques, relecture IA, audits, veille des règles, codes promo, affiliation), tests Playwright de bout en bout, Lighthouse ≥ 90, accessibilité, README complet.

---

## Points qui demandent une décision humaine (suivis dans `PROGRESS.md`)

- ⚠ Emplacement définitif du code : dépôt dédié (recommandé) ou sous-dossier actuel.
- ⚠ Comptes : Supabase (région UE), Stripe, Brevo, Vercel, Plausible, Anthropic, Google Ads.
- ⚠ Domaines des 3 marques et logos.
- ⚠ Société qui encaisse (France ou Émirats) et mentions légales.
- ⚠ Accord avec l'expert partenaire.
- ⚠ Valeur de `AGENCY_PRICE_ANCHOR`, date `LAUNCH_PRICE_END`, médiateur de la consommation.
