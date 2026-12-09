// Вывод текста: очередь строк, печать по буквам, полосы загрузки, автопрокрутка.
// У каждого элемента очереди номер g; нажатие клавиши «допечатывает» всё, что уже было в очереди
// (g <= fastUntil), а вывод новых команд идёт обычным темпом.
import { out, srLog } from '../dom.js';
import { L } from '../core/i18n.js';
import { sfx, loopFor } from '../audio/sound.js';

const Q = []; let busy = false, gen = 0, fastUntil = 0;
const cur = document.createElement('span'); cur.className = 'cur';

export function push(it) { it.g = ++gen; Q.push(it); pump(); }
export function line(html, cls, instant) { push({ t: 'l', html, cls, instant }); }
export function lines(arr, cls) { arr.forEach(l => line(l, cls)); }
export function pause(ms) { push({ t: 'p', ms }); }
export function call(fn) { push({ t: 'c', fn }); }
export function bar(label, ms) { push({ t: 'b', label, ms }); }
// дождаться обещания (например, облачного сохранения), но не дольше ms
export function waitFor(p, ms) { if (p) push({ t: 'w', p, ms }); }
export function skip() { if (busy || Q.length) fastUntil = gen; }
export function clearScreen() { out.innerHTML = ''; }
const isFast = it => it.g <= fastUntil;

function pump() {
  if (busy) return;
  const it = Q.shift();
  if (!it) { cur.remove(); return; }
  busy = true; const next = () => { busy = false; pump(); };
  if (it.t === 'p') return isFast(it) ? next() : setTimeout(next, it.ms);
  if (it.t === 'c') {
    // всё, что функция добавит в очередь, встаёт сразу после неё, а не в конец
    const rest = Q.splice(0); let r;
    try { r = it.fn(); } catch (e) { console.error(e); } // ошибка не должна вешать терминал
    if (r !== 'drop') Q.push(...rest);
    return next();
  }
  if (it.t === 'b') return runBar(it, next);
  if (it.t === 'w') { let done = false; const go = () => { if (!done) { done = true; next(); } }; Promise.resolve(it.p).then(go, go); return setTimeout(go, it.ms); }
  typeLine(it, next);
}

// экран телефона: короче строки и полосы
export const narrow = () => out.clientWidth > 0 && out.clientWidth < 460;
// строка самопроверки: на широком экране с точками, на узком — коротко
export const row = (label, value) => narrow() ? label + ': ' + value : label + ' ' + '.'.repeat(Math.max(3, 27 - label.length)) + ' ' + value;

// ── прокрутка ──
// терминал следует за текстом, пока игрок сам не прокрутил вверх (колесом, пальцем, клавишами).
const atBottom = () => out.scrollHeight - out.scrollTop - out.clientHeight < 48;
const scroll = () => { out.scrollTop = out.scrollHeight; };
let userAway = false;
const follow = () => !userAway;

export function initScroll() {
  // жест вверх отмечается сразу, иначе печать успеет вернуть экран вниз; дошёл до низа — снова следуем
  out.addEventListener('wheel', e => { if (e.deltaY < 0) userAway = true; }, { passive: true });
  let touchY = 0; // палец вниз = текст вверх: игрок листает назад
  out.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
  out.addEventListener('touchmove', e => { if (e.touches[0].clientY - touchY > 8) userAway = true; }, { passive: true });
  out.addEventListener('keydown', e => { if (/^(PageUp|ArrowUp|Home)$/.test(e.key)) userAway = true; });
  out.addEventListener('scroll', () => { if (atBottom()) userAway = false; }, { passive: true });
}

// экранный диктор получает строку целиком, когда она допечатана
function announce(p) {
  const t = p.textContent.replace(/█+/g, ' ' + L().ui.classified + ' ').trim(); if (!t) return;
  const d = document.createElement('div'); d.textContent = t; srLog.appendChild(d);
  while (srLog.childNodes.length > 20) srLog.firstChild.remove();
}

// голос 079 в выводе: на панели загорается «чужой процесс», по экрану проходит янтарная помеха
let intrT = null;
function intrude() {
  const b = document.body;
  b.classList.add('intrude'); b.classList.remove('intrude-in'); void b.offsetWidth; b.classList.add('intrude-in');
  clearTimeout(intrT); intrT = setTimeout(() => b.classList.remove('intrude', 'intrude-in'), 9000);
}

function typeLine(it, done) {
  const p = document.createElement('p'); if (it.cls) p.className = it.cls; p.innerHTML = it.html || '';
  if (p.querySelector('.pr')) intrude();
  const nodes = []; const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { nodes.push([n, n.nodeValue]); n.nodeValue = ''; }
  out.appendChild(p);
  const finish = () => { nodes.forEach(([nd, v]) => nd.nodeValue = v); if (follow()) scroll(); announce(p); };
  if (it.instant || isFast(it) || !nodes.length) { finish(); return done(); }
  p.appendChild(cur);
  let ni = 0, ci = 0, lastTick = 0, gap = 0;
  const step = () => {
    if (isFast(it)) { finish(); return done(); }
    const stick = follow();
    let k = 3;
    while (k-- > 0 && ni < nodes.length) {
      const [nd, v] = nodes[ni]; nd.nodeValue = v.slice(0, ++ci);
      if (ci >= v.length) { ni++; ci = 0; }
    }
    const now = performance.now();
    if (now - lastTick > gap) { sfx.tick(); lastTick = now; gap = 90 + Math.random() * 70; }
    if (stick) scroll(); // не мешаем прокрутить вверх во время печати
    if (ni >= nodes.length) { if (follow()) scroll(); announce(p); setTimeout(done, 30); } else setTimeout(step, 16);
  };
  step();
}

function runBar(it, done) {
  const p = document.createElement('p'); p.className = 'dim'; out.appendChild(p);
  const slim = narrow(), cells = slim ? 10 : 18, t0 = performance.now();
  const label = slim ? it.label.replace(/\s*\.{3,}\s*$/, '') : it.label;
  const snd = isFast(it) ? { stop() {} } : loopFor('load', .4); // звук идёт ровно столько, сколько полоса
  const draw = f => { const stick = follow(), k = Math.round(f * cells); p.textContent = label + ' [' + '▓'.repeat(k) + '░'.repeat(cells - k) + '] ' + Math.round(f * 100) + '%'; if (stick) scroll(); };
  const step = () => { const f = isFast(it) ? 1 : Math.min(1, (performance.now() - t0) / it.ms); draw(f); if (f < 1) setTimeout(step, 40); else { snd.stop(); announce(p); done(); } };
  step();
}

export const RULE = '──────────────────────────────';
export const rule = () => line(RULE, 'dim');
