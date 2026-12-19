create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  source_page text,
  status text not null default 'new',
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

alter table public.enquiries enable row level security;

drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries"
  on public.enquiries for insert to anon, authenticated
  with check (true);

drop policy if exists "Staff can manage enquiries" on public.enquiries;
create policy "Staff can manage enquiries"
  on public.enquiries for all to authenticated
  using (exists (select 1 from public.staff where staff.user_id = auth.uid()))
  with check (exists (select 1 from public.staff where staff.user_id = auth.uid()));

grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
