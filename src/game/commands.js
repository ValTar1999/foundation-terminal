// Разбор введённой строки и выполнение команд.
import { S, rt, fresh, save, SAVE_KEY, hooks } from '../core/state.js';
import { D, L, M, fmt, ALIAS, SECRET_WORDS } from '../core/i18n.js';
import { DC, CH, fileId, avail } from '../core/chapters.js';
import { esc, has, lev, normCode, store } from '../core/util.js';
import { inp, promptEl } from '../dom.js';
import { sfx } from '../audio/sound.js';
import { line, lines, pause, call, bar, clearScreen } from '../ui/output.js';
import { hud, setLang } from '../ui/hud.js';
import { help, list, openFile, decrypt, credits } from './files.js';
import { raise, decide, nextChapter, hint, tier, voice } from './story.js';
import { startDialog, answer, endDialog, dlgList } from './dialogs.js';
import { experiment, kit } from './scp914.js';
import { bootSequence } from './boot.js';
import { search } from './search.js';
import { compare } from './compare.js';
import { network, clock, scans, tickClock } from './season.js';

const who = () => line(M('who', { name: esc(S.name), level: esc(S.level) }));

// опечатка → ближайшая известная команда (расстояние Левенштейна ≤ 2)
export function suggest(w) {
  if (!w || w.length < 3) return null;
  let best = null, bd = 3;
  Object.keys(L().cmd).forEach(k => L().cmd[k].forEach(a => { if (a.length < 3) return; const x = lev(w, a); if (x < bd) { bd = x; best = a; } }));
  return best;
}

// сброс: прогресс стирается, терминал загружается заново
function reset() {
  store.remove(SAVE_KEY);
  hooks.reset.forEach(f => { try { f(); } catch (e) {} });
  rt.cloudSave = null; rt.cloudRaw = null; // облачная копия стёрта — ждать её при загрузке не нужно
  sfx.stopAlarm();
  endDialog(null);
  Object.assign(S, fresh(), { step: 'boot' }); rt.peekCh = null;
  document.body.classList.remove('breach'); clearScreen(); hud(); bootSequence();
  return 'drop'; // всё, что было набрано до выхода, отбрасывается
}

// команда выполняется в свою очередь — после того, как допечатано всё, что было до неё.
// Каждая команда — «час» для памяти 079 и шаг ночных часов главы 6.
export function exec(c) {
  if (S.step !== 'in' || !S.name) return exec0(c);
  S.cmds = (S.cmds || 0) + 1;
  const r = exec0(c);
  if (r !== 'drop') { save(); if (!S.dlg) tickClock(); }
  return r;
}

