// Включение терминала: заставка, загрузка, вход по имени или восстановление сохранения.
import { S, rt } from '../core/state.js';
import { D, M } from '../core/i18n.js';
import { load } from '../core/chapters.js';
import { esc } from '../core/util.js';
import { inp, screenEl } from '../dom.js';
import { ctx, sfx, isMuted, audioReady, loaded } from '../audio/sound.js';
import { startAmbient } from '../audio/ambient.js';
import { line, lines, pause, call, bar, row, clearScreen } from '../ui/output.js';
import { hud } from '../ui/hud.js';
import { replayMissed } from './story.js';

// Зона терминала по сохранению: заставка и загрузка сразу показывают «свой» терминал
const site = () => { const n = rt.peekCh || 1; return (n > 1 && D.ch[n].site) || '19'; };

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
  call(() => {
    const saved = load();
    if (saved) {
      Object.assign(S, saved); S.step = 'in'; hud();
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
  // ждём, пока загрузится звук генератора (не дольше 1,5 с), чтобы экран и звук стартовали вместе
  const t0 = performance.now();
  const go = () => { if (loaded('boot') || isMuted() || !audioReady() || performance.now() - t0 > 1500) { clearScreen(); bootSequence(); } else setTimeout(go, 40); };
  go();
}
