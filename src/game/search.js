// Поиск по журналу, почте и архиву текущей главы: «поиск 03:41».
// Архив (CH().archive) в «журнале» не показывается — его записи находятся только поиском.
import { M, fmt } from '../core/i18n.js';
import { CH, avail } from '../core/chapters.js';
import { esc } from '../core/util.js';
import { line, lines, bar } from '../ui/output.js';
import { scanTexts } from './season.js';

const MAX = 12;
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
const html = x => fmt(typeof x === 'string' ? x : x.html);

export function search(q) {
  q = q.trim();
  if (q.replace(/\s/g, '').length < 3) { line(M('searchUsage'), 'dim'); return; }
  const n = norm(q), src = [];
  avail(CH().log || []).forEach(x => src.push({ tag: M('srcLog'), html: html(x) }));
  avail(CH().mail || []).forEach(m => m.lines.forEach(l => src.push({ tag: M('srcMail'), html: fmt(l) })));
  avail(CH().archive || []).forEach(x => src.push({ tag: M('srcArchive'), html: html(x) }));
  scanTexts().forEach(s => s.body.forEach(l => src.push({ tag: M('srcScan'), html: fmt(s.title) + ' · ' + fmt(l) })));
  const hits = src.filter(x => norm(plain(x.html)).includes(n));
  bar(M('searching'), 700);
  if (!hits.length) { line(M('searchNone', { q: esc(q) }), 'dim'); return; }
  line(M('searchFound', { q: esc(q), n: hits.length }));
  lines(hits.slice(0, MAX).map(h => '<span class="dim">[' + h.tag + ']</span> ' + h.html));
  if (hits.length > MAX) line(M('searchMore', { n: hits.length - MAX }), 'dim');
}
