create table if not exists public.site_data (
  key text primary key check (key = 'products'),
  products jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_data enable row level security;
revoke all on table public.site_data from anon, authenticated;
grant all on table public.site_data to service_role;

insert into public.site_data (key, products)
values ('products', '[]'::jsonb)
on conflict (key) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  4194304,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;
