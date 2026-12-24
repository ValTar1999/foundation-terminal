// Аккаунт и платные главы: деление на пакеты, личные номера, права в базе (настоящий Postgres — PGlite),
// вход по почте и загрузка глав в открытой сборке с подставным Supabase.
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const esbuild = require('esbuild');
const { JSDOM } = require('jsdom');
const ROOT = path.resolve(__dirname, '..');
const R = []; const ck = (n, o) => R.push((o ? 'OK   ' : 'FAIL ') + n);
const wait = ms => new Promise(r => setTimeout(r, ms));
const same = (a, b) => { try { assert.deepStrictEqual(a, b); return true; } catch (e) { return false; } };

const DEF = { 'import.meta.env.BASE_URL': '"./"', 'import.meta.env.VITE_TURNSTILE_KEY': '""', 'import.meta.env.VITE_SUPABASE_URL': '"https://a.test"', 'import.meta.env.VITE_SUPABASE_ANON_KEY': '"k"' };

// страница открытой сборки: тексты — из split, библиотека Supabase — подставная (window.__sb)
function gatedHtml(split, base) {
  const files = { 'story.js': 'D', 'en.js': 'en', 'ru.js': 'ru' };
  return esbuild.build({
    entryPoints: [path.join(ROOT, 'src/main.js')], bundle: true, format: 'iife', write: false, target: 'es2019', loader: { '.css': 'empty' }, define: DEF,
    plugins: [{ name: 'gate', setup(b) {
      b.onLoad({ filter: /src\/(data\/story|lang\/(en|ru))\.js$/ }, a => ({ contents: 'export default ' + split.toSource(base[files[path.basename(a.path)]]), loader: 'js' }));
      b.onResolve({ filter: /^@supabase/ }, () => ({ path: 'sb', namespace: 'fake' }));
      b.onLoad({ filter: /.*/, namespace: 'fake' }, () => ({ contents: 'export const createClient = () => window.__sb;' }));
    } }]
  }).then(r => ({ js: r.outputFiles[0].text, html: fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/<script type="module" src="[^"]+"><\/script>/, () => '<script>' + r.outputFiles[0].text + '</script>') }));
}

// «сервер»: аккаунты, сохранения, доступы, пакеты. У каждого устройства — свой клиент
function server(packs) {
  const db = { users: {}, saves: {}, ent: {}, code: '123456', down: false, n: 0, downloads: 0 };
  const net = () => { if (db.down) throw new Error('Failed to fetch'); };
  const client = dev => {
    const me = () => db.users[dev.uid];
    const signed = u => { dev.uid = u.id; return { data: { user: u, session: { user: u } }, error: null }; };
    return {
      auth: {
        getSession: async () => ({ data: { session: me() ? { user: me() } : null } }),
        signInAnonymously: async () => { net(); const u = { id: 'u' + (++db.n), is_anonymous: true }; db.users[u.id] = u; return signed(u); },
        updateUser: async ({ email }) => { net(); if (Object.values(db.users).some(u => u.email === email)) return { error: { code: 'email_exists' } }; dev.want = email; return { error: null }; },
        signInWithOtp: async ({ email }) => { net(); dev.want = email; return { error: null }; },
        verifyOtp: async ({ email, token, type }) => {
          net(); if (token !== db.code || email !== dev.want) return { data: {}, error: { code: 'otp_expired' } };
          if (type === 'email_change') { me().email = email; me().is_anonymous = false; return signed(Object.assign({}, me())); }
          return signed(Object.values(db.users).find(u => u.email === email));
        },
        signOut: async () => { dev.uid = null; return { error: null }; }
      },
      rpc: async f => { net(); if (f === 'delete_me') { delete db.saves[dev.uid]; delete db.ent[dev.uid]; delete db.users[dev.uid]; } return { error: null }; },
      from: t => t === 'entitlements'
        ? { select: () => ({ eq: async () => { net(); return { data: (db.ent[dev.uid] || []).map(product => ({ product })), error: null }; } }) }
        : { select: () => ({ eq: (k, v) => ({ maybeSingle: async () => { net(); return { data: db.saves[v] ? { data: db.saves[v] } : null, error: null }; } }) }),
            upsert: async r => { net(); db.saves[r.user_id] = JSON.parse(JSON.stringify(r.data)); return { error: null }; },
            delete: () => ({ eq: async (k, v) => { delete db.saves[v]; return { error: null }; } }) },
      storage: { from: () => ({ download: async f => { net(); const s = f.split('.')[0], e = db.ent[dev.uid] || [];
        if (!e.includes(s) && !e.includes('all')) return { data: null, error: { message: 'Object not found' } };
        db.downloads++; return { data: { text: async () => packs[s] }, error: null }; } }) }
    };
  };
  return { db, client };
}

const errs = [];
async function open(html, srv, dev) {
  const store = dev.store;
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://x.test/', beforeParse(w) {
    Object.defineProperty(w.navigator, 'userAgent', { value: 'TestBrowser' }); // иначе облако в тестах выключено
    w.__sb = srv.client(dev); w.console.log = () => {}; w.fetch = () => Promise.reject(new Error('no net'));
    Object.defineProperty(w, 'localStorage', { value: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } }); } });
  const w = dom.window, d = w.document; w.addEventListener('error', e => errs.push(e.message));
  const $ = id => d.getElementById(id), out = () => $('out').textContent, inp = $('in');
  const settle = async () => { let k = 0, last = -1; for (let i = 0; i < 200 && k < 9; i++) { inp.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'x', bubbles: true })); await wait(120); const L = out().length; k = L === last && L > 0 ? k + 1 : 0; /* пустой экран — терминал перезагружается, ждём */ last = L; } };
  const cmd = async v => { const b = out(); inp.value = v; $('f').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await settle(); const a = out(); return a.startsWith(b) ? a.slice(b.length) : a; };
  d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'a', bubbles: true })); await wait(6500); await settle();
  return { cmd, out, ch: () => $('chnum').textContent, lv: () => $('lvlnum').textContent, prompt: () => $('prompt').textContent, buttons: () => [...$('dyn').querySelectorAll('button')].map(b => b.textContent), save: () => JSON.parse(store['scp-term'] || 'null'), close: () => w.close() };
}
const PAST = { 1: 'release', 2: 'expose', 3: 'foundation' };
const sv = o => JSON.stringify(Object.assign({ v: 2, t: 5, name: 'Лев', ch: 1, past: {}, level: 1, seen: 1, choice: false, ending: null, secret: false, flags: {}, found: [] }, o));

