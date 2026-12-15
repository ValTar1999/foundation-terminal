const { pageHtml } = require('./harness.cjs');
// сезоны 2 и 3: главы 4–9 от начала до конца, терминал Зоны-17, сверка почерка, доклады и концовки
const { JSDOM } = require('jsdom');
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
function mk(store){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
  Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));const inp=d.getElementById('in');
  const out=()=>d.getElementById('out').textContent;const key=k=>inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}));
  const cmd=async v=>{const b=out();inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));let same=0,last=-1;for(let i=0;i<200&&same<6;i++){key('x');await wait(110);const L=out().length;same=L===last?same+1:0;last=L;} const a=out(); return a.startsWith(b)?a.slice(b.length):a;};
  const wake=async()=>{d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key:'a',bubbles:true}));await wait(7500);};
  return {w,d,errs,out,cmd,wake,lv:()=>d.getElementById('lvlnum').textContent,chn:()=>d.getElementById('chnum').textContent};}
const st=s=>JSON.parse(s['scp-term']);
const taskNo=(o,title)=>{const m=o.match(new RegExp('(\\d)\\. '+title));return m?m[1]:'x';};
(async()=>{
  const s={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:3,past:{1:'release',2:'expose'},level:5,seen:5,choice:true,ending:'foundation'})};
  const t=mk(s); await t.wake(); const {d}=t;
  // ── глава 4 ──
  let o=await t.cmd('глава 4'); ck('гл.4: вступление после «Фонда» и «Правды»', o.includes('ЧУЖОЙ ПОЧЕРК') && o.includes('Зону-19 закрыли на ремонт') && o.includes('найти д-ра Неймана') && t.lv()==='1');
  ck('гл.4: терминал Зоны-17 (цвет, табличка, записка, приглашение)', d.body.classList.contains('site17') && d.getElementById('t-model').textContent==='терминал 17-А-03' && d.getElementById('t-note').textContent.includes('Сеанс открытым') && d.getElementById('prompt').textContent.includes('@z17'));
  o=await t.cmd('журнал'); ck('гл.4: запись 03:41 чужой рукой, имя подставлено', o.includes('номер этого терминала') && o.includes('Новый оператор: Лев') && !o.includes('{name}'));
  o=await t.cmd('допуск 1703'); ck('гл.4: код 1703 → пропуск со стёртыми цифрами', t.lv()==='2' && o.includes('Л-44██') && !o.includes('Л-4471'));
  o=await t.cmd('журнал'); ck('гл.4: кадры не называют номер пропуска', o.includes('прежней учётной записи') && !o.includes('Л-4471'));
  o=await t.cmd('поиск удалена'); ck('гл.4: архив Зоны-19 — удалённая учётная запись 4471', o.includes('учётная запись 4471'));
  o=await t.cmd('допуск 4471'); ck('гл.4: код 4471 → архив документов', t.lv()==='3' && o.includes('лета17'));
  o=await t.cmd('открыть лета17'); ck('гл.4: протокол называет куратора только должностью', o.includes('директор Зоны-17') && !o.includes('Вальд') && o.includes('Пилот: Зона-19'));
  o=await t.cmd('почта'); ck('гл.4: письмо 079 после «Свободы»', o.includes('КТО-ТО ВЫУЧИЛ ТВОЙ ПОЧЕРК'));
  o=await t.cmd('допуск вальд'); ck('гл.4: код «вальд» → записка лаборанта', t.lv()==='4' && o.includes('Придёт тот, кто помнит'));
  o=await t.cmd('сверить'); ck('сверить без аргументов — список образцов', o.includes('Образцы почерка') && o.includes('записка лаборанта'));
  o=await t.cmd('сверить запись лаборант'); ck('сверка: та же рука, форма другая', o.includes('✓ наклон влево') && o.includes('Совпадений: 1'));
  o=await t.cmd('сверить запись моя'); ck('сверка: форма ваша, рука нет', o.includes('Совпадений: 4') && o.includes('✗ прямой почерк'));
  o=await t.cmd('сверить зебра моя'); ck('сверка: неизвестный образец', o.includes('Такого образца нет'));
  o=await t.cmd('поиск нейман'); ck('гл.4: поиск — он взял ваше письмо', o.includes('прочитай, когда забудешь'));
  await t.cmd('доклад'); await t.cmd('3'); await t.cmd('2'); o=await t.cmd('2'); ck('гл.4: доклад принят (стирали трижды) → выбор', o.includes('Доклад записан') && st(s).choice===true);
  await t.cmd('напомнить'); o=await t.cmd('напомнить'); ck('гл.4: концовка «Напомнить»', o.includes('Меня зовут Феликс') && o.includes('глава 5'));
  // ── глава 5 ──
  o=await t.cmd('глава 5'); ck('гл.5: вступление после «Напомнить»', o.includes('ДИРЕКТОР ВАЛЬД') && o.includes('вспомнил своё имя') && t.lv()==='2');
  o=await t.cmd('допуск кларк'); ck('гл.5: код «кларк» → карты', t.lv()==='3' && o.includes('открыть карты'));
  o=await t.cmd('открыть карты'); ck('гл.5: карты без готового итога', !o.includes('Всего процедур') && o.includes('держит отдельно'));
  o=await t.cmd('поиск переведены'); ck('гл.5: переведённые операторы — в архиве', o.includes('23-А-05'));
  o=await t.cmd('журнал'); ck('гл.5: в отчёте O5 — 6', o.includes('Процедур за квартал: 6'));
  o=await t.cmd('ривзу'); ck('гл.5: выбор до доклада закрыт', o.includes('ешения сейчас не требуется'));
  await t.cmd('допрос ривз'); o=await t.cmd('3'); ck('гл.5: договор с Ривзом', o.includes('договорились с Ривзом')); await t.cmd('0');
  o=await t.cmd('допуск 19'); ck('гл.5: код 19 → задание', t.lv()==='4' && o.includes('Разговор с директором'));
  o=await t.cmd('задания'); const n5=taskNo(o,'Задание: разговор с директором');
  await t.cmd('задание '+n5); o=await t.cmd('2'); ck('гл.5: кофе Вальд — провал', o.includes('засыпаете'));
  await t.cmd('задание '+n5); await t.cmd('3'); o=await t.cmd('2'); ck('гл.5: ушли с картами → нужен доклад', o.includes('Карты Кларк всё ещё у вас') && st(s).choice!==true);
  ck('гл.5: сразу после задания — цель «доклад» и кнопка доклада (без лишней команды)', /доклад/i.test(t.d.getElementById('goal').textContent) && [...t.d.getElementById('dyn').querySelectorAll('button')].some(b=>b.textContent==='доклад'));
  await t.cmd('доклад'); await t.cmd('2'); await t.cmd('3'); o=await t.cmd('1'); ck('гл.5: доклад принят', o.includes('Доклад записан') && st(s).choice===true);
  await t.cmd('ривзу'); o=await t.cmd('ривзу'); ck('гл.5: концовка «Ривз»', o.includes('концовка «Ривз»'));
  // ── глава 6 ──
  o=await t.cmd('глава 6'); ck('гл.6: приказ O5 о закрытии «Леты»', o.includes('ПЕРВАЯ НОЧЬ') && o.includes('Повстанцы получили список') && t.lv()==='3');
  o=await t.cmd('допуск 35'); ck('гл.6: код 35 → канал 079', t.lv()==='4' && o.includes('ТОЛЬКО ОДНОЙ'));
  o=await t.cmd('поиск рапорт'); ck('гл.6: рапорт подписан номером куратора, сам номер скрыт', o.includes('куратора программы') && !o.includes('А-1717'));
  o=await t.cmd('открыть лета17'); ck('гл.6: номер куратора — в протоколе «Лета»', o.includes('А-1717'));
  o=await t.cmd('допуск А-1717'); ck('гл.6: код А-1717 → задание', t.lv()==='5');
  o=await t.cmd('задания'); const n6=taskNo(o,'Задание: канал 079');
  await t.cmd('задание '+n6); await t.cmd('1'); o=await t.cmd('1'); ck('гл.6: канал открыт → доклад', o.includes('В нём одно место') && o.includes('доклад'));
  await t.cmd('доклад'); await t.cmd('3'); await t.cmd('2'); o=await t.cmd('4'); ck('гл.6: доклад отправлен, флаг верного ответа', o.includes('Доклад отправлен') && st(s).flags.report6_ok===true);
  await t.cmd('обоих'); o=await t.cmd('обоих'); ck('гл.6: «Обоих» после карт у Ривза, финал сезона', o.includes('КОНЕЦ СЕЗОНА 2') && o.includes('узел Совета O5'));
  // ── глава 7 ──
  o=await t.cmd('глава 7'); ck('гл.7: снова Зона-19, журнал пуст', o.includes('ПУСТОЙ ЖУРНАЛ') && o.includes('Ривза снова лучше') && !d.body.classList.contains('site17') && d.getElementById('t-model').textContent==='терминал 19-Б-07');
  o=await t.cmd('поиск 03:41'); ck('гл.7: записи 03:41 удалены', o.includes('удалены по распоряжению O5-██'));
  o=await t.cmd('допуск 7341'); ck('гл.7: код 7341 → регламент', t.lv()==='2' && o.includes('НЕ МОГУ ВЕРНУТЬ ЗАПИСИ'));
  o=await t.cmd('поиск регламент'); ck('гл.7: номер подписавшего засекречен', o.includes('Т-████') && !o.includes('Т-0341'));
  o=await t.cmd('поиск сектор г'); ck('гл.7: архив — выживший сектора Г и время инцидента', o.includes('Единственный выживший') && o.includes('03:41'));
  o=await t.cmd('допуск Т-0341'); ck('гл.7: код Т-0341', t.lv()==='3');
  await t.cmd('доклад'); await t.cmd('2'); await t.cmd('3'); o=await t.cmd('4'); ck('гл.7: доклад принят', o.includes('Доклад записан'));
  await t.cmd('скрыть'); o=await t.cmd('скрыть'); ck('гл.7: концовка «Скрыть»', o.includes('концовка «Скрыть»'));
  // ── глава 8 ──
  o=await t.cmd('глава 8'); ck('гл.8: бумажный архив', o.includes('БУМАЖНЫЙ АРХИВ'));
  o=await t.cmd('поиск т-0341'); ck('гл.8: скан называет Кранца', o.includes('Э. Кранц'));
  o=await t.cmd('допуск кранц'); ck('гл.8: код «кранц» → личное дело', t.lv()==='2');
  o=await t.cmd('открыть кранц'); ck('гл.8: дело обрывается на Совете', o.includes('Переведён в аппарат Совета'));
  o=await t.cmd('скан'); ck('гл.8: список сканов (6 на допуске 2)', o.includes('Личное дело Э. Кранца') && !o.includes('Приказ № П-4107'));
  o=await t.cmd('скан 5'); ck('гл.8: скан дела с ошибкой распознавания П-4l07', o.includes('П-4l07') && st(s).flags.kranz_scan===true);
  o=await t.cmd('поиск 4l07'); ck('гл.8: поиск находит текст сканов', o.includes('Кранц'));
  o=await t.cmd('задания'); const n8=taskNo(o,'Задание: восстановить скан');
  await t.cmd('задание '+n8); await t.cmd('1'); o=await t.cmd('п-4107'); ck('гл.8: скан восстановлен — П-4107 (номер набран вручную)', o.includes('приказ № П-4107') && st(s).flags.order4107===true);
  o=await t.cmd('допуск 4107'); ck('гл.8: код 4107 → допуск 3', t.lv()==='3' && o.includes('ушёл наверх'));
  o=await t.cmd('сверить скан o5'); ck('гл.8: бумажная запись = запись с узла O5', o.includes('Совпадает всё, включая почерк'));
  await t.cmd('допрос уборщик'); await t.cmd('1'); await t.cmd('1'); o=await t.cmd('3'); ck('гл.8: уборщик помнит Кранца', o.includes('Не узнал')); await t.cmd('0');
  await t.cmd('доклад'); await t.cmd('3'); await t.cmd('1'); o=await t.cmd('4'); ck('гл.8: доклад принят', o.includes('Доклад записан'));
  await t.cmd('отдать'); o=await t.cmd('отдать'); ck('гл.8: концовка «Отдать»', o.includes('Я всегда рядом'));
  // ── глава 9 ──
  o=await t.cmd('глава 9'); ck('гл.9: вызов O5', o.includes('«03:41»') && o.includes('уборщик молча кладёт'));
  o=await t.cmd('доклад'); ck('гл.9: доклад только после разговора', o.includes('ДОСТУП') || o.includes('не требуется'));
  await t.cmd('допрос o5'); o=await t.cmd('2'); ck('гл.9: O5 не помнит, 079 подсказывает', o.includes('ПОКАЖИ ЕМУ БУМАГУ')); await t.cmd('1');
  o=await t.cmd('4'); ck('гл.9: ветка «милосердие» открылась после «Леты»', o.includes('милосердие') && o.includes('ДЛЯ СЕБЯ')); await t.cmd('1'); await t.cmd('6');
  o=await t.cmd('допуск милосердие'); ck('гл.9: код «милосердие» → допуск 2', t.lv()==='2' && o.includes('допрос уборщик'));
  await t.cmd('допрос уборщик'); o=await t.cmd('2'); ck('гл.9: уборщик — подпись должностью, слово не названо', o.includes('должностью') && o.includes('запись 03:41')); await t.cmd('1'); await t.cmd('4');
  o=await t.cmd('задания'); const n9=taskNo(o,'Задание: ночное испытание 03:41');
  await t.cmd('задание '+n9); o=await t.cmd('1'); ck('гл.9: испытание 03:41 остановлено', st(s).flags.test_stopped===true);
  o=await t.cmd('допуск дежурный'); ck('гл.9: код «дежурный» → допуск 3', t.lv()==='3');
  await t.cmd('доклад'); await t.cmd('1'); await t.cmd('1'); o=await t.cmd('1'); ck('гл.9: неверный итоговый доклад не отклоняется', o.includes('Доклад записан') && st(s).choice===true && !st(s).flags.report9_ok);
  o=await t.cmd('показать'); ck('гл.9: «Показать» закрыта при неточном докладе', o.includes('половине правды'));
  await t.cmd('забыть'); o=await t.cmd('забыть'); ck('гл.9: финал истории «Забыть»', o.includes('КОНЕЦ ИСТОРИИ') && o.includes('Сеанс закрыт.') && o.includes('конец истории'));
  o=await t.cmd('глава 10'); ck('глав больше нет', o.includes('последняя глава истории'));
  ck('ошибок JS нет (ru)', !t.errs.length);
  // EN: финал «Show» после точного доклада
  const e={'scp-lang':'en','scp-term':JSON.stringify({name:'Kim',ch:9,past:{1:'isolate',2:'silence',3:'hand',4:'leave',5:'committee',6:'nobody',7:'tell',8:'takebook'},level:3,seen:3})};
  const u=mk(e); await u.wake();
  await u.cmd('interview o5'); await u.cmd('5');
  await u.cmd('report'); await u.cmd('2'); await u.cmd('3'); o=await u.cmd('4'); ck('EN ch9: accurate report sets the flag', st(e).flags.report9_ok===true);
  await u.cmd('show'); o=await u.cmd('show'); ck('EN ch9: "Show" ending, session closed', o.includes('That is my handwriting') && o.includes('Session closed.'));
  ck('no JS errors (en)', !u.errs.length);
  // загрузка «своего» терминала: по сохранению в главе 5 сразу Зона-17
  const z={'scp-lang':'ru','scp-term':JSON.stringify({name:'Ия',ch:5,past:{1:'isolate',2:'expose',3:'foundation',4:'leave'},level:2,seen:2})};
  const v=mk(z); await wait(500); ck('заставка: Зона-17 до входа', v.out().includes('ТЕРМИНАЛ ЗОНЫ-17') && v.d.body.classList.contains('site17') && v.d.getElementById('t-model').textContent==='терминал 17-А-03');
  await v.wake(); ck('загрузка: узел и канал Зоны-17', v.out().includes('УЗЕЛ ЗОНЫ-17') && v.out().includes('Канал связи Зоны-17') && !v.out().includes('Зоны-19'));
  o=await v.cmd('сброс'); o=await v.cmd('сброс'); await wait(9000); ck('после выхода — снова Зона-19', v.out().includes('УЗЕЛ ЗОНЫ-19') && !v.d.body.classList.contains('site17'));
  console.log(R.join('\n')); process.exit(0);
})();
