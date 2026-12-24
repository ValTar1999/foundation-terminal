-- Ночная очистка пустых аккаунтов. Сначала включите расширение: Supabase → Database → Extensions → pg_cron.
select cron.schedule('clean-empty-users', '23 3 * * *', 'select public.clean_empty_users()');
