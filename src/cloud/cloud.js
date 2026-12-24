// Аккаунт игрока, облачные сохранения и платные главы (Supabase). Без ключей в сборке модуль ничего не делает — игра живёт на localStorage.
// Ключи публичные (Project URL и anon key), берутся из VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY при сборке.
// Права на чтение и запись чужих строк закрывает база (RLS, supabase/migrations), а не этот код.

import { captchaToken } from './captcha.js';

// Vite подставляет значения при сборке; без переменных окружения это пустые строки
const URL_ = import.meta.env.VITE_SUPABASE_URL || '';
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let client = null;     // клиент Supabase (или подставной в тестах)
let user = null;
let timer = null, pending = null;
let joining = null;    // вход уже идёт: параллельные запросы ждут его, а не создают второй аккаунт
let held = false;      // идёт смена аккаунта: локальное сохранение нельзя отправить поверх чужого облачного
const DEBOUNCE = 2000; // сохранения идут часто — в облако уходит последнее за 2 секунды

export const cloudOn = () => !!client || (!!URL_ && !!KEY && typeof navigator !== 'undefined' && !/jsdom/i.test(navigator.userAgent));

// для тестов: подставить свой клиент с тем же интерфейсом, что у supabase-js
export function setClient(c) { client = c; user = null; joining = null; held = false; }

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
  if (!joining) joining = join().finally(() => { joining = null; });
  return joining;
}
async function join() {
  const c = await getClient();
  const { data } = await c.auth.getSession();
  if (data && data.session) { user = data.session.user; return user; }
  const token = await captchaToken();
  const r = await c.auth.signInAnonymously(token ? { options: { captchaToken: token } } : undefined);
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
  if (held) return;
  clearTimeout(timer);
  timer = setTimeout(flush, DEBOUNCE);
}

export async function flush() {
  clearTimeout(timer); timer = null;
  if (held) return true;
  const s = pending; pending = null;
  if (!s) return true;
  try { await upsert(s); return true; } catch (e) { if (!pending) pending = s; return false; } // не вышло — попробуем со следующим сохранением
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

// ── вход по почте ──
// Ошибки приходят кодом (e.code); наружу отдаём короткое имя, текст — в языковых файлах.
const why = e => {
  const c = String((e && e.code) || ''), m = String((e && e.message) || '');
  if (/rate_limit/.test(c) || (e && e.status === 429)) return 'rate';
  if (/otp_expired|invalid_credentials/.test(c) || /expired|invalid.*(token|otp)/i.test(m)) return 'code';
  if (/email_address_invalid|validation_failed/.test(c)) return 'email';
  if (/captcha/i.test(c + m)) return 'captcha';
  return 'net';
};

// почта текущего аккаунта, null — игрок без почты; ошибка сети — исключение
export async function accountEmail() { const u = await ensureUser(); return (u && u.email) || null; }

// отправить код. Анонимный игрок привязывает почту к своему аккаунту (id и покупки не меняются);
// если почта уже занята — это вход в существующий аккаунт. Возвращает { type } для проверки кода или { error }.
export async function sendCode(email) {
  try {
    const c = await getClient();
    let u = null; try { u = await ensureUser(); } catch (e) {} // без анонимного аккаунта всё равно можно войти
    if (u && !u.email) {
      const { error } = await c.auth.updateUser({ email });
      if (!error) return { type: 'email_change' };
      if (!/email_exists|user_already_exists/.test(error.code || '')) return { error: why(error) };
    }
    const token = await captchaToken();
    const { error } = await c.auth.signInWithOtp({ email, options: Object.assign({ shouldCreateUser: !u }, token ? { captchaToken: token } : {}) });
    return error ? { error: why(error) } : { type: 'email' };
  } catch (e) { return { error: why(e) }; }
}

// проверить код. После успеха отправка сохранений стоит на паузе, пока игра не выберет, чей прогресс оставить (resume)
export async function checkCode(email, code, type) {
  try {
    const c = await getClient();
    held = true; clearTimeout(timer); timer = null;
    const { data, error } = await c.auth.verifyOtp({ email, token: code, type });
    if (error || !data || !data.user) { resume(); return { error: error ? why(error) : 'code' }; }
    user = data.user; pending = null;
    return { ok: true };
  } catch (e) { resume(); return { error: why(e) }; }
}
export function resume() { if (!held) return; held = false; if (pending) queuePush(pending); }

// выйти на этом устройстве. Сначала прогресс должен дойти до облака, иначе он пропадёт
export async function signOut() {
  try {
    if (!(await flush())) return { error: 'net' };
    const c = await getClient();
    const { error } = await c.auth.signOut({ scope: 'local' });
    if (error) return { error: why(error) };
    user = null; pending = null;
    return { ok: true };
  } catch (e) { return { error: 'net' }; }
}

// удалить аккаунт со всеми данными (функция delete_me в базе)
export async function deleteAccount() {
  try {
    await ensureUser();
    const c = await getClient();
    const { error } = await c.rpc('delete_me');
    if (error) return { error: 'net' };
    pending = null; clearTimeout(timer);
    try { await c.auth.signOut({ scope: 'local' }); } catch (e) {}
    user = null;
    return { ok: true };
  } catch (e) { return { error: 'net' }; }
}

// ── доступ к сезонам ──
const SEASONS = { s2: ['s2'], s3: ['s3'], all: ['s2', 's3'] };
// открытые сезоны: ['s2', 's3']; ошибка сети — исключение
export async function access() {
  await ensureUser();
  const c = await getClient();
  const { data, error } = await c.from('entitlements').select('product').eq('status', 'active');
  if (error) throw error;
  return Array.from(new Set((data || []).flatMap(x => SEASONS[x.product] || [])));
}

// пакет глав из закрытого хранилища. Доступ проверяет база (policy на storage.objects), а не этот код
export async function downloadPack(season, ver) {
  const c = await getClient();
  const { data, error } = await c.storage.from('packs').download(season + '.' + ver + '.json');
  if (error) throw error;
  return data.text();
}

// при закрытии вкладки отправляем то, что ещё в очереди
if (typeof window !== 'undefined') window.addEventListener('pagehide', () => { if (pending) flush(); });
