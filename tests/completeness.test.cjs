// Полнота сезонов: каждая глава не меньше планки по объёму и содержанию,
// и всё, что обещают библии сезонов, действительно есть в игре.
// Если тест падает — глава не готова, даже если её можно пройти.
const path = require('path');
const esbuild = require('esbuild');

const R = []; const ck = (n, o) => R.push((o ? 'OK   ' : 'FAIL ') + n);

function load(entry) {
  const code = esbuild.buildSync({
    stdin: { contents: entry, resolveDir: path.resolve(__dirname, '..') },
    bundle: true, format: 'cjs', platform: 'node', write: false
  }).outputFiles[0].text;
  const m = { exports: {} }; new Function('module', 'exports', 'require', code)(m, m.exports, require); return m.exports;
}
const M = load("export { default as D } from './src/data/story.js'; export { default as ru } from './src/lang/ru.js'; export { default as en } from './src/lang/en.js';");
const { D, ru, en } = M;
const fs = require('fs');
const commandsSrc = fs.readFileSync(path.resolve(__dirname, '../src/game/commands.js'), 'utf8');

const words = o => { let n = 0; const walk = v => { if (typeof v === 'string') n += v.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; else if (v && typeof v === 'object') Object.values(v).forEach(walk); }; walk(o); return n; };

// ── планка для глав 2–9 (по главам 2–3, которые игроки уже оценили) ──
const MIN_WORDS = 1750;      // текст главы + её допросы и задания, русская версия (главы 2–3 сезона 1 ≈ 1 800); сезон целиком — не меньше сюжета сезона 1 (проверка выше)
const MIN_ACTIVITIES = 4;    // допросов и заданий (без доклада)
const MIN_LEVELS = 3;        // ступеней допуска внутри главы
const EN_RATIO = 0.8;        // английская версия не короче 80% русской

const chDialogs = n => Object.keys(D.dialogs).filter(id => (D.dialogs[id].ch || 1) === n && D.dialogs[id].only);
// сюжет сезона 1: глава 1 (сюжетные тексты верхнего уровня и её допросы) + главы 2–3.
// Досье SCP и интерфейс не считаются: они общие для всех сезонов.
const CH1_KEYS = ['events', 'hints', 'endings', 'goals', 'mail', 'log', 'archive', 'results', 'secret', 'brief'];
const chWords = (L, n) => n === 1
  ? CH1_KEYS.reduce((s, k) => s + words(L[k] || {}), 0) + Object.keys(D.dialogs).filter(id => (D.dialogs[id].ch || 1) === 1).reduce((s, id) => s + words(L.dialogs[id] || {}), 0)
  : words(L.ch[n]) + Object.keys(D.dialogs).filter(id => (D.dialogs[id].ch || 1) === n && D.dialogs[id].only).reduce((s, id) => s + words(L.dialogs[id] || {}), 0);
