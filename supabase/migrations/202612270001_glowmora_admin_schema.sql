-- Glowmora Supabase foundation
-- Run this migration in Supabase SQL Editor.
-- Auth credentials remain in Supabase Auth; never store passwords in public tables.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'customer' check (role in ('admin', 'customer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id text primary key,
  name jsonb not null default '{}'::jsonb,
  description jsonb not null default '{}'::jsonb,
  image text not null default '',
  secondary_image text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  brand text not null default '',
  category_id text references public.categories(id) on update cascade on delete set null,
  sub_category text check (sub_category in ('skincare', 'haircare')),
  price numeric(12,2) not null default 0 check (price >= 0),
  old_price numeric(12,2) check (old_price is null or old_price >= 0),
  description jsonb not null default '{}'::jsonb,
  image text not null default '',
  secondary_image text,
  gallery_images jsonb not null default '[]'::jsonb,
  ingredients_inci text,
  ingredients_note jsonb,
  skin_types text[] not null default '{}',
  size text,
  country_of_origin text,
  how_to_use jsonb,
  stock integer not null default 0 check (stock >= 0),
  is_new boolean not null default false,
  is_bestseller boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  invoice_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_email text not null,
  customer_name text not null,
  shipping_info jsonb not null default '{}'::jsonb,
  subtotal numeric(12,2) not null default 0,
  shipping numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  status text not null default 'paid'
    check (status in ('paid', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  product_name text not null,
  brand text not null default '',
  unit_price numeric(12,2) not null default 0,
  quantity integer not null check (quantity > 0)
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  user_name text not null default '',
  rating integer not null check (rating between 1 and 5),
  comment text not null default '',
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = case when public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_glowmora on auth.users;
create trigger on_auth_user_created_glowmora
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;

drop policy if exists "Profiles readable by owner or admin" on public.profiles;
create policy "Profiles readable by owner or admin" on public.profiles
  for select to authenticated using (id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists "Admins manage profiles" on public.profiles;
create policy "Admins manage profiles" on public.profiles
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories" on public.categories
  for select to anon, authenticated using (true);
drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories" on public.categories
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products
  for select to anon, authenticated using (true);
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Customers read own orders" on public.orders;
create policy "Customers read own orders" on public.orders
  for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
drop policy if exists "Admins manage orders" on public.orders;
create policy "Admins manage orders" on public.orders
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "Customers create own orders" on public.orders;
create policy "Customers create own orders" on public.orders
  for insert to authenticated with check (user_id = (select auth.uid()));

drop policy if exists "Read order items with order access" on public.order_items;
create policy "Read order items with order access" on public.order_items
  for select to authenticated using (
    exists (select 1 from public.orders o where o.id = order_id
      and (o.user_id = (select auth.uid()) or (select public.is_admin())))
  );
drop policy if exists "Customers add items to own orders" on public.order_items;
create policy "Customers add items to own orders" on public.order_items
  for insert to authenticated with check (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid()))
  );
drop policy if exists "Admins manage order items" on public.order_items;
create policy "Admins manage order items" on public.order_items
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Public read reviews" on public.reviews;
create policy "Public read reviews" on public.reviews
  for select to anon, authenticated using (true);
drop policy if exists "Signed-in customers create reviews" on public.reviews;
create policy "Signed-in customers create reviews" on public.reviews
  for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists "Admins manage reviews" on public.reviews;
create policy "Admins manage reviews" on public.reviews
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.reviews to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.categories, public.products, public.orders, public.order_items, public.reviews to authenticated;
create or replace function public.admin_delete_user(target_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $func$
begin
  if not (select public.is_admin()) then
    raise exception 'admin access required' using errcode = '42501';
  end if;
  if target_user_id = (select auth.uid()) then
    raise exception 'cannot delete the currently signed-in administrator';
  end if;
  delete from auth.users where id = target_user_id;
end;
$func$;

grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.admin_delete_user(uuid) to authenticated;

-- IMPORTANT: promote the first administrator manually after creating that account:
-- update public.profiles set role = 'admin' where email = 'YOUR_LOGIN_EMAIL';
-- Never expose the Supabase service-role/secret key in the browser or repository.
