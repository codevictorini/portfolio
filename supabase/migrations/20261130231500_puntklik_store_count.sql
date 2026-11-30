drop function if exists public.increment_puntklik_installs();

alter table public.extension_user_counts drop constraint if exists extension_user_counts_slug_check;
alter table public.extension_user_counts
  add constraint extension_user_counts_slug_check
  check (slug in ('yalsify', 'smartschool-mod', 'puntklik'));

-- Eventuele oude handmatige rij weghalen; smooth-worker vult hem vanuit de Web Store.
delete from public.extension_user_counts where slug = 'puntklik';

notify pgrst, 'reload schema';
