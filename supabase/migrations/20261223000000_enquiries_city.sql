-- Pop-up enquiry form now asks for State and City instead of Country.
alter table public.enquiries add column if not exists city text;
