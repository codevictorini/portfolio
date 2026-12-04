alter table public.extension_user_counts drop constraint if exists extension_user_counts_slug_check;
alter table public.extension_user_counts
  add constraint extension_user_counts_slug_check
  check (slug in ('yalsify', 'smartschool-mod', 'puntklik', 'samurai'));

notify pgrst, 'reload schema';
