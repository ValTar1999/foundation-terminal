// Cloudflare Turnstile: проверка «не бот» при создании аккаунта и отправке кода. Без ключа VITE_TURNSTILE_KEY выключена.
// Почти всегда проходит незаметно; если Cloudflare сомневается, внизу страницы появляется его окошко.
const KEY = import.meta.env.VITE_TURNSTILE_KEY || '';
const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const LIMIT = 60000; // человеку может понадобиться время, чтобы нажать галочку
let loading = null;

const load = () => loading || (loading = new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = SRC; s.async = true;
  s.onload = () => ok(window.turnstile);
  s.onerror = () => { loading = null; no(new Error('captcha')); };
  document.head.appendChild(s);
}));

// одноразовый токен или undefined, если проверка выключена
export async function captchaToken() {
  if (!KEY) return undefined;
  const t = await load();
  const box = document.createElement('div'); box.className = 'captcha'; document.body.appendChild(box);
  let id, timer;
  try {
    return await new Promise((ok, no) => {
      timer = setTimeout(() => no(new Error('captcha')), LIMIT);
      id = t.render(box, { sitekey: KEY, appearance: 'interaction-only', theme: 'dark', callback: ok, 'error-callback': () => { no(new Error('captcha')); return true; } });
    });
  } finally { clearTimeout(timer); try { t.remove(id); } catch (e) {} box.remove(); }
}
