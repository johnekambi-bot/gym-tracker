# PROGRESS

## Phase 1 — Fondations · terminée le 06/12/2026

### Fait

- Socle : Next.js 16 (App Router), TypeScript strict, Tailwind CSS v4, composants façon
  shadcn/ui, ESLint, Prettier, Vitest (29 tests), CI GitHub Actions.
- Trois marques configurées (`config/brands/`), sélection par `BRAND` ou par domaine (`proxy.ts`),
  thème (couleurs, typographies, rayons) et logo texte par marque, modes clair et sombre.
- Règles d'indexation par marque, `robots.txt` (robots IA explicitement autorisés sur B) et
  `sitemap.xml` par marque, canonicals.
- Configuration sans valeur en dur : `config/expert.ts` (désactivé, donc mode « guide
  indépendant »), `config/company.ts` (FR ou AE), `config/site.ts`, `.env.example`.
- Authentification Supabase (lien magique + Google), `/connexion`, callback, déconnexion,
  protection de `/app` et `/admin` par rôle.
- Migration `0001_fondations.sql` : `profiles`, `athletes`, `consent_records`, `audit_log`, RLS
  stricte, triggers (création de profil, protection et journalisation des rôles).
- Pages légales (modèles avec `[À COMPLÉTER]`) : mentions légales, CGV, confidentialité, cookies,
  rétractation (avec le formulaire type).
- Bandeau cookies conforme CNIL, registre des consentements, Consent Mode v2, Plausible.
- Pages provisoires : accueil (promesse, méthode en 5 étapes, appel à l'action vers le quiz), à
  propos, contact, quiz (« bientôt »), espace membre, admin, 404. Mentions de non-affiliation en
  pied de page.

### Vérifié

- `npm run lint`, `typecheck`, `test` et `build` (avec et sans `BRAND`) passent.
- Avec `BRAND=b`, toutes les pages publiques sont statiques.
- Test manuel sur serveur de production : bonne marque selon le domaine, canonicals et `noindex`
  corrects, `/app` redirige vers `/connexion`, `/api/consent` valide son entrée, en-têtes de
  sécurité présents.
- Mobile (iPhone 13) : pas de débordement horizontal ; « Tout refuser » écrit le cookie, ferme le
  bandeau, et aucun script Google n'est chargé.
- Migration SQL et RLS testées sur Postgres 16 : un parent ne voit que ses données, ne peut pas
  changer son rôle, ne peut pas écrire pour un autre parent ; un admin voit tout, et ses
  changements de rôle sont journalisés.

### Non vérifié

- Connexion réelle (lien magique, Google) : il faut un projet Supabase.
- Lighthouse : à mesurer sur un déploiement Vercel (cible ≥ 90 en phase 10).

### Reste à faire

Phase 2 (tunnel : quiz, scoring, rapport, Brevo). Voir `PLAN.md`.

### Décisions humaines nécessaires

1. **Dépôt dédié** : déplacer `passeport-basket-usa/` dans son propre dépôt (recommandé), ou le
   garder dans `gym-tracker`.
2. **Supabase** : créer un projet en région UE, appliquer `supabase/migrations/0001_fondations.sql`,
   activer Google comme fournisseur d'authentification, ajouter les URL de redirection
   (`https://<domaine>/auth/callback`), puis nommer le premier admin :
   `update public.profiles set role = 'admin' where email = '…';`
3. **Domaines** des trois marques et **logos** (`/public`, champ `logo.src`).
4. **Société** qui encaisse (France ou Émirats) et ses mentions ; **médiateur** de la
   consommation ; relecture des pages légales par un avocat.
5. **Durée d'accès au contenu** (« à vie » ou un nombre de mois).
6. **Expert partenaire** : accord, nom, biographie, photo.
