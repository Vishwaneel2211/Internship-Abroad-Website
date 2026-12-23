-- Pop-up enquiry form now asks for State and Country.
alter table public.enquiries add column if not exists state text;
alter table public.enquiries add column if not exists country text;
