-- ============================================================================
-- NIPOON CLOTHING — Supabase Database & Storage Setup Script
-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Products Table
create table if not exists public.products (
  id text primary key,
  title text not null,
  category text not null default 'women',
  tags jsonb not null default '[]'::jsonb,
  price_usd numeric(10,2) not null,
  original_usd numeric(10,2) not null,
  rating numeric(3,1) not null default 4.9,
  reviews integer not null default 12,
  sold_percent integer not null default 50,
  is_flash boolean not null default false,
  is_new boolean not null default true,
  is_bestseller boolean not null default false,
  sizes jsonb not null default '["XS","S","M","L","XL"]'::jsonb,
  colors jsonb not null default '[]'::jsonb,
  fit jsonb not null default '{"small":8,"trueToSize":84,"large":8}'::jsonb,
  fabric text not null default 'Premium Nipoon Studio Fabric',
  description text not null default '',
  created_at timestamptz not null default now()
);

-- 2. Enable Row Level Security (RLS)
alter table public.products enable row level security;

-- Public visitors can read products
create policy "Public can view products"
  on public.products for select
  using (true);

-- Only signed-in owner/admin can insert, update, delete
-- IMPORTANT: In Supabase Auth -> Providers -> Email, disable "Allow new users to sign up"
-- after creating your own owner account so only you can log in to admin.html!
create policy "Authenticated owner can insert products"
  on public.products for insert
  to authenticated
  with check (true);

create policy "Authenticated owner can update products"
  on public.products for update
  to authenticated
  using (true);

create policy "Authenticated owner can delete products"
  on public.products for delete
  to authenticated
  using (true);

-- 3. Public Image Storage Bucket for Product Photos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Authenticated owner can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "Authenticated owner can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');
