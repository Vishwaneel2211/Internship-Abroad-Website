alter table public.testimonials
  add column if not exists headline text,
  add column if not exists video_url text;
