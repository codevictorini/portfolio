create table public.extension_user_counts (
  slug text primary key check (slug in ('yalsify', 'smartschool-mod')),
  users bigint not null check (users >= 0),
  updated_at timestamptz not null default now()
);

alter table public.extension_user_counts enable row level security;
revoke all on table public.extension_user_counts from public, anon, authenticated;
grant select, insert, update on table public.extension_user_counts to service_role;

notify pgrst, 'reload schema';
