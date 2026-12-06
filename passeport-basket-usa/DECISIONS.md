# DECISIONS — choix techniques

Choix courants pris sans demander de validation (règle de la section 0), avec leur raison.
Format : date · décision · pourquoi · comment revenir en arrière.

## Phase 1 — 06/12/2026

1. **Emplacement du code : sous-dossier `passeport-basket-usa/` du dépôt `gym-tracker`.**
   La session n'a accès qu'à ce dépôt, qui contient un autre projet. Le sous-dossier évite de
   toucher aux fichiers existants. Le dossier est autonome (son propre `package.json`, sa CI
   filtrée par chemin) : il peut être déplacé tel quel dans un dépôt dédié, ce qui est recommandé.
   Sur Vercel, régler « Root Directory » sur `passeport-basket-usa`.

2. **Next.js 16.5, React 19.3, TypeScript 6.0.**
   Dernières versions stables. TypeScript 7 (réécriture en Go) existe, mais `eslint-config-next`
   exige `typescript < 6.1` ; on reste en 6.0. ESLint 9 (et non 10) pour la même raison de
   compatibilité des plugins.

3. **`proxy.ts` au lieu de `middleware.ts`.** Next 16 a renommé la convention ; `middleware` est
   déprécié.

4. **Sélection de la marque : variable `BRAND` d'abord, puis domaine, puis `DEFAULT_BRAND`.**
   Recommandation : un projet Vercel par marque avec `BRAND=a|b|c`. Les pages publiques sont alors
   statiques (vérifié au build), ce qui sert l'objectif Lighthouse ≥ 90. Le mode « un seul
   déploiement, marque par domaine » fonctionne aussi (le proxy pose l'en-tête `x-brand`), mais
   rend les pages dynamiques. En local : `a.localhost:3000`, `b.localhost:3000`, `c.localhost:3000`.

5. **Configuration des marques validée par Zod, surchargeable par variables d'environnement**
   (`BRAND_A_DOMAIN`, `BRAND_A_GOOGLE_ADS_ID`…). Les domaines ne sont pas confirmés : on peut les
   changer sans toucher au code. Le build échoue si plus d'une marque est `seo.primary`.

6. **Règle d'indexation centralisée dans `lib/seo/indexing.ts`** (fonction pure et testée) :
   zones privées en `noindex` partout ; marque B indexe tout le public ; A et C indexent seulement
   `/`, `/formation`, `/quiz` ; leur contenu éditorial (`/guides`, `/blog`, `/glossaire`, `/faq`,
   `/outils`) porte un canonical vers B ; le reste est `noindex`. `robots.txt` et `sitemap.xml`
   dérivent de cette même règle.

7. **Thème par marque en variables CSS injectées dans `<head>`** (Tailwind v4, `@theme inline`).
   Couleurs en OKLCH, mode clair et sombre par marque. Le mode sombre suit la préférence système,
   avec un bouton qui enregistre le choix (`localStorage`) ; un petit script bloquant évite le
   flash au chargement.

8. **Polices auto-hébergées via Fontsource** (Inter, Outfit, Fraunces, variables).
   `next/font/google` télécharge les polices au build depuis Google, ce qui dépend du réseau de
   build ; Fontsource les embarque dans `node_modules`. Seuls les sous-ensembles utilisés sont
   téléchargés (`unicode-range`).

9. **Composants « façon shadcn/ui » écrits à la main dans `components/ui`** (cva + tailwind-merge +
   Radix `Slot`), au lieu du générateur `shadcn` : même résultat et même API, sans dépendre d'un
   générateur interactif. On pourra ajouter d'autres composants avec `npx shadcn add`.

10. **Authentification : `@supabase/ssr`**, lien magique et Google via des Server Actions,
    callback compatible PKCE (`code`) et `token_hash`. Le proxy rafraîchit la session et protège
    `/app` et `/admin`. Le rôle est revérifié côté serveur (`requireStaff`). Les redirections
    après connexion n'acceptent que des chemins internes (`safeNextPath`, testé).
    `getSessionUser` appelle `connection()` pour que les pages protégées ne soient jamais
    prérendues.

11. **Rôles stockés dans `profiles.role`** (enum `member | expert | admin`). Un trigger interdit à
    un non-admin de changer un rôle ; le premier admin se nomme depuis l'éditeur SQL de Supabase.
    Chaque changement de rôle est tracé dans `audit_log`. Migration et politiques RLS testées sur
    un Postgres 16 local, avec un schéma `auth` simulé.

12. **Consentement cookies : bandeau maison** plutôt qu'une plateforme de gestion du consentement
    (CMP) payante. « Tout refuser » et « Tout accepter » ont la même forme ; aucune case n'est
    précochée ; le choix dure 6 mois, avec une version (`CONSENT_VERSION`) pour forcer un nouveau
    choix. Le cookie est lu dans le navigateur après le montage (les pages restent statiques).
    gtag.js n'est chargé qu'après un accord (Consent Mode v2 « basique », plus prudent vis-à-vis de
    la CNIL que le mode « avancé »). Registre des preuves : `/api/consent` → `consent_records`
    (identifiant aléatoire du choix, empreinte salée du navigateur, pas d'adresse IP).
    Si une certification de CMP par Google devient nécessaire pour Google Ads dans l'EEE, il
    faudra peut-être passer à une CMP certifiée [À VÉRIFIER en phase 3].

13. **Plausible chargé pour tous** (pas de cookie, pas de consentement requis). Script
    configurable (`PLAUSIBLE_SCRIPT_SRC`) pour passer à un proxy first-party.

14. **Variables d'environnement toutes optionnelles en phase 1** (`lib/env.ts`, Zod) : le site
    démarre sans aucun compte externe. Chaque fonctionnalité vérifie ce qu'il lui faut.

15. **En-têtes de sécurité de base** (`nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`,
    `Permissions-Policy`). La Content Security Policy viendra en phase 3, une fois les domaines de
    Stripe et Google fixés.

16. **CI : `.github/workflows/passeport-basket-ci.yml` à la racine du dépôt**, filtrée sur le
    sous-dossier : lint, typecheck, Prettier, Vitest, build multi-marques et build `BRAND=b`.
