create table if not exists public.offices (
  id uuid primary key default gen_random_uuid(),
  country text not null,
  flag text not null default '',
  company text not null,
  address text not null,
  phone text,
  email text,
  sort integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists offices_published_sort_idx
  on public.offices (published, sort, id);

alter table public.offices enable row level security;

drop policy if exists "Public can read published offices" on public.offices;
create policy "Public can read published offices"
  on public.offices for select to anon, authenticated
  using (published = true);

drop policy if exists "Staff can manage offices" on public.offices;
create policy "Staff can manage offices"
  on public.offices for all to authenticated
  using (exists (select 1 from public.staff where staff.user_id = auth.uid()))
  with check (exists (select 1 from public.staff where staff.user_id = auth.uid()));

grant select on public.offices to anon, authenticated;
grant all on public.offices to authenticated;

insert into public.offices
  (id, country, flag, company, address, phone, email, sort, published)
values
  (
    '30000000-0000-4000-8000-000000000001',
    'Mumbai, India',
    'india',
    'Star Sea Management Pvt Ltd',
    'Plot No. 47, Haware Fantasia Business Park, Sector 30A, Vashi, Navi Mumbai 400703',
    '+91 9987714747',
    'mumbai@starseamanagement.com',
    1,
    true
  ),
  (
    '30000000-0000-4000-8000-000000000002',
    'Germany',
    'germany',
    'Star Sea Management GmbH',
    'Hedwig-Porschütz-Straße, 10557 Berlin',
    '+49 176 84333860',
    'crewing.de@starseamanagement.com',
    2,
    true
  )
on conflict (id) do nothing;
