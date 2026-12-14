create table if not exists public.homepage_regions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  sort integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.homepage_region_countries (
  id uuid primary key default gen_random_uuid(),
  region_id uuid not null references public.homepage_regions(id) on delete cascade,
  name text not null,
  href text not null,
  flag_image text,
  sort integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists homepage_region_countries_region_sort_idx
  on public.homepage_region_countries (region_id, sort, id);

alter table public.homepage_regions enable row level security;
alter table public.homepage_region_countries enable row level security;

drop policy if exists "Public can read published homepage regions" on public.homepage_regions;
create policy "Public can read published homepage regions"
  on public.homepage_regions for select to anon, authenticated
  using (published = true);

drop policy if exists "Staff can manage homepage regions" on public.homepage_regions;
create policy "Staff can manage homepage regions"
  on public.homepage_regions for all to authenticated
  using (exists (select 1 from public.staff where staff.user_id = auth.uid()))
  with check (exists (select 1 from public.staff where staff.user_id = auth.uid()));

drop policy if exists "Public can read published homepage region countries" on public.homepage_region_countries;
create policy "Public can read published homepage region countries"
  on public.homepage_region_countries for select to anon, authenticated
  using (
    published = true
    and exists (
      select 1
      from public.homepage_regions
      where homepage_regions.id = homepage_region_countries.region_id
        and homepage_regions.published = true
    )
  );

drop policy if exists "Staff can manage homepage region countries" on public.homepage_region_countries;
create policy "Staff can manage homepage region countries"
  on public.homepage_region_countries for all to authenticated
  using (exists (select 1 from public.staff where staff.user_id = auth.uid()))
  with check (exists (select 1 from public.staff where staff.user_id = auth.uid()));

grant select on public.homepage_regions, public.homepage_region_countries to anon, authenticated;
grant all on public.homepage_regions, public.homepage_region_countries to authenticated;

insert into public.homepage_regions (id, name, description, sort, published) values
  ('10000000-0000-4000-8000-000000000001', 'Asia', 'Explore internship destinations across Asia.', 1, true),
  ('10000000-0000-4000-8000-000000000002', 'Europe', 'Explore opportunities in European industries and workplaces.', 2, true),
  ('10000000-0000-4000-8000-000000000003', 'Middle East', 'Explore internship destinations across the Gulf and wider Middle East.', 3, true),
  ('10000000-0000-4000-8000-000000000004', 'North America', 'Explore internship destinations in Canada and the United States.', 4, true)
on conflict (id) do nothing;

insert into public.homepage_region_countries (id, region_id, name, href, flag_image, sort, published) values
  ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'Malaysia', 'destination-malaysia.html', 'assets/images/flags/malaysia.svg', 1, true),
  ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', 'Singapore', 'destination-singapore.html', 'assets/images/flags/singapore.svg', 2, true),
  ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000001', 'Turkey', 'destination-turkey.html', 'assets/images/flags/turkey.svg', 3, true),
  ('20000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000002', 'Germany', 'destination-germany.html', 'assets/images/flags/germany.svg', 1, true),
  ('20000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000002', 'Greece', 'destination-greece.html', 'assets/images/flags/greece.svg', 2, true),
  ('20000000-0000-4000-8000-000000000006', '10000000-0000-4000-8000-000000000003', 'Kuwait', 'destination-kuwait.html', 'assets/images/flags/kuwait.svg', 1, true),
  ('20000000-0000-4000-8000-000000000007', '10000000-0000-4000-8000-000000000003', 'Oman', 'destination-oman.html', 'assets/images/flags/oman.svg', 2, true),
  ('20000000-0000-4000-8000-000000000008', '10000000-0000-4000-8000-000000000003', 'Qatar', 'destination-qatar.html', 'assets/images/flags/qatar.svg', 3, true),
  ('20000000-0000-4000-8000-000000000009', '10000000-0000-4000-8000-000000000003', 'Saudi Arabia', 'destination-saudi-arabia.html', 'assets/images/flags/saudi-arabia.svg', 4, true),
  ('20000000-0000-4000-8000-000000000010', '10000000-0000-4000-8000-000000000003', 'UAE', 'destination-uae.html', 'assets/images/flags/uae.svg', 5, true),
  ('20000000-0000-4000-8000-000000000011', '10000000-0000-4000-8000-000000000004', 'Canada', 'destination-canada.html', 'assets/images/flags/canada.svg', 1, true),
  ('20000000-0000-4000-8000-000000000012', '10000000-0000-4000-8000-000000000004', 'USA', 'destination-usa.html', 'assets/images/flags/usa.svg', 2, true)
on conflict (id) do nothing;
