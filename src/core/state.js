// Состояние игры. Модуль ни от чего не зависит, его импортируют все остальные.
import { store } from './util.js';

export const SAVE_KEY = 'scp-term';
// версия формата сохранения: поднимаем, когда меняется структура (старые сохранения читаются в chapters.js → parseSave)
export const SAVE_VER = 2;

// name — имя сотрудника; ch — текущая глава; past — концовки пройденных глав ({1:'release', 2:'expose'})
// level — допуск; seen — до какого уровня сюжетные сцены уже показаны (после перезагрузки недосмотренная сцена повторяется)
// choice — открыт выбор концовки; ending — выбранная концовка; secret — расшифрован файл 3000
// flags — сюжетные отметки (допросы, задания, находки 914); found — открытые результаты 914; dlg — идущий диалог
// step — 'standby' | 'boot' | 'login' | 'in'
// cmds — сколько команд введено за всю игру; mem079 — номер команды, когда 079 последний раз «вспомнил» игрока;
// tries/lockTo — неверные попытки кода с ограничением (codeTries главы) и номер команды, до которой ввод кода закрыт
// chCmd0 — номер команды в начале главы; clockWin/clockCmd0 — этап ночных часов главы 6 и номер команды, с которой он начался
export const fresh = () => ({ name: null, ch: 1, past: {}, level: 0, seen: 0, step: 'standby', breach: false, choice: false, ending: null, secret: false, flags: {}, found: [], dlg: null, exitArmed: false, endArmed: null, hist: [], hi: 0, cmds: 0, mem079: null, chCmd0: 0, clockWin: null, clockCmd0: 0, tries: 0, lockTo: 0, locks: 0, retry: {}, seed: 0 });
export const S = fresh();

// служебное состояние, которое не сохраняется: язык интерфейса и ступень подсказки
// held — сохранение на платной главе, к которой сейчас нет доступа: { raw, ch }. Пока оно есть, ничего не записывается
// acct — идёт вход по почте или удаление аккаунта (game/account.js)
// chips — кнопки «по ситуации» до следующего ввода (пункты списка, повтор задания, код из подсказки);
// lastList — какой список только что показан: тогда «1» запускает его первый пункт
export const rt = { lang: 'en', hintStep: { at: null, n: 0 }, chips: [], lastList: null, held: null, acct: null };

// снимок для хранилища и облака; t — время сохранения (по нему выбирается более свежая копия)
export const snapshot = () => ({ v: SAVE_VER, t: Date.now(), name: S.name, ch: S.ch, past: S.past, level: S.level, seen: S.seen, choice: S.choice, ending: S.ending, secret: S.secret, flags: S.flags, found: S.found, cmds: S.cmds, mem079: S.mem079, chCmd0: S.chCmd0, clockWin: S.clockWin, clockCmd0: S.clockCmd0, tries: S.tries || 0, lockTo: S.lockTo || 0, locks: S.locks || 0, retry: S.retry || {}, seed: S.seed || 0 });

// подписчики на сохранение и сброс (облачная синхронизация); state.js сам ни от чего не зависит
export const hooks = { save: [], reset: [] };

export function save() {
  if (rt.held) return; // игрок ждёт доступ к своей главе — её сохранение не трогаем
  const snap = snapshot();
  store.set(SAVE_KEY, JSON.stringify(snap));
  hooks.save.forEach(f => { try { f(snap); } catch (e) {} });
}

export const flag = f => !!S.flags[f];
export function setFlag(f) { if (f && !S.flags[f]) { S.flags[f] = true; save(); } }
