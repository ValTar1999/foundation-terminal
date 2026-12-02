const { pageHtml } = require('./harness.cjs');
const { JSDOM } = require('jsdom'); const fs = require('fs'); 
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
function mk(store){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
  Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));
  const inp=d.getElementById('in');
  const out=()=>d.getElementById('out').textContent;
  const key=k=>inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}));
  // команда + допечатка: жмём клавишу, пока вывод не закончится
  const cmd=async v=>{inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
    let same=0,last=-1; for(let i=0;i<200&&same<6;i++){key('x');await wait(150);const L=out().length;same=L===last?same+1:0;last=L;} };
  return {w,d,errs,out,cmd,has:s=>out().includes(s)};
}
async function play(lang, ending){
  const store={'scp-lang':lang}; const t=mk(store); const {d,cmd,has,out}=t; const ru=lang==='ru';
  d.body.dispatchEvent(new t.w.KeyboardEvent('keydown',{key:'a',bubbles:true})); await wait(7000);
  await cmd('Тестер'); const lv=()=>d.getElementById('lvlnum').textContent; const P=`[${lang}/${ending}] `;
  await cmd('ls'); ck(P+'скрытая ls без спойлера 079', has('███.lnk') && !has('079.lnk'));
  await cmd(ru?'кто ты?':'who are you?'); ck(P+'«кто ты?» с вопросом — голос, не карточка', has(ru?'ТОТ, КТО ПОМОГАЕТ':'THE ONE WHO HELPS'));
  await cmd('scp 173'); ck(P+'«scp 173» открывает досье', has(ru?'Приложение 173-Д':'Addendum 173-D'));
  await cmd('96'); ck(P+'«96» = 096', (out().match(/SCP-096 — /g)||[]).length>=1);
  await cmd(ru?'открыть':'open'); ck(P+'«открыть» без номера', has(ru?'Укажите номер объекта':'Enter an object number'));
  await cmd(ru?'подсказка':'hint'); await cmd(ru?'подсказка':'hint'); await cmd(ru?'подсказка':'hint'); await cmd(ru?'подсказка':'hint');
  ck(P+'подсказки ур.1: 3 ступени, дальше не растут', has('[1/3]') && has('[2/3]') && (out().split('[3/3]').length-1)===2 && has(ru?'допуск 412':'clearance 412'));
  await cmd(ru?'о проекте':'about'); ck(P+'о проекте', has(ru?'интерактивная история':'interactive story'));
  await cmd(ru?'лицензии':'credits'); ck(P+'лицензии: все авторы', has('Tanhony') && has('thedeadlymoose') && has(ru?'автор неизвестен':'author unknown'));
  await cmd(ru?'список':'list'); ck(P+'список: архив отдельным блоком', has(ru?'Открытый архив':'Open archive') && has('SCP-5000') && out().lastIndexOf('SCP-1471') < out().lastIndexOf(ru?'Открытый архив':'Open archive'));
  await cmd('1000'); ck(P+'архив 1000 на ур.1 — тайна скрыта', has(ru?'Снежный человек':'Bigfoot') && !has(ru?'всё сказанное выше — ложь':'everything above is a lie'));
  await cmd(ru?'привет':'hello'); ck(P+'привет на ур.1 — без голоса 079', !has(ru?'ПРИВЕТ, ТЕСТЕР':'HELLO, ТЕСТЕР'));
  await cmd('079'); ck(P+'079 раньше времени: обычный отказ без названия', (()=>{const tail=out().slice(-300);return tail.includes(ru?'ДАННЫЕ УДАЛЕНЫ':'DATA EXPUNGED') && !tail.includes(ru?'Старый ИИ':'Old AI') && !tail.includes(ru?'НЕ СЕЙЧАС':'NOT NOW');})());
  await cmd('3000'); ck(P+'3000 зашифрован', has(ru?'зашифрован':'encrypted'));
  await cmd(ru?'допуск 412':'clearance 412'); ck(P+'уровень 2 + голос', lv()==='2' && has(ru?'ТЕПЕРЬ ЧИТАЙ ПОЧТУ':'NOW READ YOUR MAIL'));
  await cmd(ru?'привет':'hello'); ck(P+'привет на ур.2 — 079 отвечает по имени', has(ru?'ПРИВЕТ, ТЕСТЕР':'HELLO, ТЕСТЕР'));
  await cmd('914'); ck(P+'досье 914 — половинка ключа', has(ru?'часть А — 74':'part B — 91'));
  await cmd(ru?'расшифровать 1111':'decrypt 1111'); ck(P+'неверный ключ', has(ru?'Ключ не подошёл':'Key rejected'));
  await cmd(ru?'расшифровать 7491':'decrypt 7491'); await cmd('3000'); ck(P+'3000 расшифрован и открыт', has(ru?'Ананташеша':'Anantashesha') && has(ru?'ГЛАВА 2':'CHAPTER 2'));
  await cmd(ru?'почта':'mail'); ck(P+'письмо 1', has(ru?'первое правило работы с 096':'first rule of working with 096'));
  await cmd(ru?'допуск не смотреть':"clearance don't look"); ck(P+'уровень 3: прорыв + подсказка', lv()==='3' && has(ru?'ДОКТОР ЗНАЕТ':'THE DOCTOR KNOWS') && !d.body.classList.contains('breach'));
  await cmd('049'); ck(P+'049: Поветрие раскрыто', has(ru?'«Поветрием»':'"the Pestilence"'));
  await cmd(ru?'журнал':'log'); ck(P+'журнал: запись восстановилась', has(ru?'снова восстановилась':'restored itself'));
  await cmd(ru?'допуск Поветрие':'clearance Pestilence'); ck(P+'уровень 4 + письмо от «друга»', lv()==='4' && has(ru?'ПОЧТИ У ЦЕЛИ':'ALMOST THERE'));
  await cmd(ru?'почта':'mail'); ck(P+'письмо с подсказкой 914', has(ru?'один к одному':'one to one'));
  await cmd('079'); ck(P+'079 частично на ур.4', has(ru?'микрокомпьютер 1978':'1978 microcomputer') && d.querySelectorAll('#out .red').length>0);
  await cmd(ru?'изолировать':'isolate'); ck(P+'изолировать до финала — нельзя', has(ru?'решение по узлу 15-079 не запрошено':'no decision on node 15-079'));
  await cmd(ru?'допуск 1:1':'clearance 1:1'); ck(P+'уровень 5: приказ O5 + выбор', lv()==='5' && has(ru?'ПРИОРИТЕТНОЕ СООБЩЕНИЕ':'PRIORITY MESSAGE') && d.getElementById('in').placeholder.startsWith(ru?'изолировать':'isolate'));
  await cmd('079'); ck(P+'079 полностью: разоблачение', has(ru?'Источник — узел 15-079':'Source: node 15-079'));
  await cmd('1000'); ck(P+'архив 1000 на ур.5 — тайна раскрыта', has(ru?'всё сказанное выше — ложь':'everything above is a lie'));
  await cmd(ru?'подсказка':'hint'); ck(P+'подсказка на ур.5 — про выбор', has(ru?'откройте досье':'open file'));
  const st5=JSON.parse(store['scp-term']); ck(P+'сцены отмечены просмотренными', st5.seen===5);
  await cmd(ru?'кто ты':'who are you'); ck(P+'«кто ты» на ур.5', has(ru?'ТЫ УЖЕ ЗНАЕШЬ. 079':'YOU ALREADY KNOW. 079'));
  await cmd(ru?(ending==='isolate'?'изолировать':'освободить'):ending); 
  ck(P+'концовка', ending==='isolate'? has(ru?'концовка «Изоляция»':'ending "Isolation"') && has(ru?'Я ПОДОЖДУ':'I WILL WAIT') : has(ru?'концовка «Свобода»':'ending "Freedom"') && has(ru?'— П. Х.':'— C. I.'));
  ck(P+'после концовки нет тревоги', !d.body.classList.contains('breach'));
  await cmd(ru?'освободить':'release'); ck(P+'повторный выбор — глава пройдена', has(ru?'Глава 1 пройдена':'Chapter 1 complete'));
  await cmd(ru?'подсказка':'hint'); ck(P+'подсказка после финала', has(ru?'Глава пройдена':'Chapter complete') || has(ru?'Глава 1 пройдена':'Chapter 1 complete'));
  await cmd(ru?'допуск 1':'clearance 1'); ck(P+'выше 5 нельзя', has(ru?'высшем уровне':'highest clearance'));
  const st=JSON.parse(store['scp-term']); ck(P+'сохранено: уровень, концовка, секрет', st.level===5&&st.ending===ending&&st.secret===true);
  // перезагрузка: сохранённое состояние подхватывается
  const t2=mk(store); t2.d.body.dispatchEvent(new t2.w.KeyboardEvent('keydown',{key:'a',bubbles:true})); await wait(7500);
  await t2.cmd(ru?'список':'list'); ck(P+'после перезагрузки 3000 в списке', t2.has('SCP-3000'));
  ck(P+'после концовки подсказка в поле обычная', !t.d.getElementById('in').placeholder.startsWith(ru?'изолировать':'isolate'));
  await t2.cmd(ru?'привет':'hello'); ck(P+'после концовки 079 молчит', t2.has(ending==='isolate'?(ru?'[нет ответа]':'[no response]'):(ru?'[процесс не найден':'[process not found')));
  await t2.cmd(ru?'изолировать':'isolate'); ck(P+'после перезагрузки концовка помнится', t2.has(ru?'Глава 1 пройдена':'Chapter 1 complete'));
  ck(P+'ошибок JS нет', !t.errs.length && !t2.errs.length);
}
(async()=>{ await play('ru','isolate'); await play('en','release'); console.log(R.join('\n')); process.exit(0); })();
