-- Облачные сохранения «Терминала Фонда».
-- Каждый игрок (в том числе анонимный) видит и меняет только свою строку — это обеспечивает RLS, а не код сайта.
create table if not exists public.saves (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  ch         smallint not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;

drop policy if exists own_save on public.saves;
create policy own_save on public.saves for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- защита от мусора: сохранение не больше 64 КБ
alter table public.saves drop constraint if exists saves_size;
alter table public.saves add constraint saves_size check (pg_column_size(data) < 65536);
