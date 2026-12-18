ALTER TABLE public.internships
  ADD COLUMN IF NOT EXISTS company_overview text,
  ADD COLUMN IF NOT EXISTS company_location text,
  ADD COLUMN IF NOT EXISTS company_email text;
