// Разбор введённой строки и выполнение команд.
import { S, rt, fresh, save, SAVE_KEY, hooks, flag, setFlag } from '../core/state.js';
import { D, L, M, fmt, ALIAS, SECRET_WORDS } from '../core/i18n.js';
import { DC, CH, fileId, avail, FILES } from '../core/chapters.js';
import { esc, has, lev, normCode, store } from '../core/util.js';
import { inp, promptEl } from '../dom.js';
import { sfx } from '../audio/sound.js';
import { line, lines, pause, call, bar, clearScreen } from '../ui/output.js';
import { hud, setLang, setGoal } from '../ui/hud.js';
import { help, list, openFile, decrypt, credits } from './files.js';
import { raise, decide, nextChapter, hint, tier, voice, forceEnding } from './story.js';
import { startDialog, answer, endDialog, dlgList } from './dialogs.js';
import { experiment, kit } from './scp914.js';
import { bootSequence } from './boot.js';
import { account, login, logout, erase, acctInput } from './account.js';
import { cloudOn } from '../cloud/cloud.js';
import { newSeed } from '../core/personal.js';
import { personalize } from '../core/packs.js';
import { search } from './search.js';
import { compare } from './compare.js';
import { network, clock, scans, tickClock, clockMin, netTick, clockOver } from './season.js';

const who = () => line(M(S.ending === 'stay' ? 'whoCurator' : 'who', { name: esc(S.name), level: esc(S.level) })); // после «Остаться» герой ведёт «Лету»

// журнал — по времени ночи: записи с 18:00 до полуночи идут раньше утренних; без отметки — на своём месте
const stamp = h => { const m = /\[(\d\d):(\d\d)\]/.exec(h); if (!m) return null; const t = +m[1] * 60 + +m[2]; return t < 720 ? t + 1440 : t; };
function byTime(list) { let prev = -1; return list.map((h, i) => { const t = stamp(h); prev = t == null ? prev : t; return { h, i, t: prev }; }).sort((a, b) => a.t - b.t || a.i - b.i).map(x => x.h); }

// почта: с главы 2 открыта сразу (герой уже сотрудник), в главе 1 — с допуска 2.
// Письма — по порядку допуска; прочитанные сворачиваются в одну строку-заголовок («почта все» — целиком).
export const mailOk = () => S.level >= 2 || S.ch > 1;
function showMail(all) {
  const list = avail(CH().mail).map((m, i) => ({ m, i })).sort((a, b) => (a.m.min || 0) - (b.m.min || 0) || a.i - b.i);
  if (!list.length) { line(M('mailEmpty'), 'dim'); return; }
  let folded = 0;
  list.forEach(({ m }, k) => {
    const f = 'mail_' + S.ch + '_' + CH().mail.indexOf(m), read = flag(f);
    if (read && !all) { folded++; line(fmt(m.lines[0]), 'dim'); return; }
    if (k) line('');
    if (!read) line(M('mailNewMark'), 'ok');
    lines(m.lines.map(l => fmt(l))); setFlag(f);
  });
  if (folded) { line(''); line(M('mailFolded', { n: folded }), 'dim'); }
}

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
  rt.held = null; rt.cloudSave = null; rt.cloudRaw = null; // облачная копия стёрта — ждать её при загрузке не нужно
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
  if (r !== 'drop') { save(); if (!S.dlg) { tickClock(); netTick(); if (clockOver()) forceEnding(); setGoal(); } }
  return r;
}

// клавиши английской раскладки → русские буквы на тех же местах
const QW = '`qwertyuiop[]asdfghjkl;\'zxcvbnm,.', RU = 'ёйцукенгшщзхъфывапролджэячсмитьбю';
const toRu = s => s.replace(/./g, ch => { const i = QW.indexOf(ch); return i < 0 ? ch : RU[i]; });

