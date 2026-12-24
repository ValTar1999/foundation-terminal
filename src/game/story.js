// Сюжет: коды допуска, сюжетные сцены, прорыв 682, концовки, переход между главами, подсказки.
import { S, rt, save, flag, setFlag } from '../core/state.js';
import { D, L, M, fmt, cmdName } from '../core/i18n.js';
import { DC, CH, hasCode, codeOk, lastCh, avail, pastOk } from '../core/chapters.js';
import { chReady } from '../core/packs.js';
import { loadSeason, lockedLines, packBar, restore } from './access.js';
import { sfx } from '../audio/sound.js';
import { esc, toCyr } from '../core/util.js';
import { flicker } from '../audio/ambient.js';
import { line, lines, pause, call, bar, clearScreen, waitFor } from '../ui/output.js';
import { hud } from '../ui/hud.js';
import { dlgList, dlgOk } from './dialogs.js';

// сирена при прорыве и в концовке «Хаос» звучит хотя бы столько секунд, даже при быстром пропуске текста
const ALARM_MIN = 5;

export function raise(code) {
  const want = S.level + 1;
  if (!code) { line(M('needCode'), 'dim'); return; }
  if (!hasCode(want)) { line(M('noLevel'), 'dim'); return; }
  if (S.ending) { line(M('codeAfterEnd'), 'dim'); return; }
  if (!codeOk(want, code) && /[a-z]/.test(code) && codeOk(want, toCyr(code))) code = toCyr(code); // код транслитом
  const lim = (DC().codeTries || {})[want]; // код с ограниченным числом попыток (обвинение в главе 3)
  if (lim && S.lockTo > S.cmds) { S.lockTo++; sfx.denied(); line(M('codeLocked', { n: S.lockTo - S.cmds }), 'al'); return; }
  if (!codeOk(want, code)) {
    // код прошлого уровня — не ошибка: игрок просто ввёл его повторно
    for (let l = S.level; l >= 2; l--) if (codeOk(l, code)) { line(M('codeUsed', { n: S.level, next: want }), 'dim'); return; }
    sfx.denied(); line(M('badCode'), 'al');
    if (lim) {
      S.tries = (S.tries || 0) + 1;
      if (S.tries >= lim) { S.tries = 0; S.locks = (S.locks || 0) + 1; const n = (DC().codeLock || 8) * 2 ** (S.locks - 1); S.lockTo = S.cmds + n; line(M('codeLock', { n }), 'al'); }
      else line(M('codeTriesLeft', { n: lim - S.tries }), 'dim');
      save();
    }
    return;
  }
  const need = (DC().codeNeed || {})[want]; // код, который сначала нужно подтвердить заданием
  if (need && !flag(need)) { line(M('codeNeedTask'), 'dim'); return; }
  S.tries = 0; S.lockTo = 0; S.locks = 0;
  S.level = want; if (want === DC().maxLevel && !DC().choiceByTask) S.choice = true;
  save(); // состояние меняется сразу и не зависит от вывода на экран
  bar(M('checking'), 900);
  call(() => { hud(); sfx.granted(); if (want > 3) document.body.classList.remove('breach'); });
  line(M('granted', { n: want }), 'ok');
  const ev = CH().events[want] || [];
  if (want === 3 && S.ch === 1) { pause(1400); call(breach); call(() => markSeen(3)); return; }
  const evl = ev.filter(l => typeof l === 'string' || pastOk(l)).map(l => fmt(typeof l === 'string' ? l : l.html));
  if (evl.length) { pause(1200); call(flicker); lines(evl); }
  call(() => markSeen(want));
  if (avail(CH().mail).some(m => m.min === want)) line(M('newMail'), 'dim');
}

export function markSeen(n) { if (S.seen < n) { S.seen = n; save(); } }

// после перезагрузки: недосмотренная сюжетная сцена повторяется (без сирены), решение по 079 — напоминается
export function replayMissed() {
  if (S.seen < S.level && CH().events[S.level]) { pause(600); lines(CH().events[S.level].filter(l => typeof l === 'string' || pastOk(l)).map(l => fmt(typeof l === 'string' ? l : l.html))); call(() => markSeen(S.level)); }
  else if (S.choice && !S.ending && S.ch > 1 && (CH().events.choice || CH().events.final)) { pause(600); lines((CH().events.choice || CH().events.final).map(l => fmt(l))); }
  else if (S.choice && !S.ending) line(CH().pending || M('pending'));
}

// уровень 3 главы 1: прорыв 682, затем голос 079 с подсказкой к следующему коду
function breach() {
  if (S.breach) return; S.breach = true;
  document.body.classList.add('breach'); sfx.alarm();
  lines(L().events.alarm, 'al');
  pause(1800);
  call(flicker);
  lines(L().events[3].map(l => fmt(l)));
  call(() => { sfx.stopAlarm(ALARM_MIN); document.body.classList.remove('breach'); });
  line(M('newMail'), 'dim');
}

