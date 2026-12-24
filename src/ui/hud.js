// Всё вокруг экрана: шапка (имя, глава, допуск), строка приглашения, строка задачи,
// кнопки под экраном, надписи на текущем языке.
import { S, rt } from '../core/state.js';
import { D, LANGS, L, M, fmt, cmdName, switchLang } from '../core/i18n.js';
import { DC, CH, lastCh } from '../core/chapters.js';
import { chReady } from '../core/packs.js';
import { esc } from '../core/util.js';
import { $, out, inp, promptEl, screenEl, dynEl, goalEl, sndBtn, ambBtn, lngBtn } from '../dom.js';
import { cloudOn } from '../cloud/cloud.js';
import { isMuted } from '../audio/sound.js';
import { isAmbOn } from '../audio/ambient.js';
import { optsOf, dlgList, dlgOk, dnode, topt } from '../game/dialogs.js';
import { clockText } from '../game/season.js';

export function hud() {
  renderChips(); setGoal();
  $('who').textContent = S.name || '—';
  $('lvlnum').textContent = S.level;
  $('lvlbar').innerHTML = [1, 2, 3, 4, 5].map(i => '<i class="' + (i <= S.level ? 'on' : '') + '"></i>').join('');
  const short = (S.name || '').toLowerCase().replace(/\s+/g, '.').slice(0, 12);
  promptEl.textContent = rt.acct ? L().ui[rt.acct.step === 'code' ? 'prCode' : 'prEmail'] + ' >' : S.dlg ? (L().dialogs[S.dlg.id].prompt || '?') + ' >' : S.step === 'in' ? short + '@z' + (DC().site || '19') + ' >' : S.step === 'login' ? 'ID:' : '>';
  inp.setAttribute('aria-label', L().ui[S.step === 'login' ? 'ariaName' : 'ariaCmd']);
  inp.placeholder = L().ui[S.dlg ? 'phDialog' : S.step === 'standby' ? 'phStandby' : S.step === 'login' ? 'phLogin' : S.choice && !S.ending ? 'phChoice' : 'phIn'];
  if (S.choice && !S.ending && !S.dlg && S.step === 'in' && CH().phChoice) inp.placeholder = CH().phChoice;
  if (rt.acct) inp.placeholder = L().ui[rt.acct.step === 'code' ? 'phCode' : 'phEmail'];
  // почта длиннее имени: на время входа снимаем ограничение длины
  if (S.step === 'login') inp.setAttribute('maxlength', rt.acct ? '254' : '24');
  $('chnum').textContent = rt.held ? rt.held.ch : S.ch;
  // терминал зависит от Зоны: цвет экрана, табличка модели и записка на мониторе
  // до входа (заставка, загрузка) — по сохранённой главе, чтобы терминал сразу был «своим»
  const n = S.step === 'in' ? S.ch : (rt.peekCh || 1), ok = n > 1 && chReady(n), dc = ok ? D.ch[n] : D, ch = ok ? L().ch[n] : L();
  document.body.classList.toggle('site17', dc.site === '17');
  $('t-note').textContent = ch.note || L().ui.note; $('t-model').textContent = ch.model || L().ui.model;
}

// все надписи вокруг терминала — на текущем языке
export function applyUI() {
  const u = L().ui;
  document.documentElement.lang = rt.lang; document.title = u.docTitle;
  $('t-title').textContent = u.title; $('t-sub').textContent = u.sub;
  $('t-emp').textContent = u.employee; $('t-clr').textContent = u.clearance; $('t-chap').textContent = u.chapter;
  $('t-pwr').textContent = u.lampPower; $('t-proc').textContent = u.lampProc; 
  $('send').setAttribute('aria-label', u.send); $('send').title = u.send;
  screenEl.setAttribute('aria-label', u.screen); out.setAttribute('aria-label', u.out);
  $('chips').setAttribute('aria-label', u.quick);
  $('t-foot').innerHTML = u.footer; // полный список авторов — команда «лицензии»
  lngBtn.textContent = u.langOther; lngBtn.setAttribute('aria-label', u.langOtherLabel);
  lngBtn.lang = LANGS.find(c => c !== rt.lang) || rt.lang;
  sndLabel(); ambLabel();
  hud();
}

export function setLang(c) {
  if (!switchLang(c)) return false;
  applyUI(); return true;
}

