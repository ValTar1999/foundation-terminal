// Платные главы. В открытой сборке глав 4–9 нет: их текст и данные лежат в пакетах s2 и s3 на сервере
// и добавляются сюда после входа, если у игрока есть доступ (cloud.js → downloadPack).
// В полной сборке (без VITE_GATE) всё уже на месте и модуль ничего не меняет.
import { TF, D, LANGS } from './i18n.js';
import { NUMBERS, rewrite, tailsFor } from './personal.js';
import { store } from './util.js';

export const GATED = !!D.gate;                 // { s2: версия, s3: версия } — ставит сборка (tools/split.mjs)
export const seasonOf = ch => ch >= 7 ? 's3' : ch >= 4 ? 's2' : null;
export const chReady = n => n === 1 || (!!(D.ch && D.ch[n]) && LANGS.every(c => TF[c].ch && TF[c].ch[n]));

// ── личные номера ──
let tails = tailsFor(0);
export function personalize(seed) {
  const to = tailsFor(seed || 0);
  rewrite([D, ...LANGS.map(c => TF[c])], tails, to);
  tails = to;
}

// ── пакет ──
// выражения в JSON записаны как { "$re": [текст, флаги] }
const revive = (k, v) => v && typeof v === 'object' && Array.isArray(v.$re) ? new RegExp(v.$re[0], v.$re[1]) : v;
const merge = (to, from) => Object.keys(from).forEach(k => {
  if (/^(ch|files|dialogs)$/.test(k)) to[k] = Object.assign(to[k] || {}, from[k]); else to[k] = from[k];
});

export function addPack(text) {
  const p = JSON.parse(text, revive);
  if (!p || !p.D || !LANGS.every(c => p[c])) throw new Error('bad pack');
  rewrite(p, NUMBERS.map(x => x.base.slice(2)), tails); // пакет всегда с номерами из сценария
  merge(D, p.D); LANGS.forEach(c => merge(TF[c], p[c]));
}

// ── копия в браузере: без сети купленные главы продолжают открываться ──
const key = s => 'scp-pack-' + s;
export const cachedPack = s => { try { const o = JSON.parse(store.get(key(s)) || 'null'); return o && o.v === D.gate[s] ? o.t : null; } catch (e) { return null; } };
export const cachePack = (s, t) => store.set(key(s), JSON.stringify({ v: D.gate[s], t }));
export const dropPacks = () => ['s2', 's3'].forEach(s => store.remove(key(s)));
