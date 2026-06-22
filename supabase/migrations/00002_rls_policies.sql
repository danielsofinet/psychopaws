-- RLS Policies

-- Helper function: is current user an admin?
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$ language sql security definer stable;

-- Enable RLS on all tables
alter table public.webinars enable row level security;
alter table public.orders enable row level security;
alter table public.admins enable row level security;
alter table public.site_content enable row level security;

-- WEBINARS
-- Anyone can view published webinars
create policy "Public can view published webinars"
  on public.webinars for select
  using (status = 'published');

-- Admins can do everything
create policy "Admins full access to webinars"
  on public.webinars for all
  using (public.is_admin())
  with check (public.is_admin());

-- ORDERS
-- Users can view their own orders
create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

-- Admins can view all orders
create policy "Admins can view all orders"
  on public.orders for select
  using (public.is_admin());

-- Admins can update orders (for refunds)
create policy "Admins can update orders"
  on public.orders for update
  using (public.is_admin());

-- Only service role inserts orders (webhook), no user policy needed for insert

-- ADMINS
-- Admins can view the admins table
create policy "Admins can view admins"
  on public.admins for select
  using (public.is_admin());

-- SITE CONTENT
-- Anyone can read site content
create policy "Public can read site content"
  on public.site_content for select
  using (true);

-- Admins can upsert site content
create policy "Admins can insert site content"
  on public.site_content for insert
  with check (public.is_admin());

create policy "Admins can update site content"
  on public.site_content for update
  using (public.is_admin());

-- STORAGE: posters bucket
-- Policies for the 'posters' storage bucket are configured in Supabase dashboard:
-- Public read (SELECT) for all
-- Admin insert/update/delete
