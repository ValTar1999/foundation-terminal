// Диалоги: допросы объектов и задания смены.
// Структура (узлы, переходы, условия, таймеры) — в story.js (D.dialogs); тексты — в языковых файлах (L().dialogs).
// Узел: { opts: [ид вариантов], timer: секунд, timeout: узел, end: 'ok'|'fail', set: флаг }
// Вариант: { go: узел, need: флаг, not: флаг, min: уровень, set: флаг, remember: 079 снова помнит игрока }
// Диалог: memory — с 079, начинается с узла forgot, если 079 забыл игрока (season.js)
import { S, rt, save, flag, setFlag } from '../core/state.js';
import { D, L, M, fmt, ALIAS, cmdName } from '../core/i18n.js';
import { CH, pastOk } from '../core/chapters.js';
import { has, toCyr } from '../core/util.js';
import { sfx } from '../audio/sound.js';
import { memLost, remember } from './season.js';
import { line, lines, call, bar, push, rule } from '../ui/output.js';
import { hud, renderChips, setGoal } from '../ui/hud.js';

// узлы и варианты диалога; у разговоров с 079 (memory) общие узлы «КТО ТЫ?» берутся из D.mem079 и L().mem079
export const dnode = (id, name) => D.dialogs[id].nodes[name] || (D.dialogs[id].memory && D.mem079.nodes[name]);
const dopt = (id, o) => D.dialogs[id].opts[o] || (D.dialogs[id].memory && D.mem079.opts[o]);
const tnode = (id, name) => L().dialogs[id].nodes[name] || (D.dialogs[id].memory && L().mem079.nodes[name]) || [];
export const topt = (id, o) => L().dialogs[id].opts[o] || (D.dialogs[id].memory && L().mem079.opts[o]);

// разговоры и задания сезона 1 (главы 1–3) в сезонах 2–3 не показываются: в списке главы — только её материалы
const dlgVisible = id => { const d = D.dialogs[id], c = d.ch || 1; return (d.only ? S.ch === c : S.ch >= c && !(c <= 3 && S.ch >= 4)) && pastOk(d); };
export const dlgOk = id => S.level >= (D.dialogs[id].min || 1) && (!D.dialogs[id].need || flag(D.dialogs[id].need)) && !(D.dialogs[id].noAfterEnd && S.ending) && !(S.ending && flag('forced_end') && D.dialogs[id].ch === S.ch && D.dialogs[id].kind !== 'interview');
export const dlgList = kind => Object.keys(D.dialogs).filter(id => D.dialogs[id].kind === kind && L().dialogs[id] && dlgVisible(id));

function listDialogs(kind) {
  const ids = dlgList(kind);
  line(M(kind === 'task' ? 'tasksHead' : 'intHead'));
  ids.forEach((id, i) => {
    const d = D.dialogs[id], t = L().dialogs[id];
    const st = d.noAfterEnd && S.ending ? '<span class="dim">' + M('dlgGone') + '</span>'
      : !dlgOk(id) ? '<span class="al">' + M('needShort', { n: d.min || 1 }) + '</span>'
      : flag('done_' + id) ? '<span class="ok">' + M('done') + '</span>'
      : '<span class="dim">' + M('notDone') + '</span>';
    const title = (i + 1) + '. ' + t.title;
    line('  ' + (dlgOk(id) ? '<span class="cmd" data-c="' + cmdName(kind === 'task' ? 'task' : 'interview') + ' ' + (i + 1) + '">' + title + '</span>' : title) + ' · ' + st);
  });
  // пример и кнопки — для пунктов, которые можно начать сейчас и которые ещё не сделаны
  const cmd = cmdName(kind === 'task' ? 'task' : 'interview');
  const open = ids.map((id, i) => ({ id, n: i + 1 })).filter(x => dlgOk(x.id) && !(D.dialogs[x.id].noAfterEnd && S.ending));
  const todo = open.filter(x => !flag('done_' + x.id)), first = (todo[0] || open[0] || { n: 1 }).n;
  line(M(kind === 'task' ? 'tasksHow' : 'intHow', { n: first }), 'dim');
  rt.lastList = kind;
  rt.chips = (todo.length ? todo : open).slice(0, 4).map(x => [x.n + '. ' + L().dialogs[x.id].title.replace(/^[^:]*:\s*/, ''), cmd + ' ' + x.n]);
  renderChips();
}

