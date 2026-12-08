// Состояние игры. Модуль ни от чего не зависит, его импортируют все остальные.
import { store } from './util.js';

export const SAVE_KEY = 'scp-term';

// name — имя сотрудника; ch — текущая глава; past — концовки пройденных глав ({1:'release', 2:'expose'})
// level — допуск; seen — до какого уровня сюжетные сцены уже показаны (после перезагрузки недосмотренная сцена повторяется)
// choice — открыт выбор концовки; ending — выбранная концовка; secret — расшифрован файл 3000
// flags — сюжетные отметки (допросы, задания, находки 914); found — открытые результаты 914; dlg — идущий диалог
// step — 'standby' | 'boot' | 'login' | 'in'
export const fresh = () => ({ name: null, ch: 1, past: {}, level: 0, seen: 0, step: 'standby', breach: false, choice: false, ending: null, secret: false, flags: {}, found: [], dlg: null, exitArmed: false, endArmed: null, hist: [], hi: 0 });
export const S = fresh();

// служебное состояние, которое не сохраняется: язык интерфейса и ступень подсказки
export const rt = { lang: 'en', hintStep: { at: null, n: 0 } };

export function save() {
  store.set(SAVE_KEY, JSON.stringify({ name: S.name, ch: S.ch, past: S.past, level: S.level, seen: S.seen, choice: S.choice, ending: S.ending, secret: S.secret, flags: S.flags, found: S.found }));
}

export const flag = f => !!S.flags[f];
export function setFlag(f) { if (f && !S.flags[f]) { S.flags[f] = true; save(); } }
