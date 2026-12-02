// Фон «Зона-19, ночная смена» (120 с, бесшовная петля): вентиляция комплекса,
// якоря Скрэнтона, громкая связь, гермодверь, рация охраны, скрежет бетона, карточный замок.
// Плюс редкое мерцание экрана.
import { ctx, decode, fade, getBus, asset } from './sound.js';
import { screenEl } from '../dom.js';
import { store } from '../core/util.js';

let amb = null;
let ambOn = store.get('scp-amb') !== '0';
const target = () => (ambOn && !document.hidden) ? .9 : 0;

export const isAmbOn = () => ambOn;

export function flicker() {
  screenEl.classList.add('flicker');
  setTimeout(() => screenEl.classList.remove('flicker'), 520);
}

function scheduleFlicker() {
  setTimeout(() => { if (amb && ambOn && !document.hidden && Math.random() < .3) flicker(); scheduleFlicker(); }, 9000 + Math.random() * 14000);
}

export function startAmbient() {
  if (amb || !ambOn) return;
  try {
    const a = ctx(); if (!a) return;
    const master = a.createGain(); master.connect(getBus()); // кнопка «звук» глушит и фон
    master.gain.setValueAtTime(0, a.currentTime); master.gain.linearRampToValueAtTime(target(), a.currentTime + 3);
    fetch(asset('ambience.mp3')).then(r => r.arrayBuffer()).then(decode).then(buf => {
      const s = a.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(master); s.start();
    }).catch(() => {});
    amb = { master };
    scheduleFlicker();
  } catch (e) {}
}

export function setAmbient(on) {
  ambOn = on; store.set('scp-amb', on ? '1' : '0');
  if (on && !amb) return startAmbient();
  if (amb) fade(amb.master.gain, target(), .6);
}

export function initAmbient() {
  // вкладка скрыта — фон затихает
  document.addEventListener('visibilitychange', () => { if (amb) fade(amb.master.gain, target(), .6); });
}
