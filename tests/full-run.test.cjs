const { pageHtml } = require('./harness.cjs');
const { JSDOM } = require('jsdom'); const fs = require('fs');

// внешние скрипты (data.js, lang/*.js) встраиваются в страницу: jsdom сам их не загружает
const html = pageHtml();
const LANG0 = process.env.LANG0 || 'ru';
const store = {};
function mkdom(audio) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://x.test/',
    beforeParse(win) {
      Object.defineProperty(win, 'localStorage', { value: { getItem: k => store[k] ?? null, setItem: (k, v) => store[k] = String(v), removeItem: k => delete store[k] } });
      if (audio) { const P = () => new Proxy(function () {}, { get: (t, k) => k === 'length' ? 100 : k === 'sampleRate' ? 44100 : k === 'currentTime' ? 0 : k === 'state' ? 'running' : k === 'getChannelData' ? () => new Float32Array(4000).fill(.1) : k === 'then' ? undefined : P(), apply: () => P(), construct: () => P() });
        win.AudioContext = function () { return { ...P(), createGain: () => P(), createBufferSource: () => P(), currentTime: 0, state: 'running', destination: P(), decodeAudioData: () => Promise.resolve({ getChannelData: () => new Float32Array(4000).fill(.1), sampleRate: 44100, length: 4000 }) }; };
        win.fetch = () => Promise.resolve({ arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)) }); }
    } });
  return dom;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function scenario(audio) {
  store['scp-lang'] = LANG0;
  const dom = mkdom(audio), w = dom.window, d = w.document, errs = [];
  w.addEventListener('error', e => errs.push(e.message));
  const out = () => d.getElementById('out').textContent;
  const inp = d.getElementById('in');
  const key = k => inp.dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true }));
  const send = v => { key('Enter'); inp.value = v; d.getElementById('f').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); };
  const has = (s) => out().includes(s);
  const R = []; const check = (name, ok) => R.push((ok ? 'OK   ' : 'FAIL ') + name);
  send('помощь'); await wait(200); check('в режиме ожидания команды не выполняются', !has('Доступные команды'));
  d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'a', bubbles: true })); await wait(7000); check('[аудит 1] клавиша без клика по полю будит терминал', has('Якоря Скрэнтона') && has('Введите ваше имя'));
  check('бар самопроверки дошёл до 100%', has('100%'));
  send('<b>Влад</b>'); send('помощь'); await wait(300); check('команда во время входа не теряется', inp.value === 'помощь');
  await wait(4000); check('вход и HTML в имени экранирован', has('Добро пожаловать, <b>Влад</b>') && !d.querySelector('#out b'));
  check('шапка: допуск 1', d.getElementById('lvlnum').textContent === '1');
  inp.value = ''; send('помощь'); await wait(4000); check('помощь', has('Доступные команды'));
  send('список'); await wait(9000); check('список', has('SCP-682') && has('допуск 3') && !has('SCP-3000') && out().indexOf('SCP-096') < out().indexOf('SCP-682'));

  // ── проверки по пунктам аудита ──
  send('открыть constructor'); await wait(1500); check('[аудит 13] «открыть constructor» — не найден, без сбоя', has('SCP-constructor не найден'));
  send('открыть __proto__'); await wait(1500); check('[аудит 13] «__proto__» — не найден', has('SCP-__proto__ не найден'));
  send('журнал'); await wait(150); send('помощь'); await wait(400);
  const tail = [...d.querySelectorAll('#out p')].slice(-12).map(p => p.textContent).join('|');
  check('[аудит 4] после пропуска новая команда печатается обычным темпом', tail.includes('Доступные команды') && !tail.includes('Любая клавиша во время вывода') && tail.includes('Кто-то запросил фото 096'));
  await wait(4000);
  send('кто'); await wait(1500); check('кто', has('Класс персонала'));
  send('xyz'); await wait(1500); check('неизвестная команда', has('Неизвестная команда: xyz'));
  send('открыть 777'); await wait(1500); check('несуществующий объект', has('SCP-777 не найден'));
  send('682'); await wait(1500); check('682 без допуска — отказ', has('требуется допуск уровня 3'));
  send('почта'); await wait(1500); check('почта без допуска — отказ', has('Почта доступна с уровня'));
  send('допуск'); await wait(1000); check('допуск без кода', has('Укажите код'));
  send('допуск 000'); await wait(2000); check('неверный код', has('НЕВЕРНЫЙ КОД'));
  send('SCP-173'); await wait(5000); check('досье 173 через SCP-173', has('Приложение 173-Д') && has('100%'));
  check('вымарано на допуске 1', d.querySelectorAll('#out .red').length > 0);
  send('журнал'); await wait(3000); check('журнал', has('173-Д-412'));
  send('допуск 412'); await wait(4000); check('допуск 2', d.getElementById('lvlnum').textContent === '2' && has('Новое письмо'));
  send('почта'); await wait(5000); check('почта на допуске 2', has('держи в голове правило номер один'));
  send('096'); key('x'); await wait(3500); check('досье 096 + пропуск клавишей', has('Правило\u00a0№1: НЕ СМОТРЕТЬ'));
  send('допуск 412'); await wait(150); send('очистить'); await wait(3000);
  check('[аудит 5] «очистить» во время проверки кода не теряет допуск', d.getElementById('lvlnum').textContent === '2');
  send('допуск НикогдаНеСмотреть'); await wait(14000); check('[аудит 8] допуск 3 вариантом «никогда не смотреть», регистр не важен, и тревога', d.getElementById('lvlnum').textContent === '3' && has('НАРУШЕНИЕ УСЛОВИЙ') && has('ДОКТОР ЗНАЕТ ИМЯ БОЛЕЗНИ'));
  check('тревога снята после голоса 079', !d.body.classList.contains('breach') && has('Тревога снята'));
  send('682'); await wait(5000); check('682 открывается на допуске 3', has('соляной кислотой'));
  send('допуск 1'); await wait(2500); check('неверный код уровня 4', has('НЕВЕРНЫЙ КОД') && d.getElementById('lvlnum').textContent === '3');
  key('ArrowUp'); check('история ↑', inp.value === 'допуск 1'); inp.value = '';
  send('журнал'); await wait(100); send('очистить'); await wait(1500); check('очистить посреди вывода (после допечатки)', out().length < 40);
  check('сессия сохранена', JSON.parse(store['scp-term']).level === 3);
  send('выход'); await wait(1500); check('«выход» ничего не стирает и называет «сброс»', has('Выходить не нужно') && !!store['scp-term']);
  send('сброс'); await wait(1500); check('сброс просит подтверждения, прогресс цел', has('Сброс сотрёт весь прогресс') && !!store['scp-term']);
  send('сброс'); await wait(7000); check('сброс → перезагрузка, снова вход', has('Введите ваше имя') && !d.body.classList.contains('breach'));
  check('сессия удалена', !store['scp-term']);
  key('ArrowUp'); check('[аудит 19] история очищена после выхода', inp.value === ''); inp.value = '';
  send('Тест'); await wait(4000); send('допуск 412'); await wait(3500);
  // повторное открытие страницы с сохранённой сессией
  const d2 = mkdom(audio), w2 = d2.window, e2 = []; w2.addEventListener('error', e => e2.push(e.message));
  await wait(100); d2.window.document.getElementById('in').dispatchEvent(new w2.KeyboardEvent('keydown', { key: 'a', bubbles: true }));
  await wait(7500); check('восстановление сессии после перезагрузки', d2.window.document.getElementById('out').textContent.includes('Сессия восстановлена: Тест, глава 1, допуск 2'));
  errs.push(...e2);
  for (const bad of ['{"name":123,"level":1}', '{"name":"Х","level":"1"}', '{"name":"<img src=x>","level":"<b>9</b>"}', 'не json']) {
    store['scp-term'] = bad; store['scp-lang'] = 'ru'; const d3 = mkdom(audio), w3 = d3.window, e3 = []; w3.addEventListener('error', e => e3.push(e.message));
    await wait(50); w3.document.body.dispatchEvent(new w3.KeyboardEvent('keydown', { key: 'a', bubbles: true })); await wait(7000);
    const t3 = w3.document.getElementById('out').textContent;
    check('[аудит 6] испорченная сессия ' + bad.slice(0, 22) + ' — терминал не виснет', (t3.includes('Введите ваше имя') || t3.includes('Сессия восстановлена')) && !e3.length && !w3.document.querySelector('#out img, #out b'));
    w3.close();
  }
  delete store['scp-term'];
  // кнопки
  d.getElementById('snd').click(); check('кнопка звука', d.getElementById('snd').textContent === 'звук: выкл'); d.getElementById('snd').click();
  d.getElementById('amb').click(); check('кнопка фона', d.getElementById('amb').textContent === 'фон: выкл'); d.getElementById('amb').click();
  d.querySelector('#dyn button[data-run="список"]').click(); await wait(9000); check('быстрая кнопка «список»', out().includes('База объектов'));
  // ── языки ──
  check('язык: русский интерфейс', d.documentElement.lang === 'ru' && d.getElementById('t-emp').textContent === 'Сотрудник' && d.getElementById('lng').textContent === 'EN');
  check('подвал: авторы из data.js', d.getElementById('t-foot').innerHTML.includes('лицензии') && d.getElementById('t-foot').innerHTML.includes('CC BY-SA 3.0'));
  send('lang en'); await wait(1500); check('команда «lang en»: интерфейс английский', has('Interface language: English') && d.documentElement.lang === 'en' && d.getElementById('t-emp').textContent === 'Employee' && store['scp-lang'] === 'en');
  check('быстрые кнопки на английском', !!d.querySelector('#dyn button[data-run="list"]') && d.getElementById('snd').textContent === 'sound: on');
  send('list'); await wait(9000); check('list на английском', has('Site-19 object database') && has('Hard-to-Destroy Reptile'));
  send('открыть 173'); await wait(5000); check('русская команда в английском интерфейсе', has('Addendum 173-D'));
  send('язык ru'); await wait(1500); check('«язык ru» возвращает русский', has('Язык интерфейса: русский') && d.getElementById('t-emp').textContent === 'Сотрудник');
  d.getElementById('lng').click(); await wait(1500); check('кнопка EN переключает язык', d.documentElement.lang === 'en' && has('Interface language: English'));
  send('lang de'); await wait(1200); check('неизвестный язык — подсказка', has('Available languages'));
  d.getElementById('lng').click(); await wait(800);
  console.log((audio ? '— со звуком —' : '— без звука —') + '\n' + R.join('\n') + '\nошибки JS: ' + JSON.stringify(errs));
  Object.keys(store).forEach(k => delete store[k]);
}
(async () => { await scenario(false); await scenario(true); process.exit(0); })();
