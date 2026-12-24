// Включение терминала: заставка, загрузка, вход по имени или восстановление сохранения.
import { S, rt, fresh, save, SAVE_KEY } from '../core/state.js';
import { D, M } from '../core/i18n.js';
import { load } from '../core/chapters.js';
import { GATED } from '../core/packs.js';
import { esc, store } from '../core/util.js';
import { cloudOn, resume } from '../cloud/cloud.js';
import { prepare, choose, restore, rawLocal, lockedLines } from './access.js';
import { inp, screenEl } from '../dom.js';
import { ctx, sfx, isMuted, audioReady, loaded } from '../audio/sound.js';
import { startAmbient } from '../audio/ambient.js';
import { line, lines, pause, call, bar, row, clearScreen, waitFor } from '../ui/output.js';
import { hud } from '../ui/hud.js';
import { replayMissed } from './story.js';

// Зона терминала по сохранению: заставка и загрузка сразу показывают «свой» терминал
const site = () => { const n = rt.peekCh || 1; return (n > 1 && D.ch[n] && D.ch[n].site) || '19'; };

export function standby() {
  const s = load(); rt.peekCh = s ? s.ch : null; hud();
  line(M('standby1', { site: site() }), 'dim', true);
  line(M('standby2'), 'dim', true);
}

export function bootSequence() {
  sfx.boot(); screenEl.classList.remove('wake'); void screenEl.offsetWidth; screenEl.classList.add('wake');
  pause(1700); // экран раскрывается на 1,4 с вместе с рывком генератора — текст после него
  lines([M('boot1', { site: site() }), M('boot2'), ''], 'dim');
  line(row(M('mem'), M('memOk')), 'dim');
  bar(M('anchors'), 1400);
  line(row(M('hume'), M('humeOk')), 'dim');
  line(row(M('link', { site: site() }), M('linkOk')), 'dim');
  line('');
  waitFor(rt.cloudSave, GATED || rt.joined ? 12000 : 2500); // облачная копия успевает подтянуться, пока идёт загрузка; нет сети — играем с локальной
  call(() => {
    const c = choose(rawLocal(), rt.cloudRaw), fromCloud = !!c && c.fromCloud;
    const saved = c && restore(c.raw);
    if (fromCloud && saved) store.set(SAVE_KEY, JSON.stringify(c.raw));
    // после входа прогресс этого устройства уходит в аккаунт, если он дальше облачного
    const joined = rt.joined; rt.joined = null;
    if (joined === 'login') { resume(); if (saved && !fromCloud && !rt.held) setTimeout(save, 0); }
    if (joined === 'out' || joined === 'erased') line(M(joined === 'out' ? 'accOut' : 'accErased'), 'ok');
    if (saved) {
      Object.assign(S, saved); S.step = 'in'; hud();
      if (fromCloud) line(M('cloudRestored'), 'dim');
      if (rt.held) { lines([M('restored', { name: esc(S.name), level: esc(rt.held.raw.level), ch: rt.held.ch }), '']); lockedLines(rt.packState, rt.held.ch); return; }
      lines([M('restored', { name: esc(S.name), level: esc(S.level), ch: S.ch }), M('typeHelp')]);
      replayMissed();
    } else {
      S.step = 'login'; hud(); inp.setAttribute('maxlength', '24');
      lines([M('warn'), M('askName')]);
    }
  });
}

export function wake() {
  if (S.step !== 'standby') return;
  S.step = 'boot'; hud(); ctx(); startAmbient(); inp.value = ''; inp.focus();
  // аккаунт создаётся только когда игрок «включил» терминал — не для каждого бота, открывшего страницу
  rt.cloudRaw = null;
  rt.cloudSave = cloudOn() ? prepare() : null;
  // ждём, пока загрузится звук генератора (не дольше 1,5 с), чтобы экран и звук стартовали вместе
  const t0 = performance.now();
  const go = () => { if (loaded('boot') || isMuted() || !audioReady() || performance.now() - t0 > 1500) { clearScreen(); bootSequence(); } else setTimeout(go, 40); };
  go();
}

// терминал загружается заново: после входа в аккаунт, выхода из него или удаления (why: 'login' | 'out' | 'erased')
export function restart(why) {
  Object.assign(S, fresh(), { step: 'boot' });
  rt.held = null; rt.acct = null; rt.chips = []; rt.joined = why; rt.peekCh = null;
  rt.cloudSave = prepare();
  document.body.classList.remove('breach'); clearScreen(); hud(); bootSequence();
  return 'drop';
}
