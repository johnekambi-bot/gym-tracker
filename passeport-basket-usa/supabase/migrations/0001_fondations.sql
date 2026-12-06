-- Phase 1 — Fondations : profils, rôles, enfant (données minimales), consentements, journal d'audit.
-- Principe : RLS activée sur toutes les tables ; un parent ne voit que ses données ;
-- les rôles `admin` et `expert` accèdent aux données nécessaires au back-office.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Rôles
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.app_role as enum ('member', 'expert', 'admin');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Profils (un par utilisateur Supabase Auth = le parent)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  first_name text,
  role public.app_role not null default 'member',
  brand text check (brand in ('a', 'b', 'c')),
  marketing_consent boolean not null default false,
  marketing_consent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Compte du parent. Le rôle n''est modifiable que par un admin (voir trigger).';

-- Fonctions d'aide pour les politiques. SECURITY DEFINER pour éviter la récursion RLS.
create or replace function public.current_role_name()
returns public.app_role
language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_staff()
returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(public.current_role_name() in ('admin', 'expert'), false) $$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(public.current_role_name() = 'admin', false) $$;

revoke all on function public.current_role_name() from public;
grant execute on function public.current_role_name() to authenticated;
grant execute on function public.is_staff() to authenticated;
grant execute on function public.is_admin() to authenticated;

-- Création automatique du profil à l'inscription.
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Un membre ne peut pas s'attribuer un rôle ; updated_at maintenu.
create or replace function public.protect_profile_columns()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  -- auth.uid() est nul pour le service role et pour une session SQL directe
  -- (éditeur SQL, migrations) : c'est ainsi qu'on nomme le premier admin.
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'Modification du rôle non autorisée';
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists profiles_protect on public.profiles;
create trigger profiles_protect
  before update on public.profiles
  for each row execute function public.protect_profile_columns();

alter table public.profiles enable row level security;

create policy "profil : lecture par soi-même ou staff"
  on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_staff());

create policy "profil : mise à jour par soi-même ou admin"
  on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------------
-- Enfant (données minimales, saisies par le parent)
-- ---------------------------------------------------------------------------
create table if not exists public.athletes (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profiles (id) on delete cascade,
  -- Prénom ou initiale uniquement. Jamais de nom de famille, de photo ni de coordonnées.
  display_name text not null check (char_length(display_name) between 1 and 40),
  birth_year smallint check (birth_year between 1990 and 2100),
  school_grade text,                       -- ex. « seconde » ; liste fermée en phase 4
  sex text check (sex in ('garcon', 'fille')), -- uniquement pour le calendrier de recrutement
  position text,
  height_cm smallint check (height_cm between 100 and 250),
  level text,
  club_status text,
  gpa_fr numeric(4, 2) check (gpa_fr between 0 and 20),
  goal text,
  annual_budget_eur integer check (annual_budget_eur >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists athletes_parent_idx on public.athletes (parent_id);

alter table public.athletes enable row level security;

create policy "enfant : le parent gère ses fiches"
  on public.athletes for all to authenticated
  using (parent_id = auth.uid())
  with check (parent_id = auth.uid());

create policy "enfant : lecture staff"
  on public.athletes for select to authenticated
  using (public.is_staff());

-- ---------------------------------------------------------------------------
-- Registre des consentements cookies (preuve, art. 7.1 RGPD). Écriture serveur uniquement.
-- ---------------------------------------------------------------------------
create table if not exists public.consent_records (
  id bigint generated always as identity primary key,
  consent_id uuid not null,
  brand text not null check (brand in ('a', 'b', 'c')),
  version smallint not null,
  analytics boolean not null,
  ads boolean not null,
  action text not null check (action in ('accept_all', 'reject_all', 'custom')),
  chosen_at timestamptz not null,
  user_agent_hash text,
  recorded_at timestamptz not null default now()
);

create index if not exists consent_records_consent_idx on public.consent_records (consent_id);

alter table public.consent_records enable row level security;

create policy "consentements : lecture admin"
  on public.consent_records for select to authenticated
  using (public.is_admin());
-- Pas de politique d'insertion : seul le service role (route /api/consent) écrit.

-- ---------------------------------------------------------------------------
-- Journal d'audit (actions sensibles : rôles, remboursements, suppressions RGPD…)
-- ---------------------------------------------------------------------------
create table if not exists public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  target_table text,
  target_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_log_created_idx on public.audit_log (created_at desc);

alter table public.audit_log enable row level security;

create policy "audit : lecture admin"
  on public.audit_log for select to authenticated
  using (public.is_admin());
-- Écriture : service role uniquement.

-- Trace des changements de rôle.
create or replace function public.log_role_change()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    insert into public.audit_log (actor_id, action, target_table, target_id, details)
    values (auth.uid(), 'role_change', 'profiles', new.id::text,
            jsonb_build_object('from', old.role, 'to', new.role));
  end if;
  return new;
end $$;

drop trigger if exists profiles_log_role on public.profiles;
create trigger profiles_log_role
  after update of role on public.profiles
  for each row execute function public.log_role_change();

-- updated_at pour athletes.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

drop trigger if exists athletes_touch on public.athletes;
create trigger athletes_touch
  before update on public.athletes
  for each row execute function public.touch_updated_at();
