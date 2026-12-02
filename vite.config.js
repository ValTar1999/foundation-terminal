import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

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

export default defineConfig({
  base: './', // сайт работает из любой папки: корень домена, GitHub Pages, подпапка
  plugins: [siteMeta()],
  build: { target: 'es2019', assetsInlineLimit: 0 }
});
