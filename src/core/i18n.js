// Языки. Тексты лежат в src/lang/<код>.js, общие данные — в src/data/story.js. Движок текстов не содержит.
import data from '../data/story.js';
import en from '../lang/en.js';
import ru from '../lang/ru.js';
import { S, rt } from './state.js';
import { esc, has, store } from './util.js';

export const TF = { data, en, ru };
export const D = data;
export const LANGS = D.langs.filter(c => TF[c]);

function pickLang() {
  const ok = c => (c = String(c || '').toLowerCase().slice(0, 2), LANGS.includes(c) ? c : null);
  try { const q = ok(new URLSearchParams(location.search).get('lang')); if (q) return q; } catch (e) {}
  const s = ok(store.get('scp-lang')); if (s) return s;
  const nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);
  for (const l of nav) { const c = ok(l); if (c) return c; }
  return LANGS[0]; // по умолчанию — английский
}
rt.lang = pickLang();

export const L = () => TF[rt.lang];

// подстановка {name}, {n}… в строку. {NAME} — имя заглавными (голос 079), {name} — как есть
export const fmt = (s, v = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) =>
  has(v, k) ? v[k] : (k === 'name' || k === 'NAME') && S.name ? esc(k === 'NAME' ? S.name.toUpperCase() : S.name) : m);
export const M = (k, v) => fmt(L().m[k], v);

// скрытые команды без перевода (как в настоящем терминале) и девиз Фонда
export const SECRET_WORDS = { ls: 'ls', dir: 'ls', cat: 'cat', type: 'cat', more: 'cat', 'обезопасить': 'motto', secure: 'motto' };
// команда на любом языке → внутренний ключ (английские работают всегда)
export const ALIAS = {};
LANGS.forEach(c => Object.keys(TF[c].cmd).forEach(k => TF[c].cmd[k].forEach(a => { ALIAS[a] = k; })));

export const cmdName = k => L().cmd[k][0];

// меняет только язык; перерисовку интерфейса делает ui/hud.js → setLang
export function switchLang(c) {
  if (!LANGS.includes(c)) return false;
  rt.lang = c; store.set('scp-lang', c);
  return true;
}
