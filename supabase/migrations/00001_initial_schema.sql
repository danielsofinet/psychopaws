-- Psychopaws initial schema

-- Webinars
create table public.webinars (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  subtitle text,
  description text, -- HTML content
  poster_image_url text,
  price_cents integer not null default 0,
  currency text not null default 'EUR',
  bunny_video_id text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  access_mode text not null default 'days_after_purchase' check (access_mode in ('fixed_date', 'days_after_purchase')),
  access_fixed_expiry timestamptz,
  access_days_after_purchase integer not null default 30,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text not null,
  webinar_id uuid not null references public.webinars(id) on delete restrict,
  stripe_session_id text unique not null,
  stripe_payment_intent_id text,
  amount_paid_cents integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded')),
  purchased_at timestamptz not null default now(),
  access_expires_at timestamptz not null,
  marketing_opt_in boolean not null default false,
  created_at timestamptz not null default now()
);

-- Admins
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin'))
);

-- Site content (key-value CMS)
create table public.site_content (
  key text primary key,
  value jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- Updated_at trigger function
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger webinars_updated_at
  before update on public.webinars
  for each row execute function public.set_updated_at();

create trigger site_content_updated_at
  before update on public.site_content
  for each row execute function public.set_updated_at();

-- Indexes
create index orders_user_id_idx on public.orders(user_id);
create index orders_webinar_id_idx on public.orders(webinar_id);
create index orders_stripe_session_id_idx on public.orders(stripe_session_id);
create index webinars_slug_idx on public.webinars(slug);
create index webinars_status_idx on public.webinars(status);

-- Seed default site content
insert into public.site_content (key, value) values
  ('landing_hero', '{"title": "Comprenez vos animaux", "subtitle": "Webinaires en psychologie animale par une professionnelle passionnée", "cta_text": "Découvrir les replays"}'),
  ('landing_value_props', '[{"title": "Expertise professionnelle", "description": "Des années d''expérience en comportement animal condensées en formations accessibles."}, {"title": "Accès flexible", "description": "Regardez les replays à votre rythme, depuis chez vous, pendant 30 jours."}, {"title": "Approche bienveillante", "description": "Une méthode respectueuse et positive pour une meilleure relation avec votre animal."}]'),
  ('about', '{"title": "À propos", "content": "<p>Passionnée par la psychologie animale depuis plus de 15 ans, je propose des webinaires pour aider les propriétaires à mieux comprendre le comportement de leurs compagnons.</p><p>Chaque webinaire aborde un thème spécifique avec des conseils pratiques et des cas concrets. Mon approche se veut bienveillante, respectueuse de l''animal et accessible à tous.</p>"}');
