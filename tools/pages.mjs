// Собирает страницы: авторы, условия, возврат, конфиденциальность (ru и en).
// Пока в src/pages/owner.json нет имени и почты продавца, на сайт попадает только страница авторов.
// Черновик со всеми страницами для проверки: npm run pages → папка pages-preview/.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, loadSources } from './split.mjs';
import { PAGES } from '../src/pages/texts.mjs';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const owner = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'src/pages/owner.json'), 'utf8'));
const fileOf = (page, lang) => page + (lang === 'ru' ? '.ru' : '') + '.html';
const CSS = `:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#070c09;color:#c9e6d2;font:17px/1.6 system-ui,sans-serif}
main{max-width:720px;margin:0 auto;padding:24px 20px 64px}nav{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:15px;padding-bottom:16px;border-bottom:1px solid #245a37}
a{color:#86ffaa}nav a{color:#8fc7a1;text-decoration:none;padding:6px 0}nav a:hover,nav [aria-current]{color:#86ffaa;text-decoration:underline}h1{font-size:30px;line-height:1.2;margin:32px 0 8px;color:#eafff0}h2{font-size:20px;margin:32px 0 8px;color:#eafff0}
.date{color:#8fb29b;font-size:15px;margin:0 0 20px}li{margin:4px 0}.scroll{overflow-x:auto}table{border-collapse:collapse;min-width:620px;font-size:15px}th,td{text-align:left;vertical-align:top;padding:8px 12px 8px 0;border-bottom:1px solid #1d3b28}`;

export async function buildPages(out, { draft = false } = {}) {
  const src = await loadSources(), o = owner(), ready = !!(o.name && o.email);
  const who = draft ? { name: o.name || '[имя продавца]', email: o.email || 'почта@домен' } : o;
  const pages = ['authors', ...(ready || draft ? ['terms', 'refund', 'privacy'] : [])];
  fs.mkdirSync(out, { recursive: true });
  for (const lang of ['ru', 'en']) {
    const T = PAGES[lang];
    const list = '<ul>' + src.D.order.filter(k => src.D.files[k] && !src.D.files[k].orig).map(k => {
      const f = src.D.files[k], a = f.authors || [], title = String((src[lang].files[k] || {}).title || 'SCP-' + k).replace(/<[^>]+>/g, '');
      return `<li><a href="${esc(f.url || src.D.url(k))}">${esc(title)}</a> — ${f.url ? T.wiki : a.length ? T.by + ' ' + a.map(esc).join(', ') : T.unknown}</li>`;
    }).join('\n') + '</ul>';
    for (const p of pages) {
      const nav = [`<a href="./?lang=${lang}">${T.nav.index}</a>`, ...pages.map(x => `<a href="${fileOf(x, lang)}"${x === p ? ' aria-current="page"' : ''}>${T.nav[x]}</a>`),
        `<a href="${fileOf(p, lang === 'ru' ? 'en' : 'ru')}" lang="${lang === 'ru' ? 'en' : 'ru'}">${T.other}</a>`].join('\n');
      const body = T[p].html.replace('{list}', () => list).replace(/\{(name|email)\}/g, (m, k) => esc(who[k]));
      fs.writeFileSync(path.join(out, fileOf(p, lang)), `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T[p].title} · ${lang === 'ru' ? 'Терминал Фонда' : 'Foundation Terminal'}</title><style>${CSS}</style></head>
<body><main><nav>${nav}</nav><h1>${T[p].title}</h1><p class="date">${T.updated}: ${o.updated}</p>${body}</main></body></html>\n`);
    }
  }
  return { ready, pages };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = path.join(ROOT, 'pages-preview');
  console.log('Готово:', dir, (await buildPages(dir, { draft: true })).pages.join(', '));
}
