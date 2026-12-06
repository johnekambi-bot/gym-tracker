# Passeport Basket USA

Site public, plateforme de formation, tunnel de vente, assistant IA et back-office pour les parents
qui préparent un projet de basket et d'études aux États-Unis. Une seule base de code sert trois
marques.

- Plan et avancement : [`PLAN.md`](PLAN.md), [`PROGRESS.md`](PROGRESS.md)
- Choix techniques : [`DECISIONS.md`](DECISIONS.md)
- Faits à vérifier : [`CONTENT_TODO.md`](CONTENT_TODO.md)

## Démarrer en local

Prérequis : Node.js ≥ 20.9 (22 recommandé).

```bash
cd passeport-basket-usa
npm install
cp .env.example .env.local   # tout est optionnel en phase 1
npm run dev
```

- Marque A : http://a.localhost:3000
- Marque B : http://b.localhost:3000
- Marque C : http://c.localhost:3000
- `http://localhost:3000` affiche `DEFAULT_BRAND` (ou celle de `BRAND`).

Sans Supabase, le site fonctionne ; seule la connexion est désactivée.

## Commandes

| Commande                      | Rôle                             |
| ----------------------------- | -------------------------------- |
| `npm run dev`                 | Serveur de développement         |
| `npm run build` / `npm start` | Build et serveur de production   |
| `npm run lint`                | ESLint                           |
| `npm run typecheck`           | TypeScript                       |
| `npm test`                    | Tests Vitest                     |
| `npm run format`              | Prettier                         |
| `npm run check`               | Tout ce qui précède, comme la CI |

## Structure

```
app/(site)/        pages publiques (en-tête et pied de page de la marque)
app/app/           espace membre (protégé)
app/admin/         back-office (rôles admin et expert)
app/auth/          callback et déconnexion
app/api/           routes serveur (registre des consentements…)
config/            marques, expert, société, constantes : aucune valeur en dur ailleurs
components/        ui/ (design system), layout/, consent/, legal/
lib/               brand, auth, supabase, seo, consent, env
proxy.ts           sélection de la marque et protection des routes (ex-middleware)
supabase/          migrations SQL (RLS)
tests/             tests Vitest
```

## Configurer Supabase

1. Créer un projet en **région UE**.
2. Appliquer `supabase/migrations/0001_fondations.sql` (éditeur SQL ou `supabase db push`).
3. Authentication → Providers : activer **Email** (lien magique) et **Google**.
4. Authentication → URL Configuration : ajouter `https://<domaine>/auth/callback` pour chaque
   marque (et `http://*.localhost:3000/auth/callback` en local).
5. Renseigner `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY`.
6. Se connecter une fois, puis se nommer admin dans l'éditeur SQL :
   `update public.profiles set role = 'admin' where email = 'vous@exemple.fr';`

## Déployer sur Vercel

Recommandé : **un projet Vercel par marque**, tous branchés sur ce dépôt.

- Root Directory : `passeport-basket-usa`
- Région des fonctions : `fra1` (ou `cdg1`)
- Variables : `BRAND=a` (ou `b`, `c`), `SITE_URL`, Supabase, société, etc. (voir `.env.example`)
- Domaine : celui de la marque

Avec `BRAND` défini, les pages publiques sont statiques. Il est aussi possible de servir les trois
domaines depuis un seul projet, sans `BRAND` : la marque est alors déduite du domaine.

## Ajouter une marque

1. Créer `config/brands/d.ts` sur le modèle de `a.ts`.
2. Ajouter `"d"` à `BRAND_IDS` dans `config/brands/schema.ts` et l'importer dans
   `config/brands/index.ts`.
3. Mettre à jour la contrainte `check (brand in (...))` des tables concernées (nouvelle migration).
4. Créer le projet Vercel avec `BRAND=d`.

## Activer l'expert

Renseigner `EXPERT_NAME`, `EXPERT_TITLE`, `EXPERT_PHOTO` (fichier dans `/public/expert/`), la
biographie et la signature dans `config/expert.ts`, puis passer `EXPERT_ENABLED=true`. Le bloc
expert, le badge « Validé par » et les upsells d'audit apparaissent automatiquement.

## Phases suivantes

Mise à jour d'une leçon, changement de prix, Stripe, Brevo : documentés au fil des phases (voir
`PLAN.md`).
