// Облачные сохранения (Supabase). Без ключей в сборке модуль ничего не делает — игра живёт на localStorage.
// Ключи публичные (Project URL и anon key), берутся из VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY при сборке.
// Права на чтение и запись чужих строк закрывает база (RLS, supabase/migrations), а не этот код.

// Vite подставляет значения при сборке; без переменных окружения это пустые строки
const URL_ = import.meta.env.VITE_SUPABASE_URL || '';
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let client = null;     // клиент Supabase (или подставной в тестах)
let user = null;
let timer = null, pending = null;
const DEBOUNCE = 2000; // сохранения идут часто — в облако уходит последнее за 2 секунды

export const cloudOn = () => !!client || (!!URL_ && !!KEY && typeof navigator !== 'undefined' && !/jsdom/i.test(navigator.userAgent));

// для тестов: подставить свой клиент с тем же интерфейсом, что у supabase-js
export function setClient(c) { client = c; user = null; }

async function getClient() {
  if (client) return client;
  const { createClient } = await import('@supabase/supabase-js');
  client = createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'scp-auth' } });
  return client;
}

// пользователь есть всегда: при первом запуске создаётся анонимный
export async function ensureUser() {
  if (!cloudOn()) return null;
  if (user) return user;
  const c = await getClient();
  const { data } = await c.auth.getSession();
  if (data && data.session) { user = data.session.user; return user; }
  const r = await c.auth.signInAnonymously();
  if (r.error) throw r.error;
  user = r.data.user;
  return user;
}

// облачное сохранение текущего пользователя (сырые данные, разбирает parseSave) или null
export async function pull() {
  const u = await ensureUser(); if (!u) return null;
  const c = await getClient();
  const { data, error } = await c.from('saves').select('data').eq('user_id', u.id).maybeSingle();
  if (error) throw error;
  return data ? data.data : null;
}

async function upsert(snap) {
  const u = await ensureUser(); if (!u) return;
  const c = await getClient();
  const { error } = await c.from('saves').upsert({ user_id: u.id, data: snap, ch: snap.ch, updated_at: new Date(snap.t).toISOString() });
  if (error) throw error;
}

// поставить сохранение в очередь; ошибки сети не мешают игре — локальная копия уже записана
export function queuePush(snap) {
  if (!cloudOn()) return;
  pending = snap;
  clearTimeout(timer);
  timer = setTimeout(flush, DEBOUNCE);
}

export async function flush() {
  clearTimeout(timer); timer = null;
  const s = pending; pending = null;
  if (!s) return;
  try { await upsert(s); } catch (e) { if (!pending) pending = s; } // не вышло — попробуем со следующим сохранением
}

// сброс прогресса: облачная копия тоже стирается, иначе она вернётся при следующей загрузке
export async function clearRemote() {
  pending = null; clearTimeout(timer);
  if (!cloudOn()) return;
  try {
    const u = await ensureUser(); if (!u) return;
    const c = await getClient();
    await c.from('saves').delete().eq('user_id', u.id);
  } catch (e) {}
}

// при закрытии вкладки отправляем то, что ещё в очереди
if (typeof window !== 'undefined') window.addEventListener('pagehide', () => { if (pending) flush(); });
