// Пульт для игровых агентов: игра в jsdom за маленьким HTTP-сервером.
// Запуск: node tests/play-server.cjs --port 7101 --save /tmp/p1.json [--lang ru|en] [--preset '<JSON сохранения scp-term>']
//   POST /cmd    тело = строка, как её набрал бы игрок        → новый текст экрана + кнопки + глава/допуск/цель
//   POST /click  тело = номер кнопки под экраном (с 1)        → то же
//   GET  /state  что сейчас на экране (последние 3000 знаков) → то же
// Прогресс пишется в файл --save после каждой команды: сервер можно перезапустить и продолжить.
// Не тест: run.cjs берёт только *.test.cjs.
const http = require('http');
const fs = require('fs');
const { JSDOM } = require('jsdom');
const { pageHtml } = require('./harness.cjs');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PORT = +arg('port', 7101), SAVE = arg('save', '/tmp/play-save.json'), LANG = arg('lang', 'ru'), PRESET = arg('preset', '');

let store = {};
try { store = JSON.parse(fs.readFileSync(SAVE, 'utf8')); } catch (e) { store = { 'scp-lang': LANG }; if (PRESET) store['scp-term'] = PRESET; }
const persist = () => fs.writeFileSync(SAVE, JSON.stringify(store));

const wait = ms => new Promise(r => setTimeout(r, ms));
const dom = new JSDOM(pageHtml(), { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://x.test/', beforeParse(w) {
  Object.defineProperty(w, 'localStorage', { value: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } });
} });
const w = dom.window, d = w.document, errs = [];
w.addEventListener('error', e => errs.push(e.message));
const $ = id => d.getElementById(id);
const text = id => ($(id) ? $(id).textContent.replace(/\s+\n/g, '\n').trim() : '');
// jsdom не умеет innerText: собираем текст построчно — каждая строка терминала отдельный элемент
const out = () => [...$('out').children].map(e => e.textContent).join('\n');
const key = k => $('in').dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true }));

// ждём, пока текст перестанет печататься (печать посимвольная; нажатие клавиши её ускоряет)
async function settle() { let same = 0, last = -1; for (let i = 0; i < 300 && same < 20; i++) { key('Shift'); await wait(100); const L = out().length; same = L === last ? same + 1 : 0; last = L; } }
const buttons = () => [...$('dyn').querySelectorAll('button')].map((b, i) => `${i + 1}. ${b.textContent.trim()}`);
function screen(before) {
  const all = out();
  const fresh = all.startsWith(before) ? all.slice(before.length) : all.slice(-3000);
  return { out: fresh.trim(), buttons: buttons(), chapter: text('chnum'), level: text('lvlnum'), goal: text('goal'), jsErrors: errs.splice(0) };
}
let queue = Promise.resolve();
const run = fn => (queue = queue.then(fn, fn));

async function doCmd(v) { const b = out(); $('in').value = v; $('f').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await settle(); persist(); return screen(b); }
async function doClick(n) { const b = out(); const btn = $('dyn').querySelectorAll('button')[n - 1]; if (!btn) return { error: 'нет кнопки ' + n, buttons: buttons() }; btn.click(); await settle(); persist(); return screen(b); }

(async () => {
  d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'a', bubbles: true }));
  await wait(7500); await settle();
  http.createServer((req, res) => {
    let body = ''; req.on('data', c => body += c); req.on('end', () => run(async () => {
      let r;
      if (req.url === '/cmd') r = await doCmd(body.trim());
      else if (req.url === '/click') r = await doClick(parseInt(body, 10));
      else r = screen('');
      if (req.url === '/state') r.out = out().slice(-3000);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(r, null, 1));
    }));
  }).listen(PORT, '127.0.0.1', () => console.log('play-server ready on', PORT));
})();
