const { pageHtml } = require('./harness.cjs');
const { JSDOM } = require('jsdom'); const fs = require('fs'); 
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
function mk(store){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
  Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));const inp=d.getElementById('in');
  const out=()=>d.getElementById('out').textContent;const key=k=>inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}));
  const cmd=async(v,noskip)=>{const before=out().length;inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));let same=0,last=-1;for(let i=0;i<200&&same<6;i++){if(!noskip)key('x');await wait(150);const L=out().length;same=L===last?same+1:0;last=L;} return out().slice(before);};
  const wake=async()=>{d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key:'a',bubbles:true}));await wait(7500);};
  return {w,d,errs,out,cmd,wake,inp};}
(async()=>{
  const st={'scp-lang':'ru','scp-term':JSON.stringify({name:'Тест',level:1,seen:1})}; let t=mk(st); await t.wake();
  let o=await t.cmd('задания'); ck('список заданий', o.includes('обход камеры SCP-173') && o.includes('не выполнено') && o.includes('допуск 3'));
  o=await t.cmd('задание 1'); ck('задание 1 началось, приглашение изменилось', o.includes('Ночной обход') && t.d.getElementById('prompt').textContent.startsWith('обход'));
  o=await t.cmd('помощь'); ck('в задании ввод — только номер (команда объясняет, почему не сработала)', o.includes('Идёт разговор') && o.includes('0 — прервать'));
  o=await t.cmd('1'); ck('войти одному — гибель и провал', o.includes('Хруст') && o.includes('Задание провалено') && !t.d.getElementById('prompt').textContent.startsWith('обход'));
  await t.cmd('задание 1'); await t.cmd('2'); await t.cmd('2'); o=await t.cmd('2');
  ck('правильный путь — задание выполнено', o.includes('аварийный свет') && o.includes('Задание выполнено') && JSON.parse(st['scp-term']).flags.done_patrol173);
  await t.cmd('задание 2'); await t.cmd('1'); o=await t.cmd('2'); ck('проверка 914 выполнена', o.includes('Допуск к испытаниям выдан'));
  o=await t.cmd('набор'); ck('набор предметов', o.includes('карточка · монета · часы'));
  o=await t.cmd('914 монета тонко'); ck('испытание: монета тонко', o.includes('всегда падает орлом') && o.includes('1 из 30'));
  o=await t.cmd('914 часы очень тонко'); ck('испытание: «очень тонко» из двух слов + находка', o.includes('03:41') && JSON.parse(st['scp-term']).flags.watch341);
  o=await t.cmd('914 coin very fine'); ck('английские слова в русском интерфейсе', o.includes('на ребро'));
  o=await t.cmd('914 монета тонко'); ck('повтор не увеличивает счёт', o.includes('3 из 30'));
  o=await t.cmd('914 банан тонко'); ck('нет такого предмета', o.includes('нет в наборе'));
  o=await t.cmd('914'); ck('«914» без слов — досье', o.includes('Часовой механизм'));
  o=await t.cmd('допрос'); ck('список допросов', o.includes('Допрос SCP-049') && o.includes('допуск 2'));
  o=await t.cmd('допрос 049'); ck('допрос 049 на ур.1 закрыт', o.includes('требуется допуск уровня 2'));
  await t.cmd('допуск 412');
  o=await t.cmd('допрос 49'); ck('допрос 049 на ур.2 открыт, вопрос «вы видите болезнь» скрыт до ур.3', o.includes('Новый голос') && !o.includes('Вы видите болезнь во мне'));
  o=await t.cmd('2'); ck('ответ про Поветрие', o.includes('Поветрием') && JSON.parse(st['scp-term']).flags.heard_pestilence);
  o=await t.cmd('0'); ck('0 — прервать', o.includes('Прервано'));
  await t.cmd('допрос 035'); await t.cmd('2'); await t.cmd('1'); o=await t.cmd('3');
  ck('надеть маску — допрос сорван', o.includes('утрачен') && o.includes('Допрос сорван'));
  // ур.3: тревога на время
  await t.cmd('допуск несмотреть');
  o=await t.cmd('задание 3'); ck('учебная тревога началась, таймер', o.includes('15 секунд'));
  await wait(17000); o=t.out(); ck('не успел — провал по таймеру', o.includes('Время вышло') && o.includes('Вы не успели'));
  await t.cmd('задание 3'); await t.cmd('2'); o=await t.cmd('1'); ck('дошёл до двери', o.includes('доктор Нейман'));
  await wait(14000); o=t.out(); ck('не открыл дверь, время вышло — это правильно', o.includes('провёл в другом крыле') && JSON.parse(st['scp-term']).flags.done_drill682);
  o=await t.cmd('допрос 682'); ck('682: «маленькая машина» скрыта до вопроса о ночи', !o.includes('«маленькая машина»'));
  await t.cmd('2'); o=await t.cmd('1'); ck('682: после ночи вопрос про машину появился', o.includes('Что это за «маленькая машина»?'));
  await t.cmd('0');
  // ур.5: разговор с 079, после финала недоступен
  await t.cmd('допуск поветрие'); await t.cmd('допуск 1:1');
  o=await t.cmd('допрос 079'); ck('разговор с 079 на ур.5', o.includes('ЛЮДИ РЕДКО ГОВОРЯТ СО МНОЙ'));
  await t.cmd('4'); o=await t.cmd('1'); ck('обещание: вариант исчезает после ответа', !o.includes('ты не тронешь людей') && JSON.parse(st['scp-term']).flags.promise079);
  await t.cmd('0'); await t.cmd('доклад'); await t.cmd('3'); await t.cmd('4'); await t.cmd('1'); await t.cmd('изолировать'); await t.cmd('изолировать');
  o=await t.cmd('допрос 079'); ck('после финала 079 недоступен', o.includes('недоступно'));
  // перезагрузка: флаги и находки сохранились
  t=mk(st); await t.wake(); o=await t.cmd('задания'); ck('после перезагрузки выполненные задания помнятся', (o.match(/выполнено/g)||[]).length>=3 && !o.includes('не выполнено'));
  o=await t.cmd('набор'); ck('после перезагрузки находки 914 помнятся', o.includes('3 из 30'));
  // английский
  const s2={'scp-lang':'en','scp-term':JSON.stringify({name:'Kim',level:2,seen:2})}; t=mk(s2); await t.wake();
  o=await t.cmd('interview 049'); ck('EN interview', o.includes('A new voice')); await t.cmd('0');
  o=await t.cmd('914 apple very fine'); ck('EN 914', o.includes('smells like home'));
  o=await t.cmd('task 1'); ck('EN task', o.includes('Night rounds'));
  ck('ошибок JS нет', !t.errs.length);
  console.log(R.join('\n')); process.exit(0);
})();
