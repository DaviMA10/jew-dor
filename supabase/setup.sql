-- JEW D'OR — Supabase setup (run in SQL Editor)
-- Protects raw award assignments. Public visitors receive only published winners via RPC.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.site_state (
  id text primary key check (id = 'main'),
  state jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.is_jewdor_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$ select exists(select 1 from public.admin_users a where a.user_id = auth.uid()) $$;

alter table public.admin_users enable row level security;
drop policy if exists "Admins can read their own admin entry" on public.admin_users;
create policy "Admins can read their own admin entry"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

alter table public.site_state enable row level security;
drop policy if exists "Admins can read site state" on public.site_state;
drop policy if exists "Admins can insert site state" on public.site_state;
drop policy if exists "Admins can update site state" on public.site_state;
create policy "Admins can read site state"
on public.site_state for select to authenticated
using (public.is_jewdor_admin());
create policy "Admins can insert site state"
on public.site_state for insert to authenticated
with check (public.is_jewdor_admin());
create policy "Admins can update site state"
on public.site_state for update to authenticated
using (public.is_jewdor_admin()) with check (public.is_jewdor_admin());

create or replace function public.jewdor_public_state()
returns jsonb
language plpgsql
security definer
set search_path = public
stable
as $$
declare s jsonb;
  published_ids jsonb;
  safe_winners jsonb;
begin
  select state into s from public.site_state where id = 'main';
  if s is null then return null; end if;
  published_ids := coalesce(s->'published','[]'::jsonb);
  safe_winners := '{}'::jsonb;
  if jsonb_typeof(s->'winners') = 'object' then
    select coalesce(jsonb_object_agg(k,v),'{}'::jsonb) into safe_winners
    from jsonb_each(s->'winners') as x(k,v)
    where published_ids ? k;
  end if;
  return s || jsonb_build_object('winners',safe_winners,'published',published_ids);
end;
$$;
revoke all on function public.jewdor_public_state() from public;
grant execute on function public.jewdor_public_state() to anon, authenticated;

-- After creating an account in Supabase Auth, get its UUID and run:
-- insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');

-- Optional but recommended: public image bucket, with admin-only uploads.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('jewdor-media', 'jewdor-media', true, 3145728, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 3145728;

drop policy if exists "Public can view JEW DOR images" on storage.objects;
create policy "Public can view JEW DOR images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'jewdor-media');
drop policy if exists "Admins can upload JEW DOR images" on storage.objects;
create policy "Admins can upload JEW DOR images"
on storage.objects for insert to authenticated
with check (bucket_id = 'jewdor-media' and public.is_jewdor_admin());
drop policy if exists "Admins can update JEW DOR images" on storage.objects;
create policy "Admins can update JEW DOR images"
on storage.objects for update to authenticated
using (bucket_id = 'jewdor-media' and public.is_jewdor_admin())
with check (bucket_id = 'jewdor-media' and public.is_jewdor_admin());
drop policy if exists "Admins can delete JEW DOR images" on storage.objects;
create policy "Admins can delete JEW DOR images"
on storage.objects for delete to authenticated
using (bucket_id = 'jewdor-media' and public.is_jewdor_admin());
