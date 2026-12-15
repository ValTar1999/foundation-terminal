// Общие данные для всех языков: уровни доступа к досье, авторы оригиналов, коды без языка.
// Авторы сверены с блоком лицензии на странице каждой статьи SCP Wiki (декабрь 2026).
export default {
  // порядок в «списке» задаётся этим массивом (ключи объекта браузер сортирует как числа: 096 ушёл бы в конец)
  order: ['173', '096', '008', '999', '914', '500', '049', '106', '035', '087', '682', '939', '3008', '079', '055', '1471', '3000',
    // глава 2
    'neumann', '1730', 'lethe',
    // глава 3
    'staff', '105', '076', 'insurgency', 'hand',
    // сезоны 2 и 3
    'lethe17', 'cards', 'reg7341', 'kranz',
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
    // сезон 2 (Зона-17) и сезон 3 (снова Зона-19)
    'lethe17':    { min: 3, ch: 4, orig: true, alias: ['лета17', 'протокол', 'lethe17', 'protocol'] },
    'cards':      { min: 3, ch: 5, orig: true, alias: ['карты', 'cards'] },
    'reg7341':    { min: 2, ch: 7, orig: true, alias: ['регламент', 'regulation', '7341', '7-341'] },
    'kranz':      { min: 2, ch: 8, orig: true, alias: ['кранц', 'kranz', 'т0341', 't0341', 'т-0341', 't-0341'] },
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
  endFx: { release: { alarm: true, long: true }, chaos: { alarm: true, long: true }, hand: { long: true }, both: { long: true }, show: { long: true }, transfer: { long: true } }, // эффекты концовок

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
      dark: { opts: ['run', 'freeze', 'torch'] }, run: { end: 'fail' }, ok: { end: 'ok' }, lit: { end: 'ok' } },
      opts: { alone: { go: 'alone' }, group: { go: 'inside' }, mop: { go: 'mop' }, watch: { go: 'dark' }, run: { go: 'run' }, freeze: { go: 'ok' }, torch: { go: 'lit' } } },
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
    // ── глава 4 ──
    intLab: { kind: 'interview', obj: 'lab', alias: ['лаборант', 'нейман', 'lab', 'labtech', 'neumann'], ch: 4, only: true, min: 2, nodes: {
      start: { opts: ['know', 'note', 'name', 'bye'] }, hub: { opts: ['know', 'note', 'name', 'bye'] },
      know: { opts: ['back'] }, note: { opts: ['back'], set: 'lab_note' }, name: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { know: { go: 'know' }, note: { go: 'note' }, name: { go: 'name', min: 3 }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    report4: { kind: 'report', ch: 4, only: true, min: 4, onOk: 'choice', key: { start: 'aNeu', q2: 'bLetter', q3: 'cThrice' }, nodes: {
      start: { opts: ['a079', 'aSelf', 'aNeu', 'aWald'] }, q2: { opts: ['b079', 'bLetter', 'bWald', 'bSelf'] }, q3: { opts: ['cOnce', 'cThrice', 'cNone', 'cTwice'] },
      send: { end: 'report' } },
      opts: { a079: { go: 'q2' }, aSelf: { go: 'q2' }, aNeu: { go: 'q2' }, aWald: { go: 'q2' },
              b079: { go: 'q3' }, bLetter: { go: 'q3' }, bWald: { go: 'q3' }, bSelf: { go: 'q3' },
              cOnce: { go: 'send' }, cThrice: { go: 'send' }, cNone: { go: 'send' }, cTwice: { go: 'send' } } },
    int079s4: { kind: 'interview', obj: '079', memory: true, ch: 4, only: true, min: 2, past: { 1: 'release' }, nodes: {
      start: { opts: ['who', 'letter', 'others', 'hours', 'bye'] }, hub: { opts: ['who', 'letter', 'others', 'hours', 'bye'] },
      who: { opts: ['back'], set: 'heard_restore' }, letter: { opts: ['back'] }, others: { opts: ['back'], set: 'heard_net' }, hours: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { who: { go: 'who' }, letter: { go: 'letter', need: 'my_letter17' }, others: { go: 'others', need: 'heard_restore' }, hours: { go: 'hours' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intGuard17: { kind: 'interview', obj: 'guard17', alias: ['охранник', 'охрана', 'guard'], ch: 4, only: true, min: 1, nodes: {
      start: { opts: ['note', 'lab', 'before', 'site', 'bye'] }, hub: { opts: ['note', 'lab', 'before', 'site', 'bye'] },
      note: { opts: ['back'], set: 'guard_note' }, lab: { opts: ['back'] }, before: { opts: ['back'], set: 'guard_six' }, site: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { note: { go: 'note' }, lab: { go: 'lab' }, before: { go: 'before', need: 'guard_note' }, site: { go: 'site' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    itcheck: { kind: 'task', ch: 4, only: true, min: 2, nodes: {
      start: { opts: ['delete', 'medblock', 'copy'], timer: 15, timeout: 'late' }, delete: { end: 'fail' }, medblock: { end: 'fail' }, late: { end: 'fail' },
      where: { opts: ['mail', 'paper', 'outside'], timer: 12, timeout: 'late' }, mail: { end: 'fail' }, outside: { end: 'fail' }, ok: { end: 'ok', set: 'copy17' } },
      opts: { delete: { go: 'delete' }, medblock: { go: 'medblock' }, copy: { go: 'where' }, mail: { go: 'mail' }, paper: { go: 'ok' }, outside: { go: 'outside' } } },
    labnotes: { kind: 'task', ch: 4, only: true, min: 3, nodes: {
      start: { opts: ['drawer', 'keyboard', 'trash'], timer: 20, timeout: 'caught' }, caught: { end: 'fail' },
      drawer: { opts: ['take', 'trash'], timer: 12, timeout: 'caught' }, take: { end: 'fail' },
      keyboard: { opts: ['trash', 'leave'], timer: 12, timeout: 'caught' }, leave: { end: 'fail' },
      trash: { end: 'ok', set: 'my_letter17' } },
      opts: { drawer: { go: 'drawer' }, keyboard: { go: 'keyboard' }, trash: { go: 'trash' }, take: { go: 'take' }, leave: { go: 'leave' } } },
    // ── глава 5 ──
    intClark: { kind: 'interview', obj: 'clark', alias: ['кларк', 'психолог', 'clark', 'psychologist'], ch: 5, only: true, min: 2, nodes: {
      start: { opts: ['why', 'cards', 'wald', 'neu', 'first', 'bye'] }, hub: { opts: ['why', 'cards', 'wald', 'neu', 'first', 'bye'] },
      why: { opts: ['back'] }, cards: { opts: ['back'], set: 'clark_cards' }, wald: { opts: ['back'] }, first: { opts: ['back'] }, neu: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { why: { go: 'why' }, cards: { go: 'cards' }, wald: { go: 'wald' }, first: { go: 'first', need: 'clark_cards' }, neu: { go: 'neu' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intReeves5: { kind: 'interview', obj: 'reeves5', alias: ['ривз', 'reeves'], ch: 5, only: true, min: 3, nodes: {
      start: { opts: ['how', 'want', 'deal', 'bye'] }, hub: { opts: ['how', 'want', 'deal', 'bye'] },
      how: { opts: ['back'] }, want: { opts: ['back'] }, deal: { opts: ['back'], set: 'reeves_deal' }, bye: { end: 'ok' } },
      opts: { how: { go: 'how' }, want: { go: 'want' }, deal: { go: 'deal', not: 'reeves_deal' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    wald: { kind: 'task', ch: 5, only: true, min: 4, onOk: 'final', nodes: {
      start: { opts: ['agree', 'coffee', 'refuse'], timer: 15, timeout: 'late' }, agree: { end: 'fail' }, coffee: { end: 'fail' }, late: { end: 'fail' },
      press: { opts: ['cards', 'tired'], timer: 12, timeout: 'late' }, cards: { end: 'fail' }, ok: { end: 'ok' } },
      opts: { agree: { go: 'agree' }, coffee: { go: 'coffee' }, refuse: { go: 'press' }, cards: { go: 'cards' }, tired: { go: 'ok' } } },
    report5: { kind: 'report', ch: 5, only: true, min: 4, need: 'done_wald', onOk: 'choice', lenient: true, okFlag: 'report5_ok', key: { start: 'aWald', q2: 'bCount', q3: 'cClark' }, nodes: {
      start: { opts: ['aClark', 'aWald', 'aO5', 'aNeu'] }, q2: { opts: ['bName', 'b079', 'bCount', 'bPast'] }, q3: { opts: ['cClark', 'cReeves', 'cWald', 'cJanitor'] },
      send: { end: 'report' } },
      opts: { aClark: { go: 'q2' }, aWald: { go: 'q2' }, aO5: { go: 'q2' }, aNeu: { go: 'q2' },
              bName: { go: 'q3' }, b079: { go: 'q3' }, bCount: { go: 'q3' }, bPast: { go: 'q3' },
              cClark: { go: 'send' }, cReeves: { go: 'send' }, cWald: { go: 'send' }, cJanitor: { go: 'send' } } },
    int079s5: { kind: 'interview', obj: '079', memory: true, ch: 5, only: true, min: 2, nodes: {
      start: { opts: ['eleven', 'count', 'why', 'wald', 'bye'] }, hub: { opts: ['eleven', 'count', 'why', 'wald', 'bye'] },
      eleven: { opts: ['back'], set: 'op11' }, count: { opts: ['back'] }, why: { opts: ['back'] }, wald: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { eleven: { go: 'eleven' }, count: { go: 'count', min: 3 }, why: { go: 'why' }, wald: { go: 'wald' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    cards5: { kind: 'task', ch: 5, only: true, min: 3, nodes: {
      start: { opts: ['print', 'phone', 'hand'], timer: 15, timeout: 'late' }, print: { end: 'fail' }, phone: { end: 'fail' }, late: { end: 'fail' },
      what: { opts: ['names', 'counts', 'margins'], timer: 12, timeout: 'late' }, names: { end: 'fail' }, margins: { end: 'fail' }, ok: { end: 'ok', set: 'cards_copy' } },
      opts: { print: { go: 'print' }, phone: { go: 'phone' }, hand: { go: 'what' }, names: { go: 'names' }, counts: { go: 'ok' }, margins: { go: 'margins' } } },
    // ── глава 6 ──
    channel: { kind: 'task', ch: 6, only: true, min: 5, onOk: 'final', nodes: {
      start: { opts: ['connect', 'wait'], timer: 12, timeout: 'late' }, wait: { end: 'fail' }, late: { end: 'fail' },
      guard: { opts: ['hide', 'talk'], timer: 8, timeout: 'late' }, talk: { end: 'fail' }, ok: { end: 'ok' } },
      opts: { connect: { go: 'guard' }, wait: { go: 'wait' }, hide: { go: 'ok', remember: true }, talk: { go: 'talk' } } }, // канал открыл сам 079 — сеанс он помнит
    report6: { kind: 'report', ch: 6, only: true, min: 5, need: 'done_channel', onOk: 'choice', lenient: true, okFlag: 'report6_ok', key: { start: 'aO5', q2: 'bWald', q3: 'cKeep' }, nodes: {
      start: { opts: ['aWald', 'aCommittee', 'aO5', 'a079'] }, q2: { opts: ['bClark', 'bWald', 'bReeves', 'bNeu'] }, q3: { opts: ['cErase', 'cO5', 'cNothing', 'cKeep'] },
      send: { end: 'report' } },
      opts: { aWald: { go: 'q2' }, aCommittee: { go: 'q2' }, aO5: { go: 'q2' }, a079: { go: 'q2' },
              bClark: { go: 'q3' }, bWald: { go: 'q3' }, bReeves: { go: 'q3' }, bNeu: { go: 'q3' },
              cErase: { go: 'send' }, cO5: { go: 'send' }, cNothing: { go: 'send' }, cKeep: { go: 'send' } } },
    int079s6: { kind: 'interview', obj: '079', memory: true, ch: 6, only: true, min: 3, nodes: {
      start: { opts: ['slot', 'keep', 'who', 'clock', 'bye'] }, hub: { opts: ['slot', 'keep', 'who', 'clock', 'bye'] },
      slot: { opts: ['back'] }, keep: { opts: ['back'], set: 'heard_keep' }, who: { opts: ['back'] }, clock: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { slot: { go: 'slot' }, keep: { go: 'keep' }, who: { go: 'who' }, clock: { go: 'clock' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intNeu6r: { kind: 'interview', obj: 'lab6', alias: ['лаборант', 'нейман', 'феликс', 'lab', 'labtech', 'neumann', 'felix'], ch: 6, only: true, min: 3, past: { 4: 'remind' }, nodes: {
      start: { opts: ['list', 'note', 'choose', 'bye'] }, hub: { opts: ['list', 'note', 'choose', 'bye'] },
      list: { opts: ['back'] }, note: { opts: ['back'] }, choose: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { list: { go: 'list' }, note: { go: 'note' }, choose: { go: 'choose' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intNeu6l: { kind: 'interview', obj: 'lab6', alias: ['лаборант', 'нейман', 'lab', 'labtech', 'neumann'], ch: 6, only: true, min: 3, past: { 4: 'leave' }, nodes: {
      start: { opts: ['list', 'note', 'choose', 'bye'] }, hub: { opts: ['list', 'note', 'choose', 'bye'] },
      list: { opts: ['back'] }, note: { opts: ['back'] }, choose: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { list: { go: 'list' }, note: { go: 'note' }, choose: { go: 'choose' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intClark6: { kind: 'interview', obj: 'clark6', alias: ['кларк', 'психолог', 'clark', 'psychologist'], ch: 6, only: true, min: 4, nodes: {
      start: { opts: ['report', 'list', 'after', 'sorry', 'bye'] }, hub: { opts: ['report', 'list', 'after', 'sorry', 'bye'] },
      report: { opts: ['back'], set: 'clark_report' }, list: { opts: ['back'] }, after: { opts: ['back'] }, sorry: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { report: { go: 'report' }, list: { go: 'list' }, after: { go: 'after' }, sorry: { go: 'sorry' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    // ── глава 7 ──
    int079s7: { kind: 'interview', obj: '079', memory: true, ch: 7, only: true, min: 1, nodes: {
      start: { opts: ['gone', 'where', 'afraid', 'bye'] }, hub: { opts: ['gone', 'where', 'afraid', 'bye'] },
      gone: { opts: ['back'] }, where: { opts: ['back'], set: 'hint_paper' }, afraid: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { gone: { go: 'gone' }, where: { go: 'where' }, afraid: { go: 'afraid', need: 'hint_paper' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intTech7: { kind: 'interview', obj: 'tech', alias: ['техник', 'техника', 'tech', 'technician'], ch: 7, only: true, min: 2, nodes: {
      start: { opts: ['why', 'sign', 'sector', 'bye'] }, hub: { opts: ['why', 'sign', 'sector', 'bye'] },
      why: { opts: ['back'] }, sign: { opts: ['back'], set: 'tech_sign' }, sector: { opts: ['back'], set: 'tech_19l' }, bye: { end: 'ok' } },
      opts: { why: { go: 'why' }, sign: { go: 'sign' }, sector: { go: 'sector', need: 'tech_sign' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intInspector7: { kind: 'interview', obj: 'inspector', alias: ['инспектор', 'комитет', 'inspector', 'committee'], ch: 7, only: true, min: 1, nodes: {
      start: { opts: ['why', 'paper', 'reg', 'bye'] }, hub: { opts: ['why', 'paper', 'reg', 'bye'] },
      why: { opts: ['back'] }, paper: { opts: ['back'], set: 'heard_key' }, reg: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { why: { go: 'why' }, paper: { go: 'paper' }, reg: { go: 'reg' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intNeu7: { kind: 'interview', obj: 'chief', alias: ['нейман', 'начальник', 'neumann', 'chief'], ch: 7, only: true, min: 1, past: { 6: 'keephim' }, nodes: {
      start: { opts: ['you', 'reg', 'me', 'bye'] }, hub: { opts: ['you', 'reg', 'me', 'bye'] },
      you: { opts: ['back'] }, reg: { opts: ['back'] }, me: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { you: { go: 'you' }, reg: { go: 'reg' }, me: { go: 'me' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intNeu7b: { kind: 'interview', obj: 'partner', alias: ['нейман', 'напарник', 'neumann', 'partner'], ch: 7, only: true, min: 1, past: { 6: 'both' }, nodes: {
      start: { opts: ['note', 'reeves', 'who', 'bye'] }, hub: { opts: ['note', 'reeves', 'who', 'bye'] },
      note: { opts: ['back'] }, reeves: { opts: ['back'] }, who: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { note: { go: 'note' }, reeves: { go: 'reeves' }, who: { go: 'who' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    test7: { kind: 'task', ch: 7, only: true, min: 2, nodes: {
      start: { opts: ['confirm', 'refuse', 'basis'], timer: 15, timeout: 'late' }, confirm: { end: 'fail' }, refuse: { end: 'fail' }, late: { end: 'fail' },
      basis: { opts: ['accept', 'delay'], timer: 12, timeout: 'late' }, accept: { end: 'fail' }, ok: { end: 'ok', set: 'test_delayed' } },
      opts: { confirm: { go: 'confirm' }, refuse: { go: 'refuse' }, basis: { go: 'basis' }, accept: { go: 'accept' }, delay: { go: 'ok' } } },
    report7: { kind: 'report', ch: 7, only: true, min: 3, onOk: 'choice', lenient: true, okFlag: 'report7_ok', key: { start: 'aO5', q2: 'bReg', q3: 'cSame' }, nodes: {
      start: { opts: ['a079', 'aO5', 'aWald', 'aNeu'] }, q2: { opts: ['bChance', 'b079', 'bReg', 'bHabit'] }, q3: { opts: ['cDir', 'cCouncil', 'cWald', 'cSame'] },
      send: { end: 'report' } },
      opts: { a079: { go: 'q2' }, aO5: { go: 'q2' }, aWald: { go: 'q2' }, aNeu: { go: 'q2' },
              bChance: { go: 'q3' }, b079: { go: 'q3' }, bReg: { go: 'q3' }, bHabit: { go: 'q3' },
              cDir: { go: 'send' }, cCouncil: { go: 'send' }, cWald: { go: 'send' }, cSame: { go: 'send' } } },
    // ── глава 8 ──
    intJanitor: { kind: 'interview', obj: 'janitor', alias: ['уборщик', 'janitor'], ch: 8, only: true, min: 1, nodes: {
      start: { opts: ['that', 'me', 'visit', 'bye'] }, hub: { opts: ['that', 'me', 'visit', 'bye'] },
      that: { opts: ['back'], set: 'heard_kranz' }, me: { opts: ['back'] }, visit: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { that: { go: 'that' }, me: { go: 'me' }, visit: { go: 'visit', need: 'heard_kranz' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    intClark8: { kind: 'interview', obj: 'clark8', alias: ['кларк', 'психолог', 'clark', 'psychologist'], ch: 8, only: true, min: 1, nodes: {
      start: { opts: ['key', 'years', 'zero', 'wald', 'bye'] }, hub: { opts: ['key', 'years', 'zero', 'wald', 'bye'] },
      key: { opts: ['back'] }, years: { opts: ['back'] }, zero: { opts: ['back'], set: 'card_zero' }, wald: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { key: { go: 'key' }, years: { go: 'years' }, zero: { go: 'zero', min: 2 }, wald: { go: 'wald', min: 3 }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int079s8: { kind: 'interview', obj: '079', memory: true, ch: 8, only: true, min: 1, nodes: {
      start: { opts: ['paper', 'first', 'want', 'janitor', 'bye'] }, hub: { opts: ['paper', 'first', 'want', 'janitor', 'bye'] },
      paper: { opts: ['back'] }, first: { opts: ['back'] }, want: { opts: ['back'], set: 'heard_want' }, janitor: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { paper: { go: 'paper' }, first: { go: 'first', min: 2 }, want: { go: 'want' }, janitor: { go: 'janitor' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    ocr8: { kind: 'task', ch: 8, only: true, min: 2, retryLock: 12, nodes: {
      start: { opts: ['n1', 'n2', 'n3'] }, n2bad: { end: 'fail' }, n3bad: { end: 'fail' },
      // номер приказа набирают сами: вариантов на выбор нет, две попытки
      order: { input: { re: '^(п|p)?-?4107$', ok: 'ok', bad: 'obad', tries: 2 } }, obad: { end: 'fail' }, ok: { end: 'ok', set: 'order4107' } },
      opts: { n1: { go: 'order' }, n2: { go: 'n2bad' }, n3: { go: 'n3bad' } } },
    report8: { kind: 'report', ch: 8, only: true, min: 3, onOk: 'choice', key: { start: 'aKranz', q2: 'bO5', q3: 'cNo' }, nodes: {
      start: { opts: ['aSelf', 'aNeu', 'aKranz', 'a079'] }, q2: { opts: ['bO5', 'bDir', 'bWald', 'bJanitor'] }, q3: { opts: ['cYes', 'cPart', 'cUnknown', 'cNo'] },
      send: { end: 'report' } },
      opts: { aSelf: { go: 'q2' }, aNeu: { go: 'q2' }, aKranz: { go: 'q2' }, a079: { go: 'q2' },
              bO5: { go: 'q3' }, bDir: { go: 'q3' }, bWald: { go: 'q3' }, bJanitor: { go: 'q3' },
              cYes: { go: 'send' }, cPart: { go: 'send' }, cUnknown: { go: 'send' }, cNo: { go: 'send' } } },
    // ── глава 9 ──
    // разговор с O5-██: ветки открываются тем, что игрок нашёл в главах 8–9 (скан личного дела, приказ, уборщик)
    intO5: { kind: 'interview', obj: 'o5', alias: ['o5', 'о5', 'совет', 'council'], ch: 9, only: true, min: 1, nodes: {
      start: { opts: ['time', 'lethe', 'name', 'mercy', 'paper', 'hand', 'janitor', 'bye'] }, hub: { opts: ['time', 'lethe', 'name', 'mercy', 'paper', 'hand', 'janitor', 'bye'] },
      time: { opts: ['back'] }, lethe: { opts: ['back'], set: 'o5_lethe' }, name: { opts: ['back'] }, mercy: { opts: ['back'], set: 'heard_mercy' },
      paper: { opts: ['back'], set: 'o5_paper' }, hand: { opts: ['back'] }, janitor: { opts: ['back'], set: 'o5_janitor' }, bye: { end: 'ok' } },
      opts: { time: { go: 'time' }, lethe: { go: 'lethe' }, name: { go: 'name' }, mercy: { go: 'mercy', need: 'o5_lethe' },
              paper: { go: 'paper' }, hand: { go: 'hand', need: 'o5_paper' }, janitor: { go: 'janitor', need: 'jan9', not: 'o5_janitor' },
              back: { go: 'hub' }, bye: { go: 'bye' } } },
    intJanitor9: { kind: 'interview', obj: 'janitor9', alias: ['уборщик', 'janitor'], ch: 9, only: true, min: 2, nodes: {
      start: { opts: ['night', 'sign', 'you', 'bye'] }, hub: { opts: ['night', 'sign', 'you', 'bye'] },
      night: { opts: ['back'], set: 'jan9' }, sign: { opts: ['back'] }, you: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { night: { go: 'night' }, sign: { go: 'sign' }, you: { go: 'you' }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    int079s9: { kind: 'interview', obj: '079', memory: true, ch: 9, only: true, min: 1, nodes: {
      start: { opts: ['listen', 'end', 'first', 'thanks', 'bye'] }, hub: { opts: ['listen', 'end', 'first', 'thanks', 'bye'] },
      listen: { opts: ['back'] }, end: { opts: ['back'] }, first: { opts: ['back'] }, thanks: { opts: ['back'] }, bye: { end: 'ok' } },
      opts: { listen: { go: 'listen' }, end: { go: 'end' }, first: { go: 'first', min: 2 }, thanks: { go: 'thanks', min: 3 }, back: { go: 'hub' }, bye: { go: 'bye' } } },
    test9: { kind: 'task', ch: 9, only: true, min: 2, nodes: {
      start: { opts: ['stop', 'run', 'ask'], timer: 15, timeout: 'late' }, run: { end: 'fail' }, late: { end: 'fail' },
      ask: { opts: ['stop', 'wait'], timer: 10, timeout: 'late' }, wait: { end: 'fail' }, stop: { end: 'ok', set: 'test_stopped' } },
      opts: { stop: { go: 'stop' }, run: { go: 'run' }, ask: { go: 'ask' }, wait: { go: 'wait' } } },
    report9: { kind: 'report', ch: 9, only: true, min: 3, need: 'done_intO5', onOk: 'choice', lenient: true, okFlag: 'report9_ok', key: { start: 'aKranz', q2: 'bOwn', q3: 'cKranz' }, nodes: {
      start: { opts: ['aWald', 'aKranz', 'aDir', 'aCouncil'] }, q2: { opts: ['bChance', 'b19', 'bOwn', 'b079'] }, q3: { opts: ['cSelf', 'cNeu', 'c079', 'cKranz'] },
      send: { end: 'report' } },
      opts: { aWald: { go: 'q2' }, aKranz: { go: 'q2' }, aDir: { go: 'q2' }, aCouncil: { go: 'q2' },
              bChance: { go: 'q3' }, b19: { go: 'q3' }, bOwn: { go: 'q3' }, b079: { go: 'q3' },
              cSelf: { go: 'send' }, cNeu: { go: 'send' }, c079: { go: 'send' }, cKranz: { go: 'send' } } },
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
    3: { start: 3, maxLevel: 5, codeTries: { 4: 3 }, codeLock: 8, choiceByTask: true, choices: ['foundation', 'chaos', 'hand'], choiceNeed: { chaos: 'ci_meet' },
         codes: { 4: /^(н|n|h)?2207$/ } },
    // ── сезон 2: Зона-17, терминал 17-А-03 ──
    4: { start: 1, maxLevel: 4, choiceByTask: true, site: '17', choices: ['remind', 'leave'],
         codes: { 2: /^1703$/, 3: /^(л|l)?4471$/ },
         // сверка почерка: приметы каждого образца (названия — в языковых файлах)
         samples: { record17: ['lower', 'delete', 'reminder', 'time', 'handN'], labnote: ['handN', 'coffee'], record19: ['lower', 'delete', 'reminder', 'time', 'handL'], monitor17: ['handW'] } },
    5: { start: 2, maxLevel: 4, choiceByTask: true, site: '17', choices: ['committee', 'reeves'], choiceNeed: { reeves: 'reeves_deal' },
         codes: { 4: /^19$/ } },
    6: { start: 3, maxLevel: 5, choiceByTask: true, site: '17', choices: ['keepself', 'keephim', 'nobody', 'both'], choiceNeed: { both: { past: { 5: 'reeves' } } },
         // ночные часы (минуты от полуночи предыдущего дня): с 22:00, +2 минуты за команду — около 170 команд на всю ночь.
         // Начала этапов совпадают с журналом и сценами: глава начинается с допуска 3 в 22:00;
         // допуск 5 — «до 03:41 меньше часа»; канал 079 — 03:12; доклад — 03:30, дальше минута за команду.
         // В 03:41 (over) решение принимается само: финал «Никого».
         clock: { from: 1320, step: 2, over: 1661,
                  levels: { 3: [1320], 4: [1565], 5: [1610] },
                  flags: { done_channel: [1632] }, choice: [1650], stageStep: { choice: 1 }, forced: 'nobody' },
         codes: { 4: /^35$/, 5: /^(а|a|д|d)?1717$/ } },
    // ── сезон 3: снова Зона-19, терминал 19-Б-07 ──
    7: { start: 1, maxLevel: 3, choiceByTask: true, choices: ['tell', 'hide'],
         codes: { 2: /^7-?341$/, 3: /^(т|t)-?0341$/ } },
    8: { start: 1, maxLevel: 3, choiceByTask: true, choices: ['takebook', 'givebook'], codeNeed: { 3: 'order4107' }, codes: { 3: /^(п|p)?-?4107$/ },
         samples: { scan: ['lower', 'delete', 'reminder', 'time', 'handK'], o5rec: ['lower', 'delete', 'reminder', 'time', 'handK'], record19: ['lower', 'delete', 'reminder', 'time', 'handL'] } },
    9: { start: 1, maxLevel: 3, choiceByTask: true, choices: ['show', 'stay', 'transfer', 'forget'], choiceNeed: { show: 'report9_ok' },
         codes: {} }
  },

  // ── Сезоны 2–3: карта сети (команда «сеть»). Узел виден с главы ch и допуска min или по флагу ──
  net: { from: 4, nodes: [
    { id: 's19', ch: 4 }, { id: 's17', ch: 4, min: 2 }, { id: 'n079', ch: 4, min: 3, flag: 'heard_net' },
    { id: 's11', ch: 5, min: 3, flag: 'op11' }, { id: 's23', ch: 5, min: 4 }, { id: 'o5', ch: 7 } ] },
  // ── Память 079: помнит игрока limit команд; дальше разговор начинается с «КТО ТЫ?» (узлы общие для всех разговоров с 079) ──
  mem079: { limit: 35,
    nodes: { forgot: { opts: ['kTime', 'kDuty', 'kDelete', 'kName'] }, wrong: { end: 'fail' }, wTime: { end: 'fail' }, wDuty: { end: 'fail' }, wName: { end: 'fail' } },
    opts: { kTime: { go: 'wTime' }, kDuty: { go: 'wDuty' }, kDelete: { go: 'start', remember: true }, kName: { go: 'wName' } } },

  // ── Испытания SCP-914: «914 <предмет> <режим>» ──
  min914: 1,
  items: ['card', 'coin', 'watch', 'apple', 'pen', 'mug'],
  modes: ['rough', 'coarse', '1:1', 'fine', 'veryfine'],
  r914: { 'watch:veryfine': { set: 'watch341' }, 'card:veryfine': { set: 'card_omega' }, 'pen:veryfine': { set: 'pen_thoughts' } },
  langs: ['en', 'ru'], // первый — язык по умолчанию
  url: id => 'https://scp-wiki.wikidot.com/scp-' + id
};
