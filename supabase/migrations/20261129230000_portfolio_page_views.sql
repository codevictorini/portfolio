create table public.portfolio_page_views (
  id smallint primary key check (id = 1),
  total_views bigint not null default 0 check (total_views >= 0),
  updated_at timestamptz not null default now()
);

insert into public.portfolio_page_views (id, total_views)
values (1, 0);

alter table public.portfolio_page_views enable row level security;
revoke all on table public.portfolio_page_views from public, anon, authenticated;
grant select, update on table public.portfolio_page_views to service_role;

create or replace function public.increment_portfolio_page_views()
returns bigint
language plpgsql
volatile
security invoker
set search_path = ''
as $$
declare
  new_total bigint;
begin
  update public.portfolio_page_views
  set total_views = total_views + 1,
      updated_at = now()
  where id = 1
  returning total_views into new_total;

  if new_total is null then
    raise exception 'Portfolio page view counter row is missing.';
  end if;

  return new_total;
end;
$$;

revoke all on function public.increment_portfolio_page_views() from public, anon, authenticated;
grant execute on function public.increment_portfolio_page_views() to service_role;

notify pgrst, 'reload schema';