const season = (L, a, b) => { let t = 0; for (let n = a; n <= b; n++) t += chWords(L, n); return t; };
const S1 = season(ru, 1, 3);
ck(`сезон 2 по объёму сюжета не меньше сезона 1: ${season(ru, 4, 6)} ≥ ${S1}`, season(ru, 4, 6) >= S1);
ck(`сезон 3 по объёму сюжета не меньше сезона 1: ${season(ru, 7, 9)} ≥ ${S1}`, season(ru, 7, 9) >= S1);
// библия сезона 3: глава 7 по-своему встречает каждую концовку сезона 2 (помощник Нейман)
const hasPast = (v, k, val) => v && typeof v === 'object' && (Array.isArray(v) ? v.some(x => hasPast(x, k, val)) : ((v.past && [].concat(v.past[k]).includes(val)) || Object.values(v).some(x => hasPast(x, k, val))));
for (const end of ['keepself', 'keephim', 'nobody', 'both']) {
  const dlg = Object.keys(D.dialogs).filter(id => D.dialogs[id].ch === 7 && hasPast(D.dialogs[id], 6, end));
  const txt = hasPast(ru.ch[7], 6, end);
  ck(`гл.7: своя сцена после концовки «${end}» сезона 2`, dlg.length > 0 || txt);
}
// у каждого узла и варианта ответа есть текст на обоих языках (кроме общих узлов памяти 079)
for (const L of [['ru', ru], ['en', en]]) {
  const miss = [];
  for (const [id, d] of Object.entries(D.dialogs)) {
    const t = L[1].dialogs[id]; if (!t) continue;
    for (const k of Object.keys(d.nodes)) if (!(t.nodes || {})[k] && !(d.kind === 'report' && k === 'send') && !(d.memory && D.mem079.nodes[k])) miss.push(id + '.' + k);
    for (const k of Object.keys(d.opts || {})) if (!(t.opts || {})[k] && !(d.memory && D.mem079.opts[k])) miss.push(id + ':' + k);
  }
  ck(`${L[0]}: у всех узлов и ответов допросов есть текст${miss.length ? ' — нет: ' + miss.slice(0, 8).join(', ') : ''}`, !miss.length);
}
// финалы главы 9 помнят выборы глав 7–8 и остановленное испытание
for (const L of [['ru', ru], ['en', en]]) for (const [e, v] of Object.entries(L[1].ch[9].endings)) {
  const ls = v.lines.filter(x => typeof x === 'object');
  const has = (k, val) => ls.some(x => x.past && x.past[k] === val);
  ck(`${L[0]} гл.9 «${e}»: строки на выборы глав 7, 8 и на остановленное испытание`, has(7, 'tell') && has(7, 'hide') && has(8, 'takebook') && has(8, 'givebook') && ls.some(x => x.flag === 'test_stopped'));
}
// подсказки никогда не дают готовый ответ (решение автора Р2): ни «Ответ:», ни готовой команды «допуск <код>» для кода главы
for (const L of [['ru', ru], ['en', en]]) {
  const bad = [];
  for (let n = 1; n <= 9; n++) {
    const C = n === 1 ? L[1] : L[1].ch[n];
    for (const [k, arr] of Object.entries(C.hints || {})) (arr || []).forEach((h, i) => {
      const t = String(h).replace(/<[^>]+>/g, '');
      if (/(^|\s)(Ответы?|Answers?):/.test(t) || /(допуск|clearance)\s+[\wа-яё:-]*\d|(допуск|clearance)\s+(несмотреть|поветрие|лета|свобода|вальд|кларк|кранц|милосердие|дежурный|dontlook|pestilence|lethe|freedom|wald|clark|kranz|mercy|duty)/i.test(t)) bad.push(n + '.' + k + '.' + (i + 1));
    });
  }
  ck(`${L[0]}: подсказки не дают готовых ответов` + (bad.length ? ' — ' + bad.join(', ') : ''), !bad.length);
}
// игрок — сотрудник без указания рода (решение автора Р1): в обращениях к игроку нет мужских форм
{
  const bad = ['Вы выглядите уставшим', 'ТЫ ВЕРНУЛСЯ', 'ТЫ ПОНЯЛ', 'ТЫ ПРИШЁЛ', 'Ты держался', 'Новенький', 'ты пришёл в себя', 'Я сам\'', 'Он придёт', 'Поверь ему', 'Каким я был'];
  const raw = require('fs').readFileSync(require('path').join(__dirname, '../src/lang/ru.js'), 'utf8');
  const found = bad.filter(b => raw.includes(b.replace(/\\'/g, "'")));
  ck('ru: обращения к игроку без рода' + (found.length ? ' — найдено: ' + found.join(', ') : ''), !found.length);
}
for (let n = 2; n <= 9; n++) {
  const ids = chDialogs(n);
  const acts = ids.filter(id => D.dialogs[id].kind !== 'report');
  const wr = words(ru.ch[n]) + ids.reduce((s, id) => s + words(ru.dialogs[id] || {}), 0);
  const we = words(en.ch[n]) + ids.reduce((s, id) => s + words(en.dialogs[id] || {}), 0);
  const c = D.ch[n], levels = c.maxLevel - c.start + 1;
  ck(`гл.${n}: объём ${wr} слов ≥ ${MIN_WORDS}`, wr >= MIN_WORDS);
  ck(`гл.${n}: допросов и заданий ${acts.length} ≥ ${MIN_ACTIVITIES}`, acts.length >= MIN_ACTIVITIES);
  ck(`гл.${n}: ступеней допуска ${levels} ≥ ${MIN_LEVELS}`, levels >= MIN_LEVELS);
  ck(`гл.${n}: английская версия ${we} ≥ ${Math.round(EN_RATIO * 100)}% русской`, we >= wr * EN_RATIO);
  ck(`гл.${n}: у каждого допроса и задания есть тексты на обоих языках`, ids.every(id => ru.dialogs[id] && en.dialogs[id]));
}

// ── обещания библий ──
// сезон 2: механики
ck('сезон 2: команда «сеть» (карта Зон) есть в обоих языках и в движке',
  !!(ru.cmd.net && en.cmd.net && /case 'net'/.test(commandsSrc) && D.net && ru.net && en.net));
const dialogsSrc = fs.readFileSync(path.resolve(__dirname, '../src/game/dialogs.js'), 'utf8');
ck('сезон 2: память 079 на 35 часов (забывает, нужно напомнить слово-ключ)',
  !!(D.mem079 && D.mem079.limit === 35 && D.mem079.nodes.forgot && ru.mem079 && en.mem079 && /memLost\(\)/.test(dialogsSrc)));
for (let n = 4; n <= 9; n++) ck(`гл.${n}: есть разговор с 079, который помнит игрока ограниченное время`, Object.values(D.dialogs).some(d => d.memory && d.ch === n));
// сезон 2, глава 6: отсчёт до 03:41
ck('гл.6: отсчёт до 03:41 (давление времени)', !!(D.ch[6].clock && ru.ch[6].clock && en.ch[6].clock));
// сезон 3, глава 8: бумажный архив — сканы с ошибками распознавания
ck('гл.8: сканы бумажного архива с ошибками распознавания', !!(ru.ch[8].scans && en.ch[8].scans && Object.keys(ru.ch[8].scans).length >= 4));
// сезон 3, глава 9: разговор с O5-██ с развилками, 079 вставляет реплики
const o5 = D.dialogs.intO5;
ck('гл.9: разговор с O5-██ — не меньше 8 узлов и с условными ветками', !!o5 && Object.keys(o5.nodes).length >= 8 && Object.values(o5.opts).some(o => o.need || o.not));
const prLines = t => Object.values((t && t.nodes) || {}).flat().filter(x => String(x).includes('class="pr"')).length;
ck('гл.9: 079 вставляет реплики в разговор с O5 (≥3, оба языка)', prLines(ru.dialogs.intO5) >= 3 && prLines(en.dialogs.intO5) >= 3);

console.log(R.join('\n'));