async function database() {
  const { PGlite } = await import('@electric-sql/pglite');
  const db = new PGlite();
  // то, что в Supabase уже есть
  await db.exec(`create role anon; create role authenticated; create schema auth; create schema storage;
    create table auth.users (id uuid primary key default gen_random_uuid(), email text, is_anonymous boolean default false, created_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
    create table storage.buckets (id text primary key, name text, public boolean);
    create table storage.objects (id serial, bucket_id text, name text); alter table storage.objects enable row level security;
    grant usage on schema auth, storage, public to anon, authenticated; grant execute on function auth.uid() to anon, authenticated; grant select, insert on storage.objects to authenticated, anon;
    alter default privileges in schema public grant all on tables to anon, authenticated; alter default privileges in schema public grant execute on functions to anon, authenticated;`);
  const mig = f => fs.readFileSync(path.join(ROOT, 'supabase/migrations', f), 'utf8');
  await db.exec(mig('0001_saves.sql')); await db.exec(mig('0002_access.sql'));
  let again = true; try { await db.exec(mig('0002_access.sql')); } catch (e) { again = false; }
  ck('база: миграция выполняется и повторяется без ошибок', again);
  await db.exec(`insert into storage.objects (bucket_id, name) values ('packs','s2.abc.json'),('packs','s3.def.json'),('other','s2.abc.json')`);
  const id = {}; for (const m of ['a', 'b', 'c']) id[m] = (await db.query(`insert into auth.users (email) values ('${m}@x.io') returning id`)).rows[0].id;
  const as = async (u, q, role = 'authenticated') => { try { await db.exec(`set role ${role}; select set_config('app.uid', '${u || ''}', false);`); const r = await db.query(q); return r.rows; } catch (e) { return 'ERR'; } finally { await db.exec('reset role'); } };
  const packs = async u => { const r = await as(u, 'select name from storage.objects order by name'); return r === 'ERR' ? r : r.map(x => x.name).join(); };
  await db.query(`select grant_access('A@x.io','s2')`); await db.query(`select grant_access('b@x.io','all')`);
  ck('база: купил сезон 2 — виден только его пакет', await packs(id.a) === 's2.abc.json');
  ck('база: полный допуск — оба пакета', await packs(id.b) === 's2.abc.json,s3.def.json');
  ck('база: без покупки пакеты не видны', await packs(id.c) === '');
  const none = await as('', 'select name from storage.objects', 'anon');
  ck('база: гость без аккаунта пакетов не видит', none === 'ERR' || none.length === 0);
  ck('база: чужие доступы не видны', (await as(id.c, 'select * from entitlements')).length === 0 && (await as(id.a, 'select * from entitlements')).length === 1);
  ck('база: игрок не может выдать доступ себе', await as(id.c, `insert into entitlements (user_id, product) values ('${id.c}','all')`) === 'ERR'
    && await as(id.c, `select grant_access('c@x.io','all')`) === 'ERR' && await as(id.a, `update entitlements set product='all'`) === 'ERR');
  ck('база: игрок не может вызвать отзыв и очистку', await as(id.c, `select revoke_access('b@x.io')`) === 'ERR' && await as(id.c, 'select clean_empty_users()') === 'ERR');
  await as(id.a, `insert into saves (user_id, data) values ('${id.a}','{}')`);
  ck('база: чужое сохранение не прочитать и не записать', (await as(id.c, 'select * from saves')).length === 0 && await as(id.c, `insert into saves (user_id, data) values ('${id.b}','{}')`) === 'ERR');
  await db.query(`select revoke_access('b@x.io')`); ck('база: после отзыва пакеты закрыты', await packs(id.b) === '');
  await as(id.a, 'select delete_me()');
  const left = async t => (await db.query(`select count(*)::int n from ${t}`)).rows[0].n;
  ck('база: «стереть» удаляет аккаунт, сохранение и доступы только этого игрока', await left('auth.users') === 2 && await left('saves') === 0 && await left('entitlements') === 1);
  await db.exec(`insert into auth.users (is_anonymous, created_at) values (true, now() - interval '40 days'), (true, now())`);
  await db.query('select clean_empty_users()'); ck('база: очищаются только старые пустые анонимные аккаунты', await left('auth.users') === 3);
}

