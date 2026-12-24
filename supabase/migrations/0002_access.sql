-- Доступ к платным главам, удаление аккаунта и очистка пустых аккаунтов.
-- Выполнить целиком в Supabase → SQL Editor после 0001_saves.sql. Повторный запуск безопасен.

-- ── кому какие сезоны открыты ──
create table if not exists public.entitlements (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references auth.users (id) on delete cascade,
  product      text not null check (product in ('s2', 's3', 'all')),
  provider     text not null default 'manual',          -- manual | paddle | telegram
  provider_txn text unique,                             -- номер оплаты: одна оплата — одна запись
  status       text not null default 'active' check (status in ('active', 'revoked')),
  created_at   timestamptz not null default now()
);
create index if not exists entitlements_user on public.entitlements (user_id);

-- игрок видит только свои записи и ничего не может менять: записывает доступ сервер (оплата) или владелец сайта
alter table public.entitlements enable row level security;
drop policy if exists own_entitlements on public.entitlements;
create policy own_entitlements on public.entitlements for select to authenticated
  using (user_id = (select auth.uid()));
revoke all on public.entitlements from anon, authenticated;
grant select on public.entitlements to authenticated;

-- открыт ли сезон текущему игроку
create or replace function public.has_access(season text) returns boolean
language sql stable security definer set search_path = '' as $$
  select season in ('s2', 's3') and exists (
    select 1 from public.entitlements e
    where e.user_id = (select auth.uid()) and e.status = 'active' and e.product in (season, 'all'));
$$;
revoke all on function public.has_access(text) from public, anon;
grant execute on function public.has_access(text) to authenticated;

-- ── закрытое хранилище пакетов: s2.<версия>.json и s3.<версия>.json ──
insert into storage.buckets (id, name, public) values ('packs', 'packs', false)
  on conflict (id) do update set public = false;
drop policy if exists read_bought_packs on storage.objects;
create policy read_bought_packs on storage.objects for select to authenticated
  using (bucket_id = 'packs' and public.has_access(split_part(name, '.', 1)));

-- ── «стереть»: игрок удаляет свой аккаунт, прогресс и доступы удаляются вместе с ним ──
create or replace function public.delete_me() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;

-- ── ручная выдача и отзыв (только из SQL Editor, игрокам недоступно) ──
--   select grant_access('player@mail.com', 'all');
--   select revoke_access('player@mail.com');
create or replace function public.grant_access(mail text, what text default 'all') returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid;
begin
  select id into uid from auth.users where lower(email) = lower(trim(mail));
  if uid is null then return 'Нет аккаунта с такой почтой: игрок сначала должен войти в игре командой «вход»'; end if;
  insert into public.entitlements (user_id, product) select uid, what
    where not exists (select 1 from public.entitlements where user_id = uid and product = what and status = 'active');
  return 'Готово: ' || what;
end $$;
create or replace function public.revoke_access(mail text) returns text
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  update public.entitlements set status = 'revoked' where status = 'active'
    and user_id in (select id from auth.users where lower(email) = lower(trim(mail)));
  get diagnostics n = row_count;
  return 'Отозвано доступов: ' || n;
end $$;
revoke all on function public.grant_access(text, text) from public, anon, authenticated;
revoke all on function public.revoke_access(text) from public, anon, authenticated;

-- ── анонимные аккаунты без сохранения старше 30 дней ──
create or replace function public.clean_empty_users() returns int
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  delete from auth.users u where u.is_anonymous and u.created_at < now() - interval '30 days'
    and not exists (select 1 from public.saves s where s.user_id = u.id)
    and not exists (select 1 from public.entitlements e where e.user_id = u.id);
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.clean_empty_users() from public, anon, authenticated;