function exec0(c) {
  // «кто ты?», «привет!» — знаки препинания по краям слов не мешают (код допуска «1:1» не трогаем)
  const parts = c.trim().toLowerCase().split(/\s+/).map(w => w.replace(/^[?!.,;«»"]+|[?!.,;«»"]+$/g, '')).filter(Boolean);
  let [word = '', ...rest] = parts;
  if (word === 'scp' && /^\d/.test(rest[0] || '')) { word = rest.shift(); } // «scp 173» = «173»
  const pad = n => /^\d{1,2}$/.test(n) ? n.padStart(3, '0') : n;         // «79» = «079»
  const num = pad(word.replace(/^scp-?/, ''));
  const arg = pad(rest.join('').replace(/^scp-?/, ''));
  const key = /^\d{1,4}$/.test(num) ? 'number' : has(SECRET_WORDS, word) ? 'secret' : ALIAS[word];
  if (key !== 'exit') S.exitArmed = false; // подтверждение выхода действует только на следующую команду
  if (S.endArmed && key !== S.endArmed) { S.endArmed = null; hud(); } // подтверждение финала — тоже

  if (key === 'number') return num === '914' && rest.length ? experiment(rest) : openFile(fileId(word) !== word ? fileId(word) : num);
  const sec = L().secret;
  if (key === 'secret') { const k = SECRET_WORDS[word]; return lines(sec[k === 'ls' && S.level < 4 ? 'lsLow' : k].map(l => fmt(l))); }
  const choices = DC().choices || [];
  if (key && choices.includes(key)) return decide(key); // выбор финала текущей главы
  // слово финала другой главы
  if (key && Object.values(D.ch || {}).concat([D]).some(c => (c.choices || []).includes(key))) return line(CH().noChoice || M('noChoice'), 'dim');

  switch (key) {
    case 'help': return help();
    case 'list': return list();
    case 'open': { const raw = rest.join('').replace(/^scp-?/, ''); return !raw ? line(M('openNoArg'), 'dim') : openFile(fileId(raw) !== raw ? fileId(raw) : arg); }
    case 'log': return lines(avail(CH().log).map(x => fmt(typeof x === 'string' ? x : x.html)));
    case 'search': return search(rest.join(' '));
    case 'compare': return compare(rest);
    case 'net': return network();
    case 'clock': return clock();
    case 'scan': return scans(rest.join(''));
    case 'mail':
      if (S.level < 2) { sfx.denied(); return line(M('mailDenied'), 'al'); }
      bar(M('mailFetch'), 1200);
      avail(CH().mail).forEach((m, i) => { if (i) line(''); lines(m.lines.map(l => fmt(l))); });
      return;
    case 'clearance': return raise(normCode(rest.join('')));
    case 'whoami':
      if (/^(ты|you|areyou|аты)$/.test(arg)) return voice(tier(sec.whoYou, [3, 4, 5]));
      return who();
    case 'hint': return hint();
    case 'about': return lines(L().about);
    case 'credits': return credits();
    case 'next': return nextChapter();
    case 'decrypt': return decrypt(rest.join(''));
    case 'interview': return startDialog('interview', rest.join('').replace(/^scp-?/, ''));
    case 'task': return startDialog('task', rest.join('').replace(/^scp-?/, ''));
    case 'report': {
      const id = dlgList('report')[0];
      if (!id || S.ending || S.choice) return line(id ? M('reportDone') : M('reportNone'), 'dim');
      return startDialog('report', id);
    }
    case 'kit': return kit();
    case 'hello': return voice(tier(sec.hello, [2, 4]));
    case 'sudo': return voice(sec.sudo);
    case 'insult': return S.level >= 2 ? voice(sec.insult) : line(M('unknown', { cmd: esc(word) }), 'dim');
    case 'lang':
      if (!arg || !setLang(arg.slice(0, 2))) return line(M('langUnknown'), 'dim');
      return line(M('langSet'), 'ok');
    case 'clear': clearScreen(); return;
    case 'exit':
      if (!S.exitArmed) { S.exitArmed = true; return line(M('exitWarn')); } // прогресс стирается только после подтверждения
      return reset();
    default: {
      const sug = suggest(word);
      line(M('unknown', { cmd: esc(word) }) + (sug ? ' ' + M('didYouMean', { cmd: '<span class="cmd">' + sug + '</span>' }) : ''), 'dim');
    }
  }
}

// введённая строка: вход по имени, ответ в диалоге или команда
export function run(raw) {
  const c = raw.trim(); if (!c || S.step === 'standby') return;
  if (S.step === 'boot') { inp.value = c; return; } // терминал ещё занят — команда остаётся в строке ввода
  line('<span class="dim">' + esc(promptEl.textContent) + '</span> <span class="typed">' + esc(c) + '</span>', '', true);
  if (S.step === 'login') {
    const w = c.toLowerCase().split(/\s+/)[0];
    if (ALIAS[w] === 'lang') { call(() => exec(c)); return; } // язык можно сменить и до входа
    if (has(ALIAS, w) && ALIAS[w] !== 'whoami') { line(M('loginFirst'), 'dim'); return; }
    S.name = c.slice(0, 24); S.step = 'boot'; hud(); inp.removeAttribute('maxlength');
    line(M('ident'), 'dim'); pause(1100);
    call(() => { S.level = 1; S.seen = 1; S.step = 'in'; save(); hud(); sfx.granted(); });
    lines([M('identOk'), M('welcome', { name: esc(S.name) }), '']);
    lines(L().brief.map(l => fmt(l)));
    return;
  }
  S.hist.push(c); S.hi = S.hist.length;
  if (S.dlg) { call(() => answer(c)); return; } // идёт допрос или задание: ввод — номер варианта
  call(() => exec(c));
}