(async () => {
  const split = await import('../tools/split.mjs');
  const src = await split.loadSources(1), { base, packs, gate } = split.split(src);

  // ── деление ──
  const open_ = split.toSource(base);
  const paidText = []; const leaves = o => Object.values(o).forEach(v => typeof v === 'string' ? v.length > 40 && paidText.push(v) : v && typeof v === 'object' && !(v instanceof RegExp) && leaves(v));
  ['s2', 's3'].forEach(s => leaves(JSON.parse(packs[s])));
  const SAME = /^(No decision is required right now|Решения сейчас не требуется|<span class="al">(Задание провалено|Task failed))/; // служебные фразы, общие для всех глав
  const leaked = paidText.filter(t => open_.includes(JSON.stringify(t)) && !/^<span class="dim">\[/.test(t) && !SAME.test(t));
  ck('открытая сборка: ни одной строки глав 4–9 (' + paidText.length + ' проверено)' + (leaked.length ? ' — ' + leaked.map(t => t.slice(0, 70)).join(' | ') : ''), paidText.length > 1500 && !leaked.length);
  ck('открытая сборка: главы 1–3 на месте', [2, 3].every(n => base.D.ch[n] && base.ru.ch[n]) && ![4, 5, 6, 7, 8, 9].some(n => base.D.ch[n] || base.ru.ch[n] || base.en.ch[n]));
  const revive = (k, v) => v && v.$re ? new RegExp(v.$re[0], v.$re[1]) : v;
  const whole = k => { const o = base[k === 'D' ? 'D' : k], a = JSON.parse(packs.s2, revive)[k], b = JSON.parse(packs.s3, revive)[k]; const r = Object.assign({}, o, { net: a.net, mem079: a.mem079 }); ['ch', 'files', 'dialogs'].forEach(x => { r[x] = Object.assign({}, o[x], a[x], b[x]); }); delete r.gate; delete r.total; return r; };
  ck('открытая часть + пакеты = вся игра, ничего не потеряно', ['D', 'en', 'ru'].every(k => same(whole(k), src[k])));

  // ── личные номера ──
  const P = await import('../src/core/personal.js');
  const base0 = P.tailsFor(0); const uniq = new Set(); let bad = 0;
  for (let s = 1; s < 400; s++) { const t = P.tailsFor(s); uniq.add(t.join()); if (t.some(x => !/^\d\d$/.test(x) || x === '03' || x === '30')) bad++; }
  ck('личные номера: у разных игроков разные', uniq.size > 390 && !bad);
  const all = split.toJSON(src), clash = [];
  P.NUMBERS.forEach(x => { for (let i = 20; i < 100; i++) { const n = x.pre + i; if (i !== 30 && n !== x.base && new RegExp('(?<!\\d)' + n + '(?!\\d)').test(all)) clash.push(n); } });
  ck('личные номера не совпадают с другими числами игры' + (clash.length ? ' — ' + clash : ''), !clash.length);
  const c1 = await split.loadSources(2), t1 = P.tailsFor(77); P.rewrite(c1, base0, t1);
  const txt = split.toJSON(c1);
  ck('личные номера: старых в текстах и кодах не осталось', !/(?<!\d)(4471|1717|4107)(?!\d)/.test(txt.replace(/"order4107"/g, '')) && !txt.includes('4l07') && c1.D.ch[4].codes[3].test('44' + t1[0]) && c1.D.ch[6].codes[5].test('а17' + t1[1]) && c1.D.ch[8].codes[3].test('41' + t1[2]));
  ck('личные номера: имена флагов не меняются', c1.D.ch[8].codeNeed[3] === 'order4107');
  P.rewrite(c1, t1, base0); ck('личные номера: возврат к исходным', same(Object.assign({}, c1.D, { url: 0 }), Object.assign({}, src.D, { url: 0 })) && same(c1.ru, src.ru) && same(c1.en, src.en));

  // ── страницы ──
  const { buildPages } = await import('../tools/pages.mjs'); const tmp = fs.mkdtempSync('/tmp/pages-');
  const site = await buildPages(tmp), names = fs.readdirSync(tmp);
  const own = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/pages/owner.json'), 'utf8'));
  ck('страницы: авторы есть всегда, условия — только с данными продавца', names.includes('authors.html') && names.includes('authors.ru.html') && names.includes('privacy.html') === !!(own.name && own.email) && site.ready === !!(own.name && own.email));
  await buildPages(tmp, { draft: true }); const html_ = fs.readdirSync(tmp).map(f => fs.readFileSync(path.join(tmp, f), 'utf8'));
  ck('страницы: 4 страницы на двух языках, без пустых подстановок, ссылки целы', html_.length === 8 && html_.every(h => !/\{\w+\}|undefined/.test(h) && [...h.matchAll(/href="([\w.]+\.html)"/g)].every(m => fs.existsSync(path.join(tmp, m[1])))));
  const need = src.D.order.filter(k => !src.D.files[k].orig && (src.D.files[k].authors || []).length);
  const au = fs.readFileSync(path.join(tmp, 'authors.html'), 'utf8'); ck('страницы: указан каждый автор (' + need.length + ' статей)', need.every(k => src.D.files[k].authors.every(a => au.includes(a.replace(/&/g, '&amp;')))));

  await database();

  // ── игра с «сервером» ──
  const { html } = await gatedHtml(split, base);
  const srv = server(packs), db = srv.db;

  // новый игрок → конец главы 3 → закрыто → вход → доступ → глава 4
  const phone = { store: { 'scp-lang': 'ru', 'scp-term': sv({ ch: 3, past: { 1: 'release', 2: 'expose' }, level: 5, seen: 5, choice: true, ending: 'foundation', seed: 77 }) } };
  let g = await open(html, srv, phone), o;
  ck('анонимный аккаунт создаётся один', db.n === 1);
  o = await g.cmd('глава 4'); ck('глава 4 без доступа закрыта', o.includes('Главы 4–6 закрыты') && g.ch() === '3' && g.save().ch === 3);
  o = await g.cmd('аккаунт'); ck('аккаунт: без почты, открыты 1–3', o.includes('без почты') && o.includes('Открытые главы: 1–3.'));
  o = await g.cmd('вход'); ck('вход спрашивает почту', o.includes('Введите адрес почты') && g.prompt().includes('почта'));
  o = await g.cmd('не почта'); ck('неверный адрес не отправляется', o.includes('не похоже на адрес'));
  o = await g.cmd('Lev@Mail.com'); ck('код отправлен', o.includes('Код отправлен на lev@mail.com') && g.buttons().includes('ещё'));
  o = await g.cmd('12'); ck('не 6 цифр — подсказка', o.includes('Нужны 6 цифр'));
  o = await g.cmd('000000'); ck('неверный код', o.includes('Код не подошёл') && g.prompt().includes('код'));
  o = await g.cmd('123 456'); ck('верный код: вход, прогресс на месте, id тот же', o.includes('глава 3') && db.users.u1.email === 'lev@mail.com' && db.n === 1);
  await wait(2500); ck('прогресс ушёл в аккаунт', db.saves.u1 && db.saves.u1.ch === 3);
  o = await g.cmd('вход'); ck('повторный вход не нужен', o.includes('Вы уже вошли'));
  db.ent.u1 = ['s2'];
  o = await g.cmd('глава 4'); ck('доступ есть — глава 4 открылась', g.ch() === '4' && o.includes('Загрузка главы 4') && db.downloads === 1);
  await g.cmd('допуск 1703'); o = await g.cmd('допуск 4471'); ck('чужой код из интернета не подходит', o.includes('НЕВЕРНЫЙ КОД') && g.lv() === '2');
  o = await g.cmd('поиск учётная'); ck('в архиве — личный номер игрока', o.includes('44' + t1[0]) && !o.includes('4471'));
  o = await g.cmd('допуск 44' + t1[0]); ck('личный код подходит', g.lv() === '3');
  await wait(2500); g.close();

  // тот же браузер без сети: купленные главы открываются из копии
  db.down = true; g = await open(html, srv, phone);
  ck('без сети купленная глава открывается', g.ch() === '4' && g.lv() === '3'); g.close(); db.down = false;

  // возврат денег: доступ отозван, прогресс не теряется
  db.ent.u1 = []; g = await open(html, srv, phone);
  ck('после отзыва глава закрыта, прогресс цел', g.out().includes('Главы 4–6 закрыты') && g.out().includes('Ваш прогресс в главе 4 сохранён') && !phone.store['scp-pack-s2']);
  await g.cmd('журнал'); await wait(2500);
  ck('ожидание доступа не портит сохранение', g.save().ch === 4 && g.save().level === 3 && db.saves.u1.ch === 4);
  db.ent.u1 = ['all']; o = await g.cmd('глава 4'); ck('доступ вернулся — игра с того же места', g.ch() === '4' && g.lv() === '3' && o.includes('Сессия восстановлена: Лев, глава 4, допуск 3')); g.close();

  // новое устройство: вход до ввода имени, прогресс и глава из облака
  const pc = { store: { 'scp-lang': 'ru' } }; g = await open(html, srv, pc);
  ck('на новом устройстве есть кнопка входа', g.buttons().includes('вход'));
  await g.cmd('вход'); await g.cmd('lev@mail.com'); o = await g.cmd('123456');
  ck('новое устройство: прогресс из облака', g.ch() === '4' && g.lv() === '3' && g.save().seed === 77 && o.includes('загружено из центрального архива'));

  // выход и удаление
  o = await g.cmd('выйти'); ck('выход стирает прогресс и главы с устройства, облако цело', o.includes('Вы вышли из аккаунта') && !pc.store['scp-term'] && !pc.store['scp-pack-s2'] && db.saves.u1.ch === 4);
  await g.cmd('Гость'); ck('после выхода — новая игра со своими номерами', g.ch() === '1' && g.save().name === 'Гость' && g.save().seed > 0);
  await g.cmd('вход'); await g.cmd('lev@mail.com'); await g.cmd('123456'); ck('вход вернул прогресс поверх новой игры', g.ch() === '4' && db.saves.u1.ch === 4);
  o = await g.cmd('стереть'); ck('удаление просит подтверждения', o.includes('навсегда') && !!db.users.u1);
  await g.cmd('кто'); o = await g.cmd('стереть'); ck('другая команда отменяет удаление', o.includes('ещё раз') && !!db.users.u1);
  o = await g.cmd('стереть'); ck('аккаунт удалён', o.includes('Аккаунт и все данные удалены') && !db.users.u1 && !db.saves.u1 && !pc.store['scp-term']); g.close();

  // сеть есть, но сервер не ответил на загрузку пакета
  db.users.u9 = { id: 'u9', email: 'x@y.zz' }; db.ent.u9 = ['s3'];
  const tab = { uid: 'u9', store: { 'scp-lang': 'en', 'scp-term': sv({ ch: 7, past: Object.assign({ 4: 'remind', 5: 'committee', 6: 'keepself' }, PAST) }) } };
  g = await open(html, srv, tab); ck('сезон 3 (EN) открывается отдельно от сезона 2', g.ch() === '7' && g.out().includes('Session restored')); 
  o = await g.cmd('account'); ck('EN: аккаунт показывает почту и главы', o.includes('x@y.zz') && o.includes('Unlocked chapters: 1–3, 7–9.')); g.close();

  ck('без ошибок JS' + (errs.length ? ' — ' + errs[0] : ''), !errs.length);
  console.log(R.join('\n')); process.exit(0);
})().catch(e => { console.log(R.join('\n')); console.error(e); process.exit(1); });