function exec0(c) {
  // «что делать?», «что дальше» — это просьба о подсказке
  if (/^(что|чё|че|what)\s+(мне\s+)?(делать|дальше|now|next)(?![a-zа-яё])/i.test(c.trim())) return hint();
  // «кто ты?», «привет!» — знаки препинания по краям слов не мешают (код допуска «1:1» не трогаем)
  const parts = c.trim().toLowerCase().split(/\s+/).map(w => w.replace(/^[?!.,;«»"]+|[?!.,;«»"]+$/g, '')).filter(Boolean);
  let [word = '', ...rest] = parts;
  // «допуск412», «clearance412» — код слитно с командой
  { const m = /^(допуск|доступ|dopusk|clearance)(\S+)$/.exec(word); if (m) { word = m[1]; rest = [m[2], ...rest]; } }
  if (word === 'scp' && /^\d/.test(rest[0] || '')) { word = rest.shift(); } // «scp 173» = «173»
  const pad = n => /^\d{1,2}$/.test(n) ? n.padStart(3, '0') : n;         // «79» = «079»
  const num = pad(word.replace(/^scp-?/, ''));
  const arg = pad(rest.join('').replace(/^scp-?/, ''));
  const key = /^\d{1,4}$/.test(num) ? 'number' : has(SECRET_WORDS, word) ? 'secret' : ALIAS[word];
  if (key !== 'reset') S.exitArmed = false; // подтверждение сброса действует только на следующую команду
  if (key !== 'erase') S.eraseArmed = false;
  if (S.endArmed && key !== S.endArmed) { S.endArmed = null; hud(); } // подтверждение финала — тоже

  if (key === 'number') {
    if (num === '914' && /[a-zа-яё]/i.test(rest.join(''))) return experiment(rest);
    // одна цифра вне разговора — скорее всего, номер ответа после конца диалога, а не объект SCP-00N
    // «1» сразу после списка заданий или допросов — начать этот пункт
    if (/^\d$/.test(word) && rt.prevList && !S.dlg) return startDialog(rt.prevList, word);
    if (/^\d$/.test(word) && !FILES(false).has(num)) return line(M('noDialogNum'), 'dim');
    return openFile(fileId(word) !== word ? fileId(word) : num);
  }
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
    case 'log': {
      // в главе с ночными часами журнал не показывает записей позже текущего времени
      const now = clockMin(), all = byTime(avail(CH().log).map(x => typeof x === 'string' ? x : x.html));
      return lines((now == null ? all : all.filter(h => { const t = stamp(h); return t == null || t <= now; })).map(x => fmt(x)));
    }
    case 'search': return search(rest.join(' '));
    case 'compare': return compare(rest);
    case 'net': return network();
    case 'clock': return clock();
    case 'scan': return scans(rest.join(''));
    case 'mail':
      if (!mailOk()) { sfx.denied(); return line(M('mailDenied'), 'al'); }
      bar(M('mailFetch'), 1200);
      return showMail(/^(все|всё|all)$/i.test(rest.join('')));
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
    case 'insult': return S.level >= 2 ? voice(sec.insult) : line(M('unknown', { cmd: esc(word.length > 30 ? word.slice(0, 29) + '…' : word) }), 'dim');
    case 'lang':
      if (!arg || !setLang(arg.slice(0, 2))) return line(M('langUnknown'), 'dim');
      return line(M('langSet'), 'ok');
    case 'clear': clearScreen(); return;
    // «выход» вне разговора ничего не стирает: прогресс и так сохраняется сам. Стирание — отдельная команда «сброс».
    case 'account': return account();
    case 'login': return login();
    case 'logout': return cloudOn() ? logout() : line(M('exitInfo'), 'dim');
    case 'erase': return erase();
    case 'exit': return line(M('exitInfo'), 'dim');
    case 'reset':
      if (!S.exitArmed) { S.exitArmed = true; return line(M('exitWarn')); } // прогресс стирается только после подтверждения
      return reset();
    default: {
      // «лета17», «персонал», «карты» — имя документа без «открыть»
      if (fileId(word) !== word) return openFile(fileId(word));
      // набрано в английской раскладке: «;ehyfk» → «журнал»
      const ru = toRu(c.trim().toLowerCase());
      if (ru !== c.trim().toLowerCase() && ALIAS[ru.split(/\s+/)[0]]) return exec0(ru);
      const sug = suggest(word);
      line(M('unknown', { cmd: esc(word.length > 30 ? word.slice(0, 29) + '…' : word) }) + (sug ? ' ' + M('didYouMean', { cmd: '<span class="cmd">' + sug + '</span>' }) : ''), 'dim');
    }
  }
}

// введённая строка: вход по имени, ответ в диалоге или команда
export function run(raw) {
  const c = raw.trim(); if (!c || S.step === 'standby') return;
  rt.prevList = rt.lastList; rt.lastList = null; rt.chips = []; // кнопки «по ситуации» живут до следующего ввода
  if (S.step === 'boot') { inp.value = c; return; } // терминал ещё занят — команда остаётся в строке ввода
  line('<span class="dim">' + esc(promptEl.textContent) + '</span> <span class="typed">' + esc(c.length > 160 ? c.slice(0, 159) + '…' : c) + '</span>', '', true);
  if (rt.acct) { call(() => rt.acct ? acctInput(c) : exec(c)); return; } // вход по почте: ввод — адрес или код
  if (S.step === 'login') {
    const w = c.toLowerCase().split(/\s+/)[0];
    if (ALIAS[w] === 'lang') { call(() => exec(c)); return; } // язык можно сменить и до входа
    if (cloudOn() && ALIAS[w] === 'login') { call(login); return; } // новое устройство: войти в свой аккаунт до ввода имени
    if (has(ALIAS, w) && ALIAS[w] !== 'whoami') { line(M('loginFirst'), 'dim'); return; }
    S.seed = cloudOn() ? newSeed() : 0; personalize(S.seed); // свои номера в кодах — только когда подключено облако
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