export function startDialog(kind, arg) {
  const ids = dlgList(kind);
  if (!arg) return listDialogs(kind);
  // «допрос 2» — по номеру в списке; «допрос 49» / «допрос 049» — по номеру объекта
  const obj = /^\d{1,3}$/.test(arg) ? arg.padStart(3, '0') : arg;
  const id = ids.find(x => D.dialogs[x].obj === obj || (D.dialogs[x].alias || []).includes(arg))
    || (/^\d{1,2}$/.test(arg) && +arg >= 1 && +arg <= ids.length ? ids[+arg - 1] : ids.find(x => x === arg));
  if (!id) { line(M('dlgNone'), 'dim'); return; }
  if (D.dialogs[id].noAfterEnd && S.ending) { line(M('dlgGone'), 'dim'); return; }
  if (!dlgOk(id)) { sfx.denied(); line(M('dlgLocked', { n: D.dialogs[id].min || 1 }), 'al'); return; }
  if ((S.retry || {})[id] > S.cmds) { sfx.denied(); line(M('taskWait', { n: S.retry[id] - S.cmds }), 'al'); return; }
  S.dlg = { id, node: null, seq: 0, timer: null }; hud();
  if (D.dialogs[id].kind === 'interview') bar(L().dialogs[id].connect || M('intConnect'), 1100);
  rule();
  line('<span class="hd">' + L().dialogs[id].title + '</span>');
  // 079 помнит игрока ограниченное время: забыл — разговор начинается с «КТО ТЫ?»
  if (D.dialogs[id].memory && memLost()) return goNode('forgot');
  if (D.dialogs[id].memory) remember();
  goNode('start');
}

function goNode(name) {
  const g = S.dlg; if (!g) return;
  const n = dnode(g.id, name);
  g.node = name; g.seq++; clearTimeout(g.timer);
  lines(tnode(g.id, name).map(l => fmt(l)));
  if (n.set) call(() => setFlag(n.set));
  if (n.end) { call(() => endDialog(n.end)); return; }
  call(showOpts);
}

// варианты ответа, доступные сейчас (с учётом флагов и допуска)
export const optsOf = () => {
  const g = S.dlg;
  return (dnode(g.id, g.node).opts || []).filter(o => { const x = dopt(g.id, o); return (!x.need || flag(x.need)) && (!x.not || !flag(x.not)) && S.level >= (x.min || 0); });
};

function showOpts() {
  const g = S.dlg; if (!g) return;
  const n = dnode(g.id, g.node);
  // в допросе уже заданный вопрос помечен — видно, что осталось спросить
  const asked = o => D.dialogs[g.id].kind === 'interview' && flag('q_' + g.id + '_' + o);
  if (n.input) line(M('dlgType'), 'dim');
  optsOf().forEach((o, i) => line('  <span class="cmd opt" data-c="' + (i + 1) + '">' + (i + 1) + '. ' + topt(g.id, o) + '</span>' + (asked(o) ? ' <span class="dim">' + M('asked') + '</span>' : '')));
  line('  <span class="cmd opt" data-c="0">0. ' + M('dlgLeave') + '</span>', 'dim');
  renderChips(); setGoal();
  if (n.timer) {
    line(M('dlgTimer', { s: n.timer }), 'al');
    const seq = g.seq;
    call(() => {
      g.timer = setTimeout(() => {
        if (S.dlg === g && g.seq === seq) {
          g.seq++; g.lockUntil = performance.now() + 1200;
          push({ t: 'c', fn: () => { line(M('dlgTimeout'), 'al'); goNode(n.timeout); } });
        }
      }, n.timer * 1000);
    });
  }
}

