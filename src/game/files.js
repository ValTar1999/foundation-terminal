// Досье объектов: список, открытие, расшифровка SCP-3000, авторы оригиналов.
import { S, save } from '../core/state.js';
import { D, L, M, fmt } from '../core/i18n.js';
import { FILES, red, DC } from '../core/chapters.js';
import { esc } from '../core/util.js';
import { sfx } from '../audio/sound.js';
import { line, lines, call, bar, narrow, rule } from '../ui/output.js';

export const help = () => lines(narrow() ? L().helpShort.map(c => '  <span class="cmd">' + c + '</span>') : L().help);

export function list() {
  line(M('listHead', { site: DC().site || '19' }));
  const slim = narrow();
  // скрытый 3000 появится в списке, когда файл расшифрован; архив — отдельным блоком ниже
  let archHead = false;
  FILES().forEach(f => {
    if (f.archive && !archHead) { archHead = true; line(''); line(M('archiveHead')); }
    const ok = S.level >= f.min;
    const st = ok ? '<span class="ok">' + M('available') + '</span>' : '<span class="al">' + M('needShort', { n: f.min }) + '</span>';
    const title = f.id === '079' && !ok && S.ch === 1 ? M('redacted') : f.title; // 079 не выдаёт себя раньше времени
    const t2 = ok ? '<span class="cmd" data-c="' + L().cmd.open[0] + ' ' + f.id + '">' + title + '</span>' : title;
    line(slim || title.length > 38 ? '  ' + t2 + '<br>    ' + st : '  ' + t2 + ' '.repeat(Math.max(1, 39 - title.length)) + st);
  });
}

export function openFile(n) {
  const f = FILES(true).get(n);
  if (!f) { line(M('notFound', { n: esc(n) }), 'al'); return; }
  if (f.hidden && !S.secret && S.ch === 1) { sfx.denied(); line(M('encrypted'), 'dim'); return; }
  if (S.level < f.min) {
    sfx.denied();
    // 079 в главе 1 не выдаёт, чьё это дело
    line(M('deniedFile', { title: n === '079' && S.ch === 1 ? M('redacted') : esc(f.title), n: f.min }), 'al');
    return;
  }
  bar(/^\d+$/.test(n) ? M('archive', { n }) : M('archiveDoc'), 1600 + Math.random() * 600);
  rule();
  line('<span class="hd">' + f.title + '</span>');
  const isObj = /^\d+$/.test(f.id);
  if (isObj || !/^(документ|document)$/i.test(f.cls)) line(M(isObj ? 'objClass' : 'docClass') + ': <span class="hd">' + f.cls + '</span>');
  // строка досье может быть только для части глав: { ch: [от, до], html }
  f.body.filter(b => typeof b === 'string' || (S.ch >= b.ch[0] && S.ch <= b.ch[1])).forEach(b => line(red(typeof b === 'string' ? b : b.html)));
  if (f.orig) line(M('origCredit'));
  else line(M(f.url ? 'hubCredit' : 'fileCredit', { url: f.url || D.url(n), id: n, title: f.title, author: whoWrote(f.authors || []) }));
  rule();
}

// SCP-3000: ключ из двух половинок, которые лежат в досье 914 на разных языках
export function decrypt(key) {
  if (S.level < 2) { sfx.denied(); line(M('decryptLow'), 'al'); return; }
  if (!key) { line(M('encrypted'), 'dim'); return; }
  bar(M('decrypting'), 1400);
  if (key === D.archiveKey) { S.secret = true; save(); call(() => sfx.granted()); line(M('decryptOk'), 'ok'); }
  else { call(() => sfx.denied()); line(M('decryptBad'), 'al'); }
}

// автор(ы) статьи для строки лицензии
export const whoWrote = a => { const u = L().ui; return !a.length ? u.byUnknown : fmt(a.length > 1 ? u.byMany : u.by, { a: a.map(esc).join(', ') }); };

// полный список авторов: название статьи + автор + ссылка — как просит руководство SCP Wiki по лицензированию
export function credits() {
  line(L().creditsHead);
  D.order.forEach(k => {
    const f = D.files[k]; if (!f || f.orig) return;
    const t = (L().files[k] || {}).title || 'SCP-' + k;
    line('  <a href="' + (f.url || D.url(k)) + '" target="_blank" rel="noopener">' + t + '</a> — ' + (f.url ? 'SCP Wiki' : whoWrote(f.authors)));
  });
  lines(L().creditsTail);
}
