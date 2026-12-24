import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { buildPages } from './tools/pages.mjs';
import { loadSources, split, toSource } from './tools/split.mjs';

// Адрес сайта для превью в соцсетях и поисковиков: SITE_URL=https://example.com/ npm run build
// Без него сайт работает, но превью ссылки в Telegram/Facebook не покажет картинку.
const SITE = (process.env.SITE_URL || '').replace(/\/?$/, process.env.SITE_URL ? '/' : '');

function siteMeta() {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      if (!SITE) return html;
      const extra = [
        `<link rel="canonical" href="${SITE}">`,
        `<link rel="alternate" hreflang="en" href="${SITE}?lang=en">`,
        `<link rel="alternate" hreflang="ru" href="${SITE}?lang=ru">`,
        `<link rel="alternate" hreflang="x-default" href="${SITE}">`,
        `<meta property="og:url" content="${SITE}">`,
        '<meta property="og:site_name" content="Foundation Terminal">',
        '<meta property="og:locale" content="en_US">',
        '<meta property="og:locale:alternate" content="ru_RU">'
      ].join('\n');
      return html
        .replace('<meta property="og:image" content="og.png">', `<meta property="og:image" content="${SITE}og.png">`)
        .replace('<meta name="twitter:card"', extra + '\n<meta name="twitter:card"');
    },
    closeBundle() {
      const out = path.resolve('dist');
      if (!fs.existsSync(out)) return;
      fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (SITE ? `Sitemap: ${SITE}sitemap.xml\n` : ''));
      if (SITE) fs.writeFileSync(path.join(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url></urlset>\n`);
      if (!SITE) console.warn('\n[site-meta] SITE_URL не задан — превью в соцсетях не заработает. Пример: SITE_URL=https://example.com/ npm run build\n');
    }
  };
}

// VITE_GATE=1: главы 4–9 вырезаются из сборки, остаётся открытая часть (tools/split.mjs)
function gate() {
  let base = null;
  const FILES = { 'src/data/story.js': 'D', 'src/lang/en.js': 'en', 'src/lang/ru.js': 'ru' };
  return {
    name: 'gate', enforce: 'pre',
    async buildStart() {
      if (!process.env.VITE_SUPABASE_URL || !process.env.VITE_SUPABASE_ANON_KEY) throw new Error('VITE_GATE=1 требует VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY: иначе главы 4–9 не откроются никому');
      base = split(await loadSources()).base;
    },
    load(id) {
      const rel = path.relative(process.cwd(), id.split('?')[0]).replace(/\\/g, '/');
      return FILES[rel] ? 'export default ' + toSource(base[FILES[rel]]) : null;
    }
  };
}

// страницы авторов и условий кладутся рядом с игрой
function pages() {
  let out = 'dist';
  return {
    name: 'pages', apply: 'build',
    configResolved(c) { out = path.resolve(c.root, c.build.outDir); },
    async closeBundle() {
      const { ready } = await buildPages(out);
      // с подключённым облаком сайт собирает почту и прогресс — без политики конфиденциальности так нельзя
      if (!ready && process.env.VITE_SUPABASE_URL) throw new Error('Заполните src/pages/owner.json (имя и почта): без них нет страницы конфиденциальности');
    }
  };
}

export default defineConfig({
  base: './', // сайт работает из любой папки: корень домена, GitHub Pages, подпапка
  plugins: [siteMeta(), pages(), ...(process.env.VITE_GATE === '1' ? [gate()] : [])],
  build: { target: 'es2019', assetsInlineLimit: 0 }
});