export function answer(c) {
  const g = S.dlg; if (!g || g.node === null) return;
  // ответ, набранный в момент истечения таймера, не должен попасть в следующий узел
  if (g.lockUntil && performance.now() < g.lockUntil) { line(M('dlgLate'), 'dim'); return; }
  const w = c.trim().toLowerCase();
  if (w === '0' || has(ALIAS, w) && (ALIAS[w] === 'exit' || ALIAS[w] === 'end')) return endDialog('quit');
  const inp = dnode(g.id, g.node).input; // узел, где ответ набирают, а не выбирают
  if (inp) {
    if (!w) { line(M('dlgType'), 'dim'); return; }
    if (has(ALIAS, w.split(/\s+/)[0])) { line(M('taskBusy'), 'dim'); return; }
    const v = w.replace(/\s+/g, '');
    if (new RegExp(inp.re, 'i').test(v) || new RegExp(inp.re, 'i').test(toCyr(v))) { clearTimeout(g.timer); g.inTries = 0; return goNode(inp.ok); }
    g.inTries = (g.inTries || 0) + 1;
    if (g.inTries < (inp.tries || 1)) { sfx.denied(); line(M('dlgTypeBad', { n: (inp.tries || 1) - g.inTries }), 'al'); return; }
    clearTimeout(g.timer); return goNode(inp.bad);
  }
  const list = optsOf(), k = /^\d+[.)]?$/.test(w) ? parseInt(w, 10) : NaN;
  if (!(k >= 1 && k <= list.length)) {
    // команда посреди разговора — объяснить, почему она не сработала
    if (isNaN(k) && has(ALIAS, w.split(/\s+/)[0])) { line(M(D.dialogs[g.id].kind === 'task' ? 'taskBusy' : 'dlgBusy'), 'dim'); return; }
    line(list.length === 1 ? M('dlgPick1') : M('dlgPick', { n: list.length }), 'dim'); return;
  }
  const o = dopt(g.id, list[k - 1]);
  clearTimeout(g.timer); g.seq++;
  (g.picked = g.picked || {})[g.node] = list[k - 1]; // для доклада: выбранный вариант на каждый вопрос
  if (D.dialogs[g.id].kind === 'interview' && !/^(back|bye)$/.test(list[k - 1])) setFlag('q_' + g.id + '_' + list[k - 1]);
  if (o.set) setFlag(o.set);
  if (o.remember) remember();
  goNode(o.go);
}

// kind: 'ok' | 'fail' | 'quit' | 'report' | null (тихий выход при сбросе терминала)
export function endDialog(kind) {
  const g = S.dlg; if (!g) return;
  clearTimeout(g.timer); S.dlg = null; hud();
  if (kind === null) return;
  const d = D.dialogs[g.id];
  // доклад принимается, только если верны все ответы; какой именно неверен — не сообщается
  let noted = false;
  if (kind === 'report') {
    const right = Object.keys(d.key).every(q => (g.picked || {})[q] === d.key[q]);
    if (d.lenient) { if (right) setFlag(d.okFlag); else noted = true; kind = 'ok'; } // ошибка не называется, но меняет финал
    else kind = right ? 'ok' : 'rejected';
  }
  if (kind === 'rejected') { sfx.denied(); line(M('reportBad'), 'al'); rule(); return; }
  if (kind === 'ok') {
    setFlag('done_' + g.id); sfx.granted(); hud(); // флаг «выполнено» открывает доклад и меняет цель — обновить сразу
    // сцена после доклада сама начинается со строки «Доклад записан» — не повторять её
    const scene = d.onOk === 'final' ? CH().events.final : d.onOk === 'choice' && !S.choice ? (CH().events.choice || CH().events.final) : null;
    // у доклада последний узел уже сказал «Доклад записан» — второй раз не нужно
    const said = d.kind === 'report' && tnode(g.id, g.node).length;
    if (!said && !(scene && scene.some(l => String(l).includes('class="ok"')))) line(L().dialogs[g.id].okMsg || M(d.kind === 'task' ? 'taskOk' : 'intOk'), 'ok');
    if (noted) line(M('reportNoted'), 'dim');
    // задание, которое открывает финальный выбор главы
    // задание, после которого показывается сцена главы (final), и доклад, который открывает выбор (choice)
    if (d.onOk === 'final') { rule(); lines((CH().events.final || []).map(l => fmt(l))); return; }
    if (d.onOk === 'choice' && !S.choice) { S.choice = true; save(); hud(); rule(); lines((CH().events.choice || CH().events.final || []).map(l => fmt(l))); return; }
  } else if (kind === 'fail') {
    // узел провала уже сказал «Задание провалено» — осталось подсказать, как повторить
    const failWord = M('taskFail').replace(/<[^>]+>/g, '').split('.')[0]; // «Задание провалено»
    const said = d.kind === 'task' && tnode(g.id, g.node).some(l => String(l).includes(failWord));
    const n = dlgList(d.kind).indexOf(g.id) + 1;
    if (d.retryLock) { // повторить можно не сразу: перебор ответа не бесплатен
      S.retry = Object.assign({}, S.retry, { [g.id]: S.cmds + d.retryLock }); save();
      sfx.denied(); line(M('taskCooldown', { n: d.retryLock }), 'al');
    } else {
      sfx.denied(); line(M(d.kind === 'task' ? (said ? 'taskRetry' : 'taskFail') : 'intFail', { n }), said ? 'dim' : 'al');
      rt.chips = [[M('retry'), cmdName(d.kind === 'task' ? 'task' : 'interview') + ' ' + n]]; // кнопка «повторить»
    }
  } else line(M('dlgQuit'), 'dim');
  hud(); rule();
}
