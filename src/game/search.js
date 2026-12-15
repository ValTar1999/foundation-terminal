// Поиск по журналу, почте, архиву, сканам и досье текущей главы: «поиск 03:41».
// Архив (CH().archive) в «журнале» не показывается — его записи находятся только поиском.
import { S } from '../core/state.js';
import { M, fmt } from '../core/i18n.js';
import { CH, avail, FILES, red } from '../core/chapters.js';
import { esc } from '../core/util.js';
import { line, lines, bar } from '../ui/output.js';
import { scanTexts } from './season.js';

const MAX = 12;
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
const html = x => fmt(typeof x === 'string' ? x : x.html);
// грубая основа слова: «зона» найдёт «Зоны-17», «процедура» — «процедуры»
const stem = w => w.length > 3 ? w.replace(/[аяоеыиуюьйэ]+$/, '') : w; // «река» → «рек» находит «реки»

export function search(q) {
  q = q.trim();
  if (q.replace(/\s/g, '').length < 3) { line(M('searchUsage'), 'dim'); return; }
  const n = norm(q), src = [];
  // у записи архива своя метка «[архив · …]» — вторую не ставим
  const tagged = (tag, h) => ({ tag: /^\s*<span class="dim">\[/.test(h) ? '' : tag, html: h, text: plain(h) });
  avail(CH().log || []).forEach(x => src.push({ tag: M('srcLog'), html: html(x), text: plain(html(x)) }));
  // заголовок письма — отдельная находка; строка текста — с пометкой, от кого письмо
  avail(CH().mail || []).forEach(m => {
    const head = plain(fmt(m.lines[0])), from = esc(head.split('·')[0].replace(/^[^:]*:\s*/, '').trim());
    src.push({ tag: M('srcMail'), html: fmt(m.lines[0]), text: head });
    m.lines.slice(1).forEach(l => src.push({ tag: M('srcMail') + ' · ' + from, html: fmt(l), text: plain(fmt(l)) }));
  });
  avail(CH().archive || []).forEach(x => src.push(tagged(M('srcArchive'), html(x))));
  scanTexts().forEach(s => s.body.forEach(l => src.push({ tag: M('srcScan'), html: fmt(s.title) + ' · ' + fmt(l), text: plain(fmt(s.title) + ' ' + fmt(l)) })));
  // досье, открытые на текущем допуске: скрытые [[N|…]] фрагменты остаются скрытыми
  FILES(false).forEach(f => {
    if (S.level < (f.min || 1)) return;
    // название досье — одна находка; строки — по своему тексту; скрытые ████ строки не считаются
    src.push({ tag: M('srcFile') + ' ' + esc(f.id), html: '<span class="hd">' + f.title + '</span>', text: plain(f.title) });
    f.body.filter(b => typeof b === 'string' || (S.ch >= b.ch[0] && S.ch <= b.ch[1])).forEach(b => {
      const h = red(typeof b === 'string' ? b : b.html), t = plain(h);
      if ((t.match(/█/g) || []).length > t.length / 3) return;
      src.push({ tag: M('srcFile') + ' ' + esc(f.id), html: h, text: t });
    });
  });
  let hits = src.filter(x => norm(x.text).includes(n));
  if (!hits.length) { const words = n.split(' ').map(stem).filter(w => w.length >= 3); if (words.length) hits = src.filter(x => { const t = norm(x.text); return words.every(w => t.includes(w)); }); }
  bar(M('searching'), 700);
  if (!hits.length) { line(M('searchNone', { q: esc(q) }), 'dim'); return; }
  line(M('searchFound', { q: esc(q), n: hits.length }));
  lines(hits.slice(0, MAX).map(h => (h.tag ? '<span class="dim">[' + h.tag + ']</span> ' : '') + h.html));
  if (hits.length > MAX) line(M('searchMore', { n: hits.length - MAX }), 'dim');
}