export function sndLabel() { const m = isMuted(); sndBtn.textContent = L().ui[m ? 'sndOff' : 'sndOn']; sndBtn.setAttribute('aria-pressed', String(!m)); }
export function ambLabel() { const a = isAmbOn(); ambBtn.textContent = L().ui[a ? 'ambOn' : 'ambOff']; ambBtn.setAttribute('aria-pressed', String(a)); }

// что сейчас нужно сделать — одной строкой над экраном
export function goalText() {
  const G = L().goals, C = CH().goals || {};
  if (S.step === 'standby') return G.standby;
  if (S.step === 'login' || S.step === 'boot' && !S.name) return G.login;
  if (S.dlg) return D.dialogs[S.dlg.id].kind === 'task' ? G.task : G.dialog;
  if (S.ending) return S.ch < lastCh() ? fmt(G.next, { next: rt.held ? rt.held.ch : S.ch + 1 }) : G.end;
  if (S.choice) return C.choice || G.choice;
  if (dlgList('report').some(dlgOk)) return C.report || G.report;
  return C[S.level] || G.any;
}
// в главе с ночными часами цель показывает время
const withClock = t => (S.step === 'in' && !S.ending && clockText() ? '[' + clockText() + '] ' : '') + t;
export function setGoal() { const t = goalText() && withClock(goalText()); goalEl.innerHTML = t ? '<b>' + L().ui.goal + '</b>' + t : ''; }

// кнопки под экраном меняются по ситуации
export function renderChips() {
  const b = []; // [подпись, команда, класс]
  if (rt.acct) {
    if (rt.acct.step === 'code') b.push([L().ui.again[0], L().ui.again[0], '']);
    if (rt.acct.step !== 'wait') b.push(['0. ' + L().ui.cancelEnd, '0', '']);
  } else if (S.step === 'standby') b.push([L().ui.connect, '', 'main']);
  else if (S.step === 'login' && cloudOn()) b.push([cmdName('login'), cmdName('login'), '']);
  else if (S.step === 'in' && S.dlg && S.dlg.node && !dnode(S.dlg.id, S.dlg.node).end) {
    // на кнопке — номер и начало ответа, как на экране: не нужно сверять цифры глазами
    const short = t => { const p = String(t).replace(/<[^>]+>/g, '').trim().replace(/^\d+[.)]\s*/, ''); return p.length > 34 ? p.slice(0, 33).trimEnd() + '…' : p; };
    optsOf().forEach((o, i) => b.push([(i + 1) + '. ' + short(topt(S.dlg.id, o)), String(i + 1), 'opt']));
    b.push(['0. ' + M('dlgLeave'), '0', '']);
  } else if (S.step === 'in') {
    rt.chips.forEach(([t, c]) => b.push([t, c, 'main']));
    if (S.ending && S.ch < lastCh()) { const n = cmdName('next') + ' ' + (rt.held ? rt.held.ch : S.ch + 1); b.push([n, n, 'main']); }
    else if (S.choice && !S.ending && S.endArmed) b.push([fmt(L().ui.confirmEnd, { cmd: cmdName(S.endArmed) }), cmdName(S.endArmed), 'main alert'], [L().ui.cancelEnd, cmdName('hint'), '']);
    else if (S.choice && !S.ending) DC().choices.forEach(c => b.push([cmdName(c), cmdName(c), 'main']));
    const rep = !S.choice && !S.ending && dlgList('report').some(dlgOk);
    if (rep) b.push([cmdName('report'), cmdName('report'), 'main']);
    if (!S.endArmed || S.ending) b.push([cmdName('hint'), cmdName('hint'), S.ending || S.choice || rep ? '' : 'main']);
    ['list', 'log'].forEach(k => b.push([cmdName(k), cmdName(k), '']));
    if (S.level >= 2 || S.ch > 1) b.push([cmdName('mail'), cmdName('mail'), '']);
    if (dlgList('task').some(dlgOk)) b.push([cmdName('task'), cmdName('task'), '']);
    if (dlgList('interview').some(dlgOk)) b.push([cmdName('interview'), cmdName('interview'), '']);
    b.push([cmdName('help'), cmdName('help'), '']);
  }
  // одна и та же команда — одна кнопка (подсказка «журнал» и постоянная кнопка «журнал»)
  const seen = new Set(); const u = b.filter(([, c]) => !c || c === '0' || !seen.has(c) && seen.add(c));
  dynEl.innerHTML = u.map(([t, c, k]) => '<button type="button" class="' + k + '" data-run="' + esc(c) + '">' + esc(t) + '</button>').join('');
}
