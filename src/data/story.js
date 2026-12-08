// Общие данные для всех языков: уровни доступа к досье, авторы оригиналов, коды без языка.
// Авторы сверены с блоком лицензии на странице каждой статьи SCP Wiki (декабрь 2026).
export default {
  // порядок в «списке» задаётся этим массивом (ключи объекта браузер сортирует как числа: 096 ушёл бы в конец)
  order: ['173', '096', '008', '999', '914', '500', '049', '106', '035', '087', '682', '939', '3008', '079', '055', '1471', '3000',
    // глава 2
    'neumann', '1730', 'lethe',
    // глава 3
    'staff', '105', '076', 'insurgency', 'hand',
    // открытый архив (вне сюжета главы)
    '053', '066', '093', '343', '426', '457', '662', '1000', '2316', '5000'],
  files: {
    '173':  { min: 1, authors: ['Moto42'] },
    '096':  { min: 1, authors: ['Dr Dan'] },
    '008':  { min: 1, authors: [] }, // в статье: Unknown Author
    '999':  { min: 1, authors: ['ProfSnider'] },
    '914':  { min: 1, authors: ['Dr Gears'] },
    '500':  { min: 1, authors: ['snorlison'] },
    '049':  { min: 2, authors: ['Gabriel Jade', 'djkaktus'] },
    '106':  { min: 2, authors: ['Dr Gears'] },
    '035':  { min: 2, authors: ['Kain Pathos Crow'] },
    '087':  { min: 2, authors: ['Zaeyde'] },
    '682':  { min: 3, authors: ['Dr Gears'] },
    '939':  { min: 3, authors: ['Adam Smascher', 'EchoFourDelta'] },
    '3008': { min: 3, authors: ['Mortos'] },
    '079':  { min: 4, authors: [] }, // в статье: Unknown author
    '055':  { min: 4, authors: ['qntm', 'CptBellman'] },
    '1471': { min: 4, authors: ['LurkD'] },
    '3000': { min: 2, authors: ['A Random Day', 'djkaktus', 'Joreth'], hidden: true }, // открывается ключом, в «списке» не виден
    // глава 2 «Пробел в памяти»
    'neumann':    { min: 2, ch: 2, orig: true, alias: ['нейман', 'neumann', '4471'] },
    '1730':       { min: 3, ch: 2, authors: ['djkaktus'] },
    'lethe':      { min: 4, ch: 2, orig: true, alias: ['лета', 'lethe', 'приказ', 'order', 'l19', 'l-19'] },
    // глава 3 «Хаос изнутри»
    'staff':      { min: 3, ch: 3, orig: true, alias: ['персонал', 'staff', 'сотрудники', 'подозреваемые', 'suspects'] },
    '105':        { min: 3, ch: 3, authors: ['thedeadlymoose', 'Dantensen', 'DrClef'] },
    '076':        { min: 4, ch: 3, authors: ['Kain Pathos Crow', 'DrClef'] },
    'insurgency': { min: 3, ch: 3, url: 'https://scp-wiki.wikidot.com/chaos-insurgency-hub', alias: ['повстанцы', 'хаос', 'пх', 'insurgency', 'ci', 'chaos'] },
    'hand':       { min: 4, ch: 3, url: 'https://scp-wiki.wikidot.com/serpent-s-hand-hub', alias: ['длань', 'дланьзмея', 'змея', 'hand', 'serpentshand', 'serpent'] },
    // открытый архив: доступен с уровня 1, часть фрагментов раскрывается с ростом допуска
    '053':  { min: 1, authors: ['Dr Gears'], archive: true },
    '066':  { min: 1, authors: ['Akumeoy'], archive: true }, // переписал Akumeoy, исходный автор неизвестен
    '093':  { min: 1, authors: ['NekoChris'], archive: true }, // переписал NekoChris, исходный автор неизвестен
    '343':  { min: 1, authors: [], archive: true },
    '426':  { min: 1, authors: ['Flah'], archive: true },
    '457':  { min: 1, authors: ['agatharights'], archive: true },
    '662':  { min: 1, authors: ['Rick Revelry'], archive: true },
    '1000': { min: 1, authors: ['thedeadlymoose'], archive: true },
    '2316': { min: 1, authors: ['djkaktus'], archive: true },
    '5000': { min: 1, authors: ['Tanhony'], archive: true }
  },
  // коды, одинаковые на всех языках (коды на словах — в файлах языков)
  codes: { 2: /^412$/, 5: /^(1:1|11|1к1|1to1|одинкодному|onetoone)$/ },
  archiveKey: '7491', // ключ к SCP-3000: «74» — в русской копии досье 914, «91» — в английской
  maxLevel: 5,
  choiceByTask: true, // выбор главы 1 открывает принятый доклад (report1)
  choices: ['isolate', 'release'], // финальный выбор главы 1 (главы 2+ — в ch)
  endFx: { release: { alarm: true, long: true }, chaos: { alarm: true, long: true }, hand: { long: true } }, // эффекты концовок

  // ── Допросы и задания смены: структура. Тексты — в lang/*.js → dialogs ──
  // kind: interview | task; obj — номер объекта для «допрос 049»; min — допуск; noAfterEnd — недоступен после финала
  dialogs: {
    int049: { kind: 'interview', obj: '049', min: 2, nodes: {
      start: { opts: ['who', 'dis', 'cure', 'you', 'bye'] }, hub: { opts: ['who', 'dis', 'cure', 'you', 'bye'] },
      who: { opts: ['back'] }, dis: { opts: ['back'], set: 'heard_pestilence' }, cure: { opts: ['back'] }, you: { opts: ['back'], set: 'doctor_machine' },
      bye: { end: 'ok' } },
      opts: { who: { go: 'who' }, dis: { go: 'dis' }, cure: { go: 'cure' }, you: { go: 'you', min: 3 }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int035: { kind: 'interview', obj: '035', min: 2, nodes: {
      start: { opts: ['what', 'help', 'wear', 'bye'] }, hub: { opts: ['what', 'help', 'wear', 'bye'] },
      what: { opts: ['back'] }, help: { opts: ['back'] }, wear: { end: 'fail' }, bye: { end: 'ok' } },
      opts: { what: { go: 'what' }, help: { go: 'help' }, wear: { go: 'wear' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int682: { kind: 'interview', obj: '682', min: 3, nodes: {
      start: { opts: ['hate', 'night', 'machine', 'bye'] }, hub: { opts: ['hate', 'night', 'machine', 'bye'] },
      hate: { opts: ['back'] }, night: { opts: ['back'], set: 'heard_machine' }, machine: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { hate: { go: 'hate' }, night: { go: 'night' }, machine: { go: 'machine', need: 'heard_machine' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int079: { kind: 'interview', obj: '079', ch: 1, only: true, min: 5, noAfterEnd: true, nodes: {
      start: { opts: ['why', 'want', 'k682', 'promise', 'bye'] }, hub: { opts: ['why', 'want', 'k682', 'promise', 'bye'] },
      why: { opts: ['back'] }, want: { opts: ['back'] }, k682: { opts: ['back'] }, promise: { opts: ['back'], set: 'promise079' }, bye: { end: 'ok' } },
      opts: { why: { go: 'why' }, want: { go: 'want' }, k682: { go: 'k682' }, promise: { go: 'promise', not: 'promise079' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    // доклад: три вопроса проверяются вместе (key — правильный вариант на каждый вопрос), без подсказки, какой неверен
    report1: { kind: 'report', ch: 1, only: true, min: 5, onOk: 'choice', key: { start: 'a079', q2: 'b079', q3: 'cnet' }, nodes: {
      start: { opts: ['aDuty', 'aDoc', 'a079', 'aGuard'] }, q2: { opts: ['b682', 'bCI', 'bDuty', 'b079'] }, q3: { opts: ['cnet', 'c682', 'cwipe', 'clevel'] },
      send: { end: 'report' } },
      opts: { aDuty: { go: 'q2' }, aDoc: { go: 'q2' }, a079: { go: 'q2' }, aGuard: { go: 'q2' },
              b682: { go: 'q3' }, bCI: { go: 'q3' }, bDuty: { go: 'q3' }, b079: { go: 'q3' },
              cnet: { go: 'send' }, c682: { go: 'send' }, cwipe: { go: 'send' }, clevel: { go: 'send' } } },
    patrol173: { kind: 'task', min: 1, nodes: {
      start: { opts: ['alone', 'group'] },
      alone: { end: 'fail' }, inside: { opts: ['mop', 'watch'] }, mop: { end: 'fail' },
      dark: { opts: ['run', 'freeze', 'torch'] }, run: { end: 'fail' }, ok: { end: 'ok' } },
      opts: { alone: { go: 'alone' }, group: { go: 'inside' }, mop: { go: 'mop' }, watch: { go: 'dark' }, run: { go: 'run' }, freeze: { go: 'ok' }, torch: { go: 'ok' } } },
    calib914: { kind: 'task', min: 1, nodes: {
      start: { opts: ['read', 'skip'] }, rules: { opts: ['open', 'guard'] }, open: { end: 'fail' }, ok: { end: 'ok' } },
      opts: { read: { go: 'rules' }, skip: { go: 'rules' }, open: { go: 'open' }, guard: { go: 'ok' } } },
    drill682: { kind: 'task', min: 3, nodes: {
      start: { opts: ['lift', 'shelter', 'look'], timer: 15, timeout: 'slow' },
      lift: { end: 'fail' }, look: { end: 'fail' }, slow: { end: 'fail' },
      shelter: { opts: ['true', 'lie', 'silent'], timer: 12, timeout: 'slow' }, lie: { end: 'fail' }, silent: { end: 'fail' },
      door: { opts: ['open', 'code'], timer: 12, timeout: 'held' }, open: { end: 'fail' }, held: { end: 'ok' }, ok: { end: 'ok' } },
      opts: { lift: { go: 'lift' }, shelter: { go: 'shelter' }, look: { go: 'look' }, true: { go: 'door' }, lie: { go: 'lie' }, silent: { go: 'silent' }, open: { go: 'open' }, code: { go: 'ok' } } },

    // ── глава 2 ──
    intPsych: { kind: 'interview', obj: 'psych', alias: ['психолог', 'кларк', 'psychologist', 'clark'], ch: 2, only: true, min: 2, nodes: {
      start: { opts: ['memory', 'neumann', 'forms', 'bye'] }, hub: { opts: ['memory', 'neumann', 'forms', 'bye'] },
      memory: { opts: ['back'] }, neumann: { opts: ['back'], set: 'psych_neumann' }, forms: { opts: ['back'], set: 'psych_help' }, bye: { end: 'ok' } },
      opts: { memory: { go: 'memory' }, neumann: { go: 'neumann' }, forms: { go: 'forms', need: 'psych_neumann', min: 3 }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int939: { kind: 'interview', obj: '939', ch: 2, only: true, min: 3, nodes: {
      start: { opts: ['whose', 'where', 'listen', 'bye'] }, hub: { opts: ['whose', 'where', 'listen', 'bye'] },
      whose: { opts: ['back'], set: 'heard_neumann' }, where: { opts: ['back'] }, listen: { end: 'fail' }, bye: { end: 'ok' } },
      opts: { whose: { go: 'whose' }, where: { go: 'where', need: 'heard_neumann' }, listen: { go: 'listen' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int079out: { kind: 'interview', obj: '079', ch: 2, only: true, min: 2, past: { 1: 'release' }, nodes: {
      start: { opts: ['where', 'help', 'promise', 'bye'] }, hub: { opts: ['where', 'help', 'promise', 'bye'] },
      where: { opts: ['back'] }, help: { opts: ['back'] }, promise: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { where: { go: 'where' }, help: { go: 'help' }, promise: { go: 'promise', need: 'promise079' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    report2: { kind: 'report', ch: 2, only: true, min: 4, need: 'done_infirmary', onOk: 'choice', key: { start: 'aSelf', q2: 'bReal', q3: 'cNeu' }, nodes: {
      start: { opts: ['a079', 'aDuty', 'aSelf', 'aNeu'] }, q2: { opts: ['bFake', 'bReal', 'bBoth', 'bNone'] }, q3: { opts: ['cClark', 'cNeu', 'cDir', 'cReeves'] },
      send: { end: 'report' } },
      opts: { a079: { go: 'q2' }, aDuty: { go: 'q2' }, aSelf: { go: 'q2' }, aNeu: { go: 'q2' },
              bFake: { go: 'q3' }, bReal: { go: 'q3' }, bBoth: { go: 'q3' }, bNone: { go: 'q3' },
              cClark: { go: 'send' }, cNeu: { go: 'send' }, cDir: { go: 'send' }, cReeves: { go: 'send' } } },
    infirmary: { kind: 'task', ch: 2, only: true, min: 4, onOk: 'final', nodes: {
      start: { opts: ['wait', 'run'], timer: 10, timeout: 'door' }, run: { end: 'fail' },
      door: { opts: ['cleaner', 'omega', 'psych', 'own'] }, own: { end: 'fail' },
      cleaner: { opts: ['hide', 'talk'], timer: 8, timeout: 'caught' }, talk: { end: 'fail' }, caught: { end: 'fail' },
      inside: { opts: ['take', 'read'], timer: 10, timeout: 'caught' }, read: { end: 'fail' }, ok: { end: 'ok' } },
      opts: { wait: { go: 'door' }, run: { go: 'run' }, own: { go: 'own' }, omega: { go: 'inside', need: 'card_omega' }, psych: { go: 'inside', need: 'psych_help' }, cleaner: { go: 'cleaner' },
              hide: { go: 'inside' }, talk: { go: 'talk' }, take: { go: 'ok' }, read: { go: 'read' } } },

    // ── глава 3 ──
    intCI: { kind: 'interview', obj: 'ci', alias: ['повстанцы', 'связной', 'пх', 'contact', 'insurgency'], ch: 3, only: true, min: 3, nodes: {
      start: { opts: ['who', 'want', 'meet', 'bye'] }, hub: { opts: ['who', 'want', 'meet', 'bye'] },
      who: { opts: ['back'] }, want: { opts: ['back'] }, meet: { opts: ['back'], set: 'ci_meet' }, bye: { end: 'ok' } },
      opts: { who: { go: 'who' }, want: { go: 'want' }, meet: { go: 'meet', not: 'ci_meet' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intReeves: { kind: 'interview', obj: 'reeves', alias: ['ривз'], ch: 3, only: true, min: 3, nodes: {
      start: { opts: ['where', 'chen', 'saw', 'bye'] }, hub: { opts: ['where', 'chen', 'saw', 'bye'] },
      where: { opts: ['back'] }, chen: { opts: ['back'], set: 'alibi_chen' }, saw: { opts: ['back'], set: 'saw_arwen' }, bye: { end: 'ok' } },
      opts: { where: { go: 'where' }, chen: { go: 'chen' }, saw: { go: 'saw' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intChen: { kind: 'interview', obj: 'chen', alias: ['чен'], ch: 3, only: true, min: 3, nodes: {
      start: { opts: ['where', 'card', 'bye'] }, hub: { opts: ['where', 'card', 'bye'] },
      where: { opts: ['back'] }, card: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { where: { go: 'where' }, card: { go: 'card' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intArwen: { kind: 'interview', obj: 'arwen', alias: ['арвен'], ch: 3, only: true, min: 3, nodes: {
      start: { opts: ['where', 'test', 'why', 'bye'] }, hub: { opts: ['where', 'test', 'why', 'bye'] },
      where: { opts: ['back'] }, test: { opts: ['back'], set: 'arwen_test' }, why: { opts: ['back'], set: 'arwen_hand' }, bye: { end: 'ok' } },
      opts: { where: { go: 'where' }, test: { go: 'test', need: 'saw_arwen' }, why: { go: 'why', need: 'arwen_test' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    // доклад главы 3 не отклоняется: ошибку игроку не показывают, но она меняет финал (флаг okFlag)
    report3: { kind: 'report', ch: 3, only: true, min: 5, need: 'done_night', onOk: 'choice', lenient: true, okFlag: 'report3_ok', key: { start: 'aHand', q2: 'bReeves', q3: 'cPath' }, nodes: {
      start: { opts: ['aCI', 'aHand', 'aO5', 'aNone'] }, q2: { opts: ['bChen', 'bNone', 'bClark', 'bReeves'] }, q3: { opts: ['cGate', 'cLift', 'cPath', 'cVent'] },
      send: { end: 'report' } },
      opts: { aCI: { go: 'q2' }, aHand: { go: 'q2' }, aO5: { go: 'q2' }, aNone: { go: 'q2' },
              bChen: { go: 'q3' }, bNone: { go: 'q3' }, bClark: { go: 'q3' }, bReeves: { go: 'q3' },
              cGate: { go: 'send' }, cLift: { go: 'send' }, cPath: { go: 'send' }, cVent: { go: 'send' } } },
    night: { kind: 'task', ch: 3, only: true, min: 5, onOk: 'final', nodes: {
      start: { opts: ['lock', 'call', 'run'], timer: 12, timeout: 'late' }, run: { end: 'fail' }, late: { end: 'fail' },
      sector: { opts: ['able', 'seal'], timer: 12, timeout: 'late' }, able: { end: 'fail' },
      voices: { opts: ['answer', 'quiet'], timer: 10, timeout: 'ok' }, answer: { end: 'fail' }, ok: { end: 'ok' } },
      opts: { lock: { go: 'sector' }, call: { go: 'sector' }, run: { go: 'run' }, able: { go: 'able' }, seal: { go: 'voices' }, answer: { go: 'answer' }, quiet: { go: 'ok' } } }
  },

  // ── Главы 2+ (глава 1 — поля выше: codes, maxLevel, choices) ──
  // start — допуск в начале главы; choiceByTask — финальный выбор открывает задание (onOk: 'choice'); choiceNeed — концовка требует флаг
  ch: {
    2: { start: 2, maxLevel: 4, choiceByTask: true, choices: ['expose', 'silence'],
         codes: { 3: /^(0?3:?41)$/ } },
    3: { start: 3, maxLevel: 5, choiceByTask: true, choices: ['foundation', 'chaos', 'hand'], choiceNeed: { chaos: 'ci_meet' },
         codes: { 4: /^(н|n)?2207$/ } }
  },

  // ── Испытания SCP-914: «914 <предмет> <режим>» ──
  min914: 1,
  items: ['card', 'coin', 'watch', 'apple', 'pen', 'mug'],
  modes: ['rough', 'coarse', '1:1', 'fine', 'veryfine'],
  r914: { 'watch:veryfine': { set: 'watch341' }, 'card:veryfine': { set: 'card_omega' }, 'pen:veryfine': { set: 'pen_thoughts' } },
  langs: ['en', 'ru'], // первый — язык по умолчанию
  url: id => 'https://scp-wiki.wikidot.com/scp-' + id
};
