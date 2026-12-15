// Механики сезонов 2–3: карта сети (команда «сеть»), память 079 на 35 команд,
// ночные часы главы 6 (отсчёт до 03:41) и сканы бумажного архива (команда «скан»).
// Структура — в story.js (D.net, D.mem079, D.ch[n].clock); тексты — в языковых файлах.
import { S, save, flag, setFlag } from '../core/state.js';
import { D, L, M, fmt } from '../core/i18n.js';
import { DC, CH, pastOk } from '../core/chapters.js';
import { esc } from '../core/util.js';
import { line, lines, bar, rule } from '../ui/output.js';

// ── карта сети ──
// узел виден, если игрок уже прошёл его главу, или он в этой главе и с нужным допуском, или стоит флаг узла
const nodeSeen = n => S.ch > n.ch || (S.ch === n.ch && S.level >= (n.min || 1)) || (n.flag && flag(n.flag));

export function network() {
  if (S.ch < D.net.from) { line(M('netNone'), 'dim'); return; }
  const T = L().net;
  bar(T.loading, 900);
  line('<span class="hd">' + T.head + '</span>');
  const seen = D.net.nodes.filter(nodeSeen);
  seen.forEach(n => line('  <span class="ok">●</span> ' + fmt(T.nodes[n.id])));
  const hidden = D.net.nodes.length - seen.length;
  if (hidden) line('  <span class="dim">○ ' + fmt(T.unknown, { n: hidden }) + '</span>');
  line(T.legend, 'dim');
}

// после каждой команды: узел, который только что стал виден, объявляется на экране (каждый один раз)
export function netTick() {
  if (!D.net || S.ch < D.net.from) return;
  D.net.nodes.filter(nodeSeen).forEach(n => {
    const f = 'net_' + n.id; if (flag(f)) return;
    setFlag(f);
    if (S.ch > n.ch && !n.flag) return; // узлы прошлых глав — без объявления
    line('<span class="al">' + M('netNew') + '</span> ' + fmt(L().net.nodes[n.id]) + ' <span class="dim">· ' + M('netHow') + '</span>');
  });
}

// ── память 079 ──
// 079 помнит игрока D.mem079.limit команд после последнего разговора; первый разговор в сезоне — всегда «КТО ТЫ?»
export const memLost = () => S.mem079 == null || S.cmds - S.mem079 > D.mem079.limit;
export function remember() { S.mem079 = S.cmds; save(); }

// ── ночные часы главы 6 ──
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
// Время идёт от команд, но держится в «окне» текущего этапа главы, чтобы совпадать с текстом сцен:
// окно задаётся допуском (levels), а после ключевых событий — флагом (flags, последний сработавший важнее)
// и выбором финала (choice). Внутри окна каждая команда двигает часы на step минут.
// текущий этап и время его начала (чтобы заметить смену этапа)
function clockWin(c) {
  let win = (c.levels && c.levels[S.level]) || [c.from], key = 'l' + S.level;
  Object.keys(c.flags || {}).forEach(f => { if (flag(f)) { win = c.flags[f]; key = f; } });
  if (S.choice && c.choice) { win = c.choice; key = 'choice'; }
  return { win, key };
}
// Время ночи идёт двумя путями, и часы показывают более позднее:
// · вся глава — step минут за каждую команду с её начала (кто тянет, тот опаздывает);
// · этап — с времени его начала (сюжет не отстаёт от сцен), своим шагом stageStep, если задан.
// В c.over (03:41) — вынужденный финал главы (commands.js).
export function clockMin() {
  const c = DC().clock; if (!c) return null;
  const { win, key } = clockWin(c);
  const since = S.clockWin === key ? Math.max(0, S.cmds - (S.clockCmd0 || 0)) : 0;
  const stage = win[0] + ((c.stageStep || {})[key] || c.step) * since;
  const whole = c.from + c.step * Math.max(0, S.cmds - (S.chCmd0 || 0));
  return Math.min(c.over, Math.max(stage, whole));
}
export const clockOver = () => { const c = DC().clock; return !!c && !S.ending && clockMin() >= c.over; };
export const clockText = () => { const m = clockMin(); return m == null ? '' : hhmm(m); };

// после каждой команды: если часы прошли отметку — событие (каждое один раз)
export function tickClock() {
  const c = DC().clock; if (!c || S.ending) return;
  const { key } = clockWin(c);
  if (S.clockWin !== key) { S.clockWin = key; S.clockCmd0 = S.cmds; save(); } // новый этап — часы с начала его окна
  const now = clockMin(), T = CH().clock;
  Object.keys(T.beats).map(Number).sort((a, b) => a - b).forEach(at => {
    const f = 'clock_' + S.ch + '_' + at;
    if (now >= at && !flag(f)) {
      setFlag(f);
      // отметка, которую время перескочило со сменой этапа (или после решения), проходит молча — без «прошлого» на экране
      if (S.choice || now - at > 20) return;
      line('');
      line('<span class="al">[' + hhmm(at) + ']</span> ' + fmt(T.beats[at][0]));
      lines(T.beats[at].slice(1).map(l => fmt(l)));
    }
  });
}

export function clock() {
  if (!DC().clock) { line(M('clockNone'), 'dim'); return; }
  line(fmt(CH().clock.now, { t: clockText() }));
}

// ── сканы бумажного архива ──
// в главе 9 журнал сектора Г лежит под клавиатурой, если в главе 8 его забрали: сканы главы 8 доступны целиком
const scanSrc = () => CH().scans || (S.ch === 9 && S.past[8] === 'takebook' ? L().ch[8].scans : null);
const scanList = () => { const a = scanSrc() || {}; const own = a === CH().scans; return Object.keys(a).filter(k => (!own || S.level >= (a[k].min || 1)) && pastOk(a[k])); };

export function scans(arg) {
  const all = scanSrc();
  if (!all) { line(M('scanNone'), 'dim'); return; }
  const ids = scanList();
  if (!arg) {
    line('<span class="hd">' + M('scanHead') + '</span>');
    ids.forEach((k, i) => line('  ' + (i + 1) + '. ' + fmt(all[k].title)));
    line(M('scanHow'), 'dim');
    return;
  }
  const k = ids[+arg - 1] || ids.find(x => x === arg);
  if (!k) { line(M('scanNo', { n: esc(arg) }), 'dim'); return; }
  bar(M('scanLoad'), 900);
  rule();
  line('<span class="hd">' + fmt(all[k].title) + '</span>');
  lines(all[k].body.map(l => fmt(l)));
  if (all[k].set) setFlag(all[k].set);
  rule();
}
export const scanTexts = () => scanList().map(k => ({ title: scanSrc()[k].title, body: scanSrc()[k].body }));
