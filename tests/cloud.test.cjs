// Облачные сохранения: выбор копии, очередь отправки, сброс, старые сохранения (без сети — подставной Supabase).
const path = require('path');
const esbuild = require('esbuild');
const { pageHtml } = require('./harness.cjs');
const { JSDOM } = require('jsdom');

const R = []; const ck = (n, o) => R.push((o ? 'OK   ' : 'FAIL ') + n);
const wait = ms => new Promise(r => setTimeout(r, ms));

// модули облака собираются отдельно и выполняются в Node
function loadCloud() {
  const code = esbuild.buildSync({
    stdin: { contents: "export * from './src/cloud/merge.js'; export * from './src/cloud/cloud.js';", resolveDir: path.resolve(__dirname, '..') },
    bundle: true, format: 'cjs', platform: 'node', write: false,
    define: { 'import.meta.env.VITE_SUPABASE_URL': '""', 'import.meta.env.VITE_SUPABASE_ANON_KEY': '""', 'import.meta.env.VITE_TURNSTILE_KEY': '""' }
  }).outputFiles[0].text;
  const m = { exports: {} }; new Function('module', 'exports', 'require', code)(m, m.exports, require); return m.exports;
}

// подставной клиент Supabase: хранит строки в памяти, умеет падать по запросу
function fakeClient() {
  const db = {}; const log = []; let fail = false; let session = null; let anonCount = 0;
  const c = {
    db, log, setFail: v => { fail = v; }, anonCount: () => anonCount,
    auth: {
      getSession: async () => ({ data: { session } }),
      signInAnonymously: async () => { anonCount++; session = { user: { id: 'u1' } }; return { data: { user: session.user }, error: null }; }
    },
    from: t => ({
      select: () => ({ eq: (k, v) => ({ maybeSingle: async () => ({ data: db[v] ? { data: db[v].data } : null, error: null }) }) }),
      upsert: async row => { log.push(['upsert', row]); if (fail) return { error: new Error('net') }; db[row.user_id] = row; return { error: null }; },
      delete: () => ({ eq: async (k, v) => { log.push(['delete', v]); delete db[v]; return { error: null }; } })
    })
  };
  return c;
}

(async () => {
  const C = loadCloud();

  // ── выбор копии ──
  const s = (ch, level, t, extra) => Object.assign({ ch, level, past: {}, flags: {}, found: [], ending: null, t }, extra);
  ck('только локальная → local', C.pickSave(s(1, 2, 5), null) === 'local');
  ck('только облачная → remote', C.pickSave(null, s(1, 2, 5)) === 'remote');
  ck('ничего нет → null', C.pickSave(null, null) === null);
  ck('дальше по главе побеждает, даже если старше', C.pickSave(s(2, 1, 100), s(4, 1, 1)) === 'remote');
  ck('та же глава: выше допуск побеждает', C.pickSave(s(3, 4, 1), s(3, 2, 100)) === 'local');
  ck('равный прогресс: свежее побеждает', C.pickSave(s(3, 2, 1), s(3, 2, 100)) === 'remote' && C.pickSave(s(3, 2, 100), s(3, 2, 1)) === 'local');
  ck('больше пройденных глав побеждает', C.pickSave(s(4, 1, 1, { past: { 1: 'a', 2: 'b', 3: 'c' } }), s(4, 1, 9, { past: { 1: 'a' } })) === 'local');

  // ── очередь отправки ──
  const fc = fakeClient(); C.setClient(fc);
  ck('облако включено с клиентом', C.cloudOn() === true);
  C.queuePush({ ch: 1, t: 1 }); C.queuePush({ ch: 1, t: 2 }); C.queuePush({ ch: 2, t: 3 });
  await C.flush();
  const ups = fc.log.filter(x => x[0] === 'upsert');
  ck('частые сохранения → одна отправка с последним', ups.length === 1 && ups[0][1].data.t === 3 && ups[0][1].ch === 2);
  ck('строка привязана к пользователю', ups[0][1].user_id === 'u1');
  ck('анонимный вход один раз', fc.anonCount() === 1);
  const raw = await C.pull();
  ck('pull возвращает облачную копию', raw && raw.t === 3);

  fc.setFail(true); C.queuePush({ ch: 3, t: 4 }); await C.flush();
  ck('ошибка сети: облако не перезаписано', fc.db.u1.data.t === 3);
  fc.setFail(false); await C.flush();
  ck('после ошибки копия отправляется повторно', fc.db.u1.data.t === 4);

  await C.clearRemote();
  ck('сброс стирает облачную копию', !fc.db.u1 && (await C.pull()) === null);

  // ── в браузере без ключей облако выключено, сохранения работают как раньше ──
  const store = { 'scp-lang': 'ru' };
  const dom = new JSDOM(pageHtml(), { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://x.test/', beforeParse(w) {
    Object.defineProperty(w, 'localStorage', { value: { getItem: k => store[k] ?? null, setItem: (k, v) => store[k] = String(v), removeItem: k => delete store[k] } }); } });
  const w = dom.window, d = w.document; const errs = []; w.addEventListener('error', e => errs.push(e.message));
  const out = () => d.getElementById('out').textContent;
  const inp = d.getElementById('in');
  const cmd = async v => { inp.value = v; d.getElementById('f').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    let same = 0, last = -1; for (let i = 0; i < 200 && same < 6; i++) { inp.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'x', bubbles: true })); await wait(150); const L = out().length; same = L === last ? same + 1 : 0; last = L; } };
  d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'a', bubbles: true })); await wait(7000);
  await cmd('Тестер');
  const sv = JSON.parse(store['scp-term'] || 'null');
  ck('новое сохранение: версия 2 и время', sv && sv.v === 2 && typeof sv.t === 'number' && sv.name === 'Тестер');
  ck('без ключей нет облачной строки', !out().includes('центрального архива'));
  dom.window.close();

  // старое сохранение (версия 1, без v и t) по-прежнему загружается
  const store2 = { 'scp-lang': 'ru', 'scp-term': JSON.stringify({ name: 'Старый', ch: 2, past: { 1: 'release' }, level: 3, seen: 3, choice: false, ending: null, secret: true, flags: {}, found: [] }) };
  const dom2 = new JSDOM(pageHtml(), { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://x.test/', beforeParse(w) {
    Object.defineProperty(w, 'localStorage', { value: { getItem: k => store2[k] ?? null, setItem: (k, v) => store2[k] = String(v), removeItem: k => delete store2[k] } }); } });
  const d2 = dom2.window.document;
  d2.body.dispatchEvent(new dom2.window.KeyboardEvent('keydown', { key: 'a', bubbles: true })); await wait(9000);
  ck('сохранение версии 1 восстанавливается', d2.getElementById('out').textContent.includes('Сессия восстановлена: Старый, глава 2, допуск 3'));
  dom2.window.close();

  ck('без ошибок в странице', errs.length === 0);
  console.log(R.join('\n'));
  process.exit(0);
})();
