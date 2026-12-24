// Общая подготовка для тестов: собирает src/main.js в один скрипт (esbuild)
// и вставляет его в index.html, чтобы jsdom мог выполнить страницу без браузера.
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
let cached = null;

function pageHtml() {
  if (cached) return cached;
  const js = esbuild.buildSync({
    entryPoints: [path.join(ROOT, 'src/main.js')],
    bundle: true, format: 'iife', write: false, target: 'es2019',
    loader: { '.css': 'empty' },
    define: { 'import.meta.env.BASE_URL': '"./"', 'import.meta.env.VITE_SUPABASE_URL': '""', 'import.meta.env.VITE_SUPABASE_ANON_KEY': '""', 'import.meta.env.VITE_TURNSTILE_KEY': '""' }
  }).outputFiles[0].text;
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
    .replace(/<script type="module" src="[^"]+"><\/script>/, () => '<script>' + js + '</script>');
  if (!html.includes(js.slice(0, 50))) throw new Error('script tag not replaced in index.html');
  cached = html;
  return html;
}

module.exports = { ROOT, pageHtml };
