alter table public.extension_user_counts drop constraint extension_user_counts_slug_check;
alter table public.extension_user_counts
  add constraint extension_user_counts_slug_check
  check (slug in ('yalsify', 'smartschool-mod', 'puntklik'));

insert into public.extension_user_counts (slug, users)
values ('puntklik', 0)
on conflict (slug) do nothing;

create or replace function public.increment_puntklik_installs()
returns bigint
language plpgsql
volatile
security invoker
set search_path = ''
as $$
declare
  new_total bigint;
begin
  update public.extension_user_counts
  set users = users + 1,
      updated_at = now()
  where slug = 'puntklik'
  returning users into new_total;

  if new_total is null then
    raise exception 'PuntKlik counter row is missing.';
  end if;

  return new_total;
end;
$$;

revoke all on function public.increment_puntklik_installs() from public, anon, authenticated;
grant execute on function public.increment_puntklik_installs() to service_role;

notify pgrst, 'reload schema';