// финал главы: выбор концовки
export function decide(kind) {
  const dc = DC(), opt = (dc.choiceNeed || {})[kind];
  if (!S.choice || !(dc.choices || []).includes(kind)) { line(CH().noChoice || M('noChoice'), 'dim'); return; }
  if (S.ending) { line(endedMsg()); return; }
  if (opt && !(typeof opt === 'string' ? flag(opt) : pastOk(opt))) { line(CH().choiceLocked[kind], 'dim'); return; } // концовка закрыта, пока не сделано нужное
  const e = CH().endings[kind], fx = (D.endFx || {})[kind] || {};
  // решение необратимо: первый раз — предупреждение, повтор той же команды — выбор
  if (S.endArmed !== kind) { S.endArmed = kind; hud(); line(M('confirmEnd', { ch: S.ch, ending: e.name, cmd: cmdName(kind) })); return; }
  S.endArmed = null;
  S.ending = kind; save(); hud();
  bar(e.bar, fx.long ? 2600 : 2200);
  if (fx.alarm) { call(() => { flicker(); sfx.alarm(); document.body.classList.add('breach'); }); pause(900); }
  else call(() => sfx.granted());
  // строки концовки могут зависеть от прошлых выборов: { past: {1:'release'}, flag: 'x', html } — показываются при совпадении
  lines(e.lines.filter(l => typeof l === 'string' || pastOk(l)).map(l => fmt(typeof l === 'string' ? l : l.html)));
  if (fx.alarm) call(() => { sfx.stopAlarm(ALARM_MIN); document.body.classList.remove('breach'); });
  line(endedMsg());
}

// время вышло (ночь главы 6): решение принимается само — финал, заданный в D.ch[n].clock.forced
export function forceEnding() {
  const kind = DC().clock.forced; if (!kind || S.ending) return;
  if (S.dlg) return; // разговор доиграть нельзя — финал после него, на следующей команде
  line(''); lines((CH().clock.timeout || []).map(l => fmt(l)), 'al');
  setFlag('forced_end'); S.choice = true; S.endArmed = kind; decide(kind);
}

export function endedMsg() {
  const name = CH().endings[S.ending] ? CH().endings[S.ending].name : '';
  return S.ch < lastCh() ? fmt(M('endedNext', { ch: S.ch, ending: name, next: S.ch + 1 })) : fmt(M('ended', { ch: S.ch, ending: name }));
}

function openSeason(ch) {
  let state = 'net';
  bar(packBar(ch), 900);
  waitFor(loadSeason(ch).then(s => { state = s; }), 15000);
  call(() => {
    if (state !== 'ok') { sfx.denied(); return lockedLines(state, ch); }
    if (!rt.held) return nextChapter();
    // главы открылись: возвращается сохранение, которое ждало
    Object.assign(S, restore(rt.held.raw)); save(); clearScreen(); hud(); sfx.granted();
    lines([M('restored', { name: esc(S.name), level: esc(S.level), ch: S.ch }), '']); replayMissed();
  });
}

// переход к следующей главе: начало зависит от концовки предыдущей
export function nextChapter() {
  // глава платного сезона: сначала доступ и загрузка
  const to = rt.held ? rt.held.ch : S.ch + 1;
  if (S.ending && to <= lastCh() && !chReady(to)) return openSeason(to);
  if (!S.ending) { line(M('chNotYet', { ch: S.ch }), 'dim'); return; }
  if (S.ch >= lastCh()) { line(M('chLast'), 'dim'); return; }
  S.past[S.ch] = S.ending; S.ch++; rt.hintStep = { at: null, n: 0 };
  const dc = DC(); S.level = dc.start; S.seen = dc.start; S.choice = false; S.ending = null; S.chCmd0 = S.cmds || 0; S.clockWin = null; S.clockCmd0 = S.cmds || 0; save();
  clearScreen();
  call(() => { hud(); flicker(); });
  bar(M('chLoad', { ch: S.ch }), 1800);
  line('<span class="hd">' + CH().title + '</span>');
  line('');
  const intro = CH().intro, prev = S.past[S.ch - 1];
  lines((intro[prev] || intro.any || []).filter(l => typeof l === 'string' || pastOk(l)).map(l => fmt(typeof l === 'string' ? l : l.html)));
  if (avail(CH().mail).some(m => (m.min || 0) <= S.level)) line(M('newMail'), 'dim');
}

// подсказки: каждый повторный вызов на том же этапе — ступенью яснее
export function hint() {
  const H = CH().hints;
  const rep = !S.choice && H.report && dlgList('report').some(dlgOk);
  const at = S.ending ? (S.ch === 1 && !S.secret ? 'done' : null) : (S.choice && H.choice ? 'choice' : rep ? 'report' : S.level);
  if (!at || !H[at]) { line(S.ending ? endedMsg() : M('noHint'), 'dim'); return; }
  const hk = S.ch + ':' + at;
  if (rt.hintStep.at !== hk) rt.hintStep = { at: hk, n: 0 };
  const list = H[at], i = Math.min(rt.hintStep.n, list.length - 1); rt.hintStep.n++;
  line('<span class="dim">[' + (i + 1) + '/' + list.length + ']</span> ' + list[i]);
  // команда из подсказки («допуск 412», «задание 4») — сразу кнопкой
  rt.chips = [...String(list[i]).matchAll(/<span class="cmd">([^<]{1,40})<\/span>/g)].map(m => m[1]).filter(c => !/[<&]/.test(c)).slice(0, 3).map(c => [c, c]);
  hud();
}

// голос 079 отвечает по-разному в зависимости от того, как далеко зашёл игрок
export const tier = (arr, cuts) => arr[Math.min(arr.length - 1, cuts.filter(c => S.level >= c).length)];
const gone079 = () => S.ch === 1 ? S.ending : S.past[1] === 'isolate' ? 'isolate' : null;
export const voice = arr => lines((gone079() ? L().secret.gone[gone079()] : S.ch > 1 && arr !== L().secret.sudo ? L().secret.outside : arr).map(l => fmt(l)));
