// Звук терминала (Web Audio). Звуки подобраны по одному, на слух. Где звука нет — тишина намеренно.
// Без Web Audio терминал всё равно работает.
import { store } from '../core/util.js';

let actx = null, bus = null, alarmSrc = null, alarmT0 = 0;
let muted = store.get('scp-mute') === '1';
const B = {}; // имя → { buf, start, end }

const SFX_NAMES = ['key0', 'key1', 'key2', 'key3', 'key4', 'key5', 'key6', 'key7', 'up0', 'up1', 'up2', 'up3', 'up4', 'up5', 'up6', 'up7',
  'space', 'space-up', 'enter', 'enter-up', 'back', 'back-up', // клавиатура IBM Model M (bucklespring)
  'granted', 'denied', 'alarm', 'load', 'boot', 'tick1', 'tick3', 'tick5']; // Space Station 13 (tgstation)

// путь к файлам из public/ с учётом base (сайт может жить не в корне домена)
export const asset = p => import.meta.env.BASE_URL + p;

export const isMuted = () => muted;
export const audioReady = () => !!actx;
export const loaded = name => !!B[name];
export const getBus = () => bus;

// старый Safari умеет декодировать только через колбэк, новые браузеры — через Promise
export const decode = b => new Promise((res, rej) => { const p = actx.decodeAudioData(b, res, rej); if (p && p.then) p.then(res, rej); });

// плавное изменение громкости от текущего значения (без скачков)
export function fade(param, v, dt) {
  if (!actx || !param) return;
  try { const n = actx.currentTime; param.cancelScheduledValues(n); param.setValueAtTime(param.value, n); param.linearRampToValueAtTime(v, n + dt); } catch (e) {}
}

// создаёт AudioContext при первом действии игрока (браузеры не дают играть звук без него)
export function ctx() {
  try {
    if (!actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      bus = actx.createGain(); bus.gain.value = muted ? 0 : 1; bus.connect(actx.destination);
      // петля загрузки — WAV: точный повтор без пауз
      SFX_NAMES.forEach(n => fetch(asset('sfx/' + n + (n === 'load' ? '.wav' : '.mp3')))
        .then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); })
        .then(decode)
        .then(buf => {
          // отрезаем тишину по краям: клавиши отвечают сразу, петли не щёлкают
          const d = buf.getChannelData(0); let st = 0, en = d.length - 1;
          while (st < d.length && Math.abs(d[st]) < 2e-4) st++;
          while (en > st && Math.abs(d[en]) < 2e-4) en--;
          B[n] = { buf, start: st / buf.sampleRate, end: (en + 1) / buf.sampleRate };
        }).catch(() => {}));
    }
    if (actx.state !== 'running') { const r = actx.resume(); if (r && r.catch) r.catch(() => {}); } // и 'suspended', и 'interrupted' (iOS)
  } catch (e) { return null; }
  return actx;
}

function play(name, gain = 1, rate = 1) {
  const x = B[name]; if (muted || !x || !actx) return null;
  try {
    const s = actx.createBufferSource(), g = actx.createGain();
    s.buffer = x.buf; s.playbackRate.value = rate; g.gain.value = gain;
    s.connect(g); g.connect(bus); s.start(actx.currentTime, x.start, x.end - x.start);
    s._g = g; // громкость этого звука — чтобы плавно погасить (сирена)
    return s;
  } catch (e) { return null; }
}

// звук-петля на время процесса: начинается вместе с ним и затихает ровно в момент окончания
export function loopFor(name, gain) {
  const x = B[name]; if (muted || !x || !actx) return { stop() {} };
  try {
    const src = actx.createBufferSource(), g = actx.createGain(), t = actx.currentTime;
    src.buffer = x.buf; src.loop = true; src.loopStart = x.start; src.loopEnd = x.end;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .04);
    src.connect(g); g.connect(bus); src.start(t, x.start);
    return { stop() { fade(g.gain, 0, .08); try { src.stop(actx.currentTime + .1); } catch (e) {} } };
  } catch (e) { return { stop() {} }; }
}

export function toggleMute() {
  muted = !muted; store.set('scp-mute', muted ? '1' : '0');
  if (bus) fade(bus.gain, muted ? 0 : 1, .05); // глушит и то, что уже звучит (сирена, загрузка)
  return muted;
}

const rnd = n => Math.floor(Math.random() * n);
export const sfx = {
  key: k => { ctx(); if (k === ' ') play('space', .7); else if (k === 'Enter') play('enter', .75); else if (k === 'Backspace') play('back', .7); else play('key' + rnd(8), .6 + Math.random() * .15, .98 + Math.random() * .04); },
  keyUp: k => { if (k === ' ') play('space-up', .6); else if (k === 'Enter') play('enter-up', .6); else if (k === 'Backspace') play('back-up', .6); else play('up' + rnd(8), .5 + Math.random() * .1); },
  tick: () => play(['tick1', 'tick3', 'tick5'][rnd(3)], .45 + Math.random() * .25, .97 + Math.random() * .06),
  granted: () => play('granted', .85),
  denied: () => play('denied', .55),
  boot: () => play('boot', .75), // генератор запускается и выходит на рабочий гул
  alarm: () => { alarmSrc = play('alarm', .8); alarmT0 = actx ? actx.currentTime : 0; }, // сигнал аварии вдалеке
  // сирена звучит не меньше minSec секунд (даже если игрок пропускает текст клавишей) и затихает плавно
  stopAlarm: (minSec = 0) => {
    const s = alarmSrc; if (!s || !actx) return; alarmSrc = null;
    const wait = Math.max(0, alarmT0 + minSec - actx.currentTime);
    setTimeout(() => { fade(s._g.gain, 0, 1.2); try { s.stop(actx.currentTime + 1.3); } catch (e) {} }, wait * 1000);
  }
};
