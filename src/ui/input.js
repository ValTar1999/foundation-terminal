// Ввод: клавиатура, строка ввода, кнопки под экраном, звук/фон/язык.
// Текст внутри экрана не нажимается — управляют только строка ввода и кнопки.
import { S, rt } from '../core/state.js';
import { LANGS, M } from '../core/i18n.js';
import { inp, form, screenEl, dynEl, sndBtn, ambBtn, lngBtn } from '../dom.js';
import { ctx, sfx, toggleMute } from '../audio/sound.js';
import { setAmbient, isAmbOn } from '../audio/ambient.js';
import { line, skip, clearScreen } from './output.js';
import { setLang, sndLabel, ambLabel } from './hud.js';
import { run } from '../game/commands.js';
import { wake, standby } from '../game/boot.js';

// служебные клавиши не будят терминал и работают как обычно (Tab, модификаторы, F1–F12)
const passKey = e => e.ctrlKey || e.metaKey || e.altKey || /^(Tab|Shift|Control|Alt|Meta|CapsLock|Escape|F\d{1,2})$/.test(e.key || '');

// на сенсорном экране кнопки не вызывают клавиатуру; на компьютере фокус возвращается в строку ввода
const refocus = () => { if (document.activeElement === inp || (window.matchMedia && matchMedia('(pointer:fine)').matches)) inp.focus(); };

// нажатие кнопки: команда целиком — выполняется; команда с <…> — подставляется в строку для дописывания
function press(c) {
  if (S.step === 'standby') { wake(); return; }
  if (S.step !== 'in' && !(S.step === 'login' && c)) return;
  sfx.key('Enter');
  if (/[<…]|&lt;/.test(c)) { inp.value = c.replace(/&lt;.*|<.*|…/, '').trim() + ' '; inp.focus(); return; }
  skip(); run(c); refocus();
}

export function initInput() {
  document.addEventListener('keydown', e => {
    if (e.target === inp || passKey(e)) return;
    if (S.step === 'standby') { e.preventDefault(); wake(); return; }
    // после клика мимо терминала набранный текст не пропадает: фокус возвращается в строку ввода
    const tag = e.target && e.target.tagName;
    if ((S.step === 'in' || S.step === 'login') && (e.key || '').length === 1 && !(tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA')) inp.focus();
  });

  form.addEventListener('submit', e => { e.preventDefault(); const v = inp.value; inp.value = ''; run(v); });

  inp.addEventListener('keydown', e => {
    const k = e.key || '';
    if (S.step === 'standby') { if (!passKey(e)) { e.preventDefault(); wake(); } return; }
    if (!passKey(e)) skip(); // любая клавиша — допечатать то, что уже выводится
    if (!(e.repeat && k !== 'Backspace')) {
      if (k === 'Enter' || k === 'Backspace' || k === ' ' || (k.length === 1 && !e.ctrlKey && !e.metaKey)) sfx.key(k);
      else if (k === 'Unidentified' || k === 'Process') sfx.key('x'); // виртуальная клавиатура Android
    }
    // история команд стрелками
    if (k === 'ArrowUp' && S.hi > 0) { S.hi--; inp.value = S.hist[S.hi]; e.preventDefault(); }
    if (k === 'ArrowDown') { S.hi = Math.min(S.hist.length, S.hi + 1); inp.value = S.hist[S.hi] || ''; e.preventDefault(); }
  });
  inp.addEventListener('keyup', e => { const k = e.key || ''; if (S.step !== 'standby' && (k.length === 1 || k === 'Enter' || k === 'Backspace')) sfx.keyUp(k); });

  dynEl.addEventListener('click', e => { const t = e.target.closest('button[data-run]'); if (t) { e.stopPropagation(); press(t.dataset.run); } });

  sndBtn.addEventListener('click', e => { e.stopPropagation(); toggleMute(); sndLabel(); sfx.key('Enter'); refocus(); });
  ambBtn.addEventListener('click', e => { e.stopPropagation(); ctx(); setAmbient(!isAmbOn()); ambLabel(); refocus(); });

  // кнопка языка: переключает на другой язык и сообщает об этом в терминале
  lngBtn.addEventListener('click', e => {
    e.stopPropagation();
    setLang(LANGS[(LANGS.indexOf(rt.lang) + 1) % LANGS.length]); sfx.key('Enter');
    if (S.step === 'standby') { clearScreen(); standby(); }
    else if (S.step === 'in') line(M('langSet'), 'ok');
    refocus();
  });

  // касание экрана: будит терминал (click даёт браузеру право включить звук, в том числе на iOS),
  // допечатывает текст и возвращает фокус в строку ввода. Сам текст на экране не нажимается.
  screenEl.addEventListener('pointerdown', () => { if (S.step !== 'standby') skip(); });
  screenEl.addEventListener('click', () => {
    if (S.step === 'standby') return wake();
    ctx();
    if (!String(window.getSelection ? getSelection() : '')) inp.focus(); // не сбрасываем выделение текста
  });
  // после включения снимаем класс анимации, иначе он перебивает мигание экрана
  screenEl.addEventListener('animationend', e => { if (e.animationName === 'crt') screenEl.classList.remove('wake'); });
}
