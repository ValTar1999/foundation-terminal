// Главы, досье, коды допуска, загрузка сохранения.
// Данные главы 1 лежат на верхнем уровне story.js и lang/*.js, глав 2+ — в D.ch[n] и L().ch[n].
import { S, flag, SAVE_KEY } from './state.js';
import { TF, D, LANGS, L, fmt } from './i18n.js';
import { esc, store } from './util.js';
import { chReady } from './packs.js';

export const DC = () => S.ch > 1 ? D.ch[S.ch] : D;              // структура текущей главы
export const chOf = lng => S.ch > 1 ? lng.ch[S.ch] : lng;       // тексты текущей главы на языке lng
export const CH = () => chOf(L());

// код уровня: общий (цифры) или словесный на любом из языков
export const codeOk = (lvl, code) => (DC().codes[lvl] && DC().codes[lvl].test(code)) || LANGS.some(c => chOf(TF[c]).codes[lvl] && chOf(TF[c]).codes[lvl].test(code));
export const hasCode = lvl => lvl <= DC().maxLevel && (!!DC().codes[lvl] || LANGS.some(c => !!chOf(TF[c]).codes[lvl]));
// последняя глава истории. В открытой сборке глав 4–9 нет, но история на главе 3 не заканчивается (D.total)
export const lastCh = () => { if (D.total) return D.total; let n = 1; while (D.ch && D.ch[n + 1] && LANGS.every(c => TF[c].ch && TF[c].ch[n + 1])) n++; return n; };

// условие строки/диалога: { past: {1:'release'} или {6:['keepself','both']}, flag, noflag }
export const pastOk = c => Object.keys(c.past || {}).every(k => Array.isArray(c.past[k]) ? c.past[k].includes(S.past[k]) : S.past[k] === c.past[k]) && (!c.flag || flag(c.flag)) && (!c.noflag || !flag(c.noflag));

// досье текущего языка: заголовок и текст из языкового файла, уровень доступа — из story.js
export const FILES = all => {
  const o = new Map();
  D.order.forEach(k => {
    const f = D.files[k];
    if (L().files[k] && f && S.ch >= (f.ch || 1) && (all || !f.hidden || S.secret || S.ch > 1)) o.set(k, Object.assign({ id: k }, f, L().files[k]));
  });
  return o;
};
// документ по имени: «открыть нейман» → id из story.js (alias)
export const fileId = a => (Object.keys(D.files).find(k => (D.files[k].alias || []).includes(a)) || a);
// записи журнала и письма открываются по уровням допуска: строка — всегда, { min } — с уровня min
export const avail = arr => arr.filter(x => typeof x === 'string' || (S.level >= (x.min || 0) && pastOk(x) && (!x.flag || !!S.flags[x.flag])));

// [[N|текст]] — текст скрыт, пока допуск ниже N
export const red = t => t.replace(/\[\[(\d)\|((?:[^\]]|\](?!\]))+)\]\]/g, (m, n, s) =>
  S.level >= +n ? s : '<span class="red" title="' + esc(fmt(L().ui.needLevel, { n })) + '">' + '█'.repeat(Math.min(s.length, 28)) + '</span>');

// данные из хранилища проверяются: испорченная запись не должна вешать терминал
export function load() {
  try { return parseSave(JSON.parse(store.get(SAVE_KEY) || 'null')); } catch (e) { return null; }
}

// разбор сохранения из любого источника (localStorage или облако); версия 1 — без полей v и t
export function parseSave(d) {
  try {
    if (!d || typeof d.name !== 'string' || !d.name.trim()) return null;
    const ch = Math.min(lastCh(), Math.max(1, parseInt(d.ch, 10) || 1));
    const past = {};
    Object.keys(d.past && typeof d.past === 'object' ? d.past : {}).forEach(k => {
      if (/^\d$/.test(k) && +k < ch && typeof d.past[k] === 'string' && /^\w{1,20}$/.test(d.past[k])) past[k] = d.past[k];
    });
    if (!chReady(ch)) return null; // глава ещё не загружена: boot.js сначала получает пакет
    const dc = ch > 1 ? D.ch[ch] : D;
    const level = Math.min(dc.maxLevel, Math.max(ch > 1 ? dc.start : 1, parseInt(d.level, 10) || 1));
    const seen = Math.min(level, Math.max(1, parseInt(d.seen, 10) || level)); // старые сохранения без seen считаем просмотренными
    return {
      name: d.name.slice(0, 24), ch, past, level, seen,
      choice: d.choice === true && (dc.choiceAtLevel ? level >= dc.choiceAtLevel : level === dc.maxLevel),
      ending: (dc.choices || []).includes(d.ending) ? d.ending : null,
      secret: d.secret === true,
      flags: Object.fromEntries(Object.keys(d.flags && typeof d.flags === 'object' ? d.flags : {}).filter(k => /^[\w-]{1,40}$/.test(k)).map(k => [k, true])),
      found: Array.isArray(d.found) ? d.found.filter(x => typeof x === 'string' && /^[\w:.-]{1,40}$/.test(x)).slice(0, 200) : [],
      seed: Number.isInteger(d.seed) && d.seed > 0 && d.seed <= 0x7fffffff ? d.seed : 0,
      t: Number.isFinite(d.t) ? d.t : 0,
      cmds: Number.isInteger(d.cmds) && d.cmds >= 0 ? d.cmds : 0,
      mem079: Number.isInteger(d.mem079) && d.mem079 >= 0 ? d.mem079 : null,
      chCmd0: Number.isInteger(d.chCmd0) && d.chCmd0 >= 0 ? d.chCmd0 : 0,
      clockWin: typeof d.clockWin === 'string' ? d.clockWin.slice(0, 40) : null,
      clockCmd0: Number.isInteger(d.clockCmd0) && d.clockCmd0 >= 0 ? d.clockCmd0 : 0,
      tries: Number.isInteger(d.tries) && d.tries >= 0 && d.tries < 20 ? d.tries : 0,
      lockTo: Number.isInteger(d.lockTo) && d.lockTo >= 0 ? d.lockTo : 0,
      locks: Number.isInteger(d.locks) && d.locks >= 0 && d.locks < 10 ? d.locks : 0,
      retry: d.retry && typeof d.retry === 'object' && !Array.isArray(d.retry) ? Object.fromEntries(Object.entries(d.retry).filter(([k, v]) => /^\w{1,30}$/.test(k) && Number.isInteger(v) && v >= 0).slice(0, 20)) : {}
    };
  } catch (e) { return null; }
}
