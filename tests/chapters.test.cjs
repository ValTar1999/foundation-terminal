const { pageHtml } = require('./harness.cjs');
const { JSDOM } = require('jsdom'); const fs = require('fs'); 
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
function mk(store){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
  Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));const inp=d.getElementById('in');
  const out=()=>d.getElementById('out').textContent;const key=k=>inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}));
  const cmd=async v=>{const b=out();inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));let same=0,last=-1;for(let i=0;i<200&&same<6;i++){key('x');await wait(150);const L=out().length;same=L===last?same+1:0;last=L;} const a=out(); return a.startsWith(b)?a.slice(b.length):a;};
  const wake=async()=>{d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key:'a',bubbles:true}));await wait(7500);};
  return {w,d,errs,out,cmd,wake,lv:()=>d.getElementById('lvlnum').textContent,chn:()=>d.getElementById('chnum').textContent};}
const st=s=>JSON.parse(s['scp-term']);
async function branchA(){ // RU: изоляция → правда → хаос
  const s={'scp-lang':'ru','scp-term':JSON.stringify({name:'Анна',level:5,seen:5,choice:true,flags:{}})}; const t=mk(s); await t.wake(); const P='[A ru] ';
  let o=await t.cmd('глава 2'); ck(P+'до концовки глава 2 закрыта', o.includes('Сначала завершите главу 1'));
  o=await t.cmd('изолировать'); ck(P+'финал просит подтверждения', o.includes('нельзя отменить') && o.includes('«Изоляция»') && !o.includes('Продолжить историю'));
  o=await t.cmd('изолировать'); ck(P+'концовка гл.1 предлагает главу 2', o.includes('Продолжить историю') && o.includes('глава 2'));
  o=await t.cmd('глава 2'); ck(P+'глава 2: начало после изоляции', o.includes('ПРОБЕЛ В ПАМЯТИ') && o.includes('Вы просыпаетесь в медблоке') && t.lv()==='2' && t.chn()==='2');
  o=await t.cmd('почта'); ck(P+'два письма самому себе: настоящее и поддельное', o.includes('прочитай, когда забудешь') && o.includes('Отправлено:') && o.includes('— дежурный') && o.includes('— Дежурный') && !o.includes('ТЫ НЕ ЗАБЫЛ МЕНЯ'));
  o=await t.cmd('допуск 0740'); ck(P+'код из поддельного письма не подходит', o.includes('НЕВЕРНЫЙ КОД') && t.lv()==='2');
  o=await t.cmd('список'); ck(P+'в главе 2 досье 682 снова закрыто (допуск 2), новые документы видны', o.includes('Личное дело — д-р Ф. Нейман') && o.includes('SCP-682') && o.includes('допуск 3'));
  o=await t.cmd('допрос'); ck(P+'гл.2: допрос 079 «снаружи» скрыт после изоляции; 079 гл.1 скрыт', !o.includes('Входящее соединение') && !o.includes('Разговор с SCP-079') && o.includes('психологом'));
  o=await t.cmd('допуск 03:41'); ck(P+'код 03:41 → допуск 3 + сессия Неймана', t.lv()==='3' && o.includes('река забвения'));
  await t.cmd('допрос 939'); o=await t.cmd('1'); ck(P+'939 голосом Неймана', o.includes('доктор Нейман')); await t.cmd('0');
  o=await t.cmd('допуск лета'); ck(P+'код «лета» → допуск 4 + задание', t.lv()==='4' && o.includes('архив медблока'));
  o=await t.cmd('раскрыть'); ck(P+'раскрыть до приказа нельзя', o.includes('ешения сейчас не требуется'));
  o=await t.cmd('задания'); ck(P+'задание «архив медблока» в списке', o.includes('архив медблока'));
  await t.cmd('задание архив'); // по имени нет — используем номер
  o=await t.cmd('задания'); const m=o.match(/(\d)\. Задание: архив медблока/); const n=m?m[1]:'4';
  o=await t.cmd('задание '+n); ck(P+'задание началось, таймер', o.includes('10 секунд'));
  o=await t.cmd('1'); ck(P+'карточка «ОМЕГА» не предложена без находки', !o.includes('ОМЕГА') && o.includes('уборщика'));
  o=await t.cmd('1'); o=await t.cmd('1'); o=await t.cmd('1');
  ck(P+'архив: забрал папку → приказ, имя трижды, выбор ещё закрыт', o.includes('ПРИКАЗ L-19') && (o.match(/Анна/g)||[]).length>=3 && o.includes('два года назад') && st(s).choice!==true && o.includes('доклад'));
  o=await t.cmd('поиск 03:41'); ck(P+'поиск 03:41: четыре версии записи в смены героя', o.includes('3 года назад · 03:41') && o.includes('3 дня назад · 03:41') && (o.match(/смена: Анна/g)||[]).length===4);
  await t.cmd('доклад'); await t.cmd('1'); await t.cmd('2'); o=await t.cmd('2'); ck(P+'доклад «079» в главе 2 отклонён', o.includes('ДОКЛАД ОТКЛОНЁН') && st(s).choice!==true);
  await t.cmd('доклад'); await t.cmd('3'); await t.cmd('2'); o=await t.cmd('2'); ck(P+'доклад «я сам» принят → выбор', o.includes('Доклад записан') && st(s).choice===true);
  await t.cmd('раскрыть'); o=await t.cmd('раскрыть'); ck(P+'концовка «Правда» с вариантом для изоляции', o.includes('концовка «Правда»') && o.includes('Ночь с 079 вы так и не вспомнили') && !o.includes('ТЫ ВЫБРАЛ ПОМНИТЬ'));
  o=await t.cmd('глава 3'); ck(P+'глава 3: начало после «Правды»', o.includes('ХАОС ИЗНУТРИ') && o.includes('нам нужны люди, которые не молчат'.replace('нам','Нам')) && t.lv()==='3');
  o=await t.cmd('открыть персонал'); ck(P+'документ по имени: персонал', o.includes('Н-2207'));
  await t.cmd('допрос ривз'); o=await t.cmd('3'); ck(P+'Ривз видел Арвен', o.includes('Арвен прошла мимо поста')); await t.cmd('0');
  await t.cmd('допрос арвен'); o=await t.cmd('2'); ck(P+'Арвен: вопрос про 914 открылся', o.includes('режим 1:1')); await t.cmd('0');
  o=await t.cmd('допуск Н-2207'); ck(P+'код Н-2207 → допуск 4, записка', t.lv()==='4' && o.includes('АДОБОВС'));
  o=await t.cmd('допуск свобода'); ck(P+'код «свобода» → допуск 5, перехват', t.lv()==='5' && o.includes('НОЧЬ ОТКРЫТЫХ ДВЕРЕЙ'));
  o=await t.cmd('задания'); const m2=o.match(/(\d)\. Задание: Ночь открытых дверей/);
  await t.cmd('задание '+(m2?m2[1]:'5')); await t.cmd('1'); await t.cmd('2'); o=await t.cmd('2');
  ck(P+'ночь: выполнено → требуется доклад', o.includes('Сектор Б под контролем') && o.includes('доклад') && st(s).choice!==true);
  o=await t.cmd('допрос арвен'); await t.cmd('2'); await t.cmd('1'); o=await t.cmd('3'); ck(P+'Арвен не признаётся, только татуировка', o.includes('рука и змея') && !o.includes('Мы хотим их выпустить')); await t.cmd('0');
  o=await t.cmd('поиск пост 4'); ck(P+'поиск «пост 4»: Ривз и схема ворот', o.includes('схему внешних ворот') && o.includes('Отправлено с:'));
  await t.cmd('доклад'); await t.cmd('1'); await t.cmd('1'); o=await t.cmd('1'); ck(P+'неверный доклад гл.3 не отклоняется, но флага нет', o.includes('Доклад принят к сведению') && o.includes('На пульте три команды') && st(s).choice===true && !st(s).flags.report3_ok);
  o=await t.cmd('хаос'); ck(P+'хаос закрыт без встречи', o.includes('Сначала выйдите на связь'));
  await t.cmd('допрос повстанцы'); await t.cmd('3'); await t.cmd('0');
  await t.cmd('хаос'); o=await t.cmd('хаос'); ck(P+'концовка «Хаос» после встречи, вариант для «Правды»', o.includes('концовка «Хаос»') && o.includes('в другой графе') && o.includes('глава 4') && o.includes('03:41 · смена: Анна · первая ночь'));
  o=await t.cmd('глава 4'); ck(P+'после главы 3 открывается сезон 2 (вступление после «Хаоса»)', o.includes('СЕЗОН 2') && o.includes('Документы, которые сделал Ривз'));
  ck(P+'ошибок JS нет', !t.errs.length);
}
async function branchB(){ // EN: release + promise → silence → foundation
  const s={'scp-lang':'en','scp-term':JSON.stringify({name:'Kim',level:5,seen:5,choice:true,flags:{promise079:true,card_omega:true}})}; const t=mk(s); await t.wake(); const P='[B en] ';
  await t.cmd('release'); await t.cmd('release'); let o=await t.cmd('chapter 2'); ck(P+'ch2 intro after release', o.includes('MEMORY GAP') && o.includes('under Security review'));
  o=await t.cmd('mail'); ck(P+'079 letter plus both self-letters', o.includes('YOU DID NOT FORGET ME') && o.includes('read this when you forget') && o.includes('Sent:</span> 07:40'.replace(/<[^>]+>/g,'')));
  o=await t.cmd('interview'); ck(P+'079 outside interview visible', o.includes('Incoming connection'));
  await t.cmd('interview 079'); o=await t.cmd('3'); ck(P+'079 promise question (flag from ch1)', o.includes('I HAVE NOT TOUCHED')); await t.cmd('0');
  await t.cmd('clearance 0341'); o=await t.cmd('clearance Lethe'); ck(P+'lethe → 4', t.lv()==='4');
  o=await t.cmd('tasks'); const m=o.match(/(\d)\. Task: the infirmary archive/); await t.cmd('task '+(m?m[1]:'4')); await t.cmd('1');
  o=await t.cmd('2'); ck(P+'OMEGA card route (ch1 flag)', o.includes('You are inside'));
  o=await t.cmd('1'); ck(P+'order, then report', o.includes('ORDER L-19') && o.includes('report'));
  await t.cmd('report'); await t.cmd('3'); await t.cmd('2'); o=await t.cmd('2'); ck(P+'EN report accepted', o.includes('Report filed') && st(s).choice===true);
  o=await t.cmd('silence'); ck(P+'confirm asked, other command cancels', o.includes('cannot be undone')); await t.cmd('mail'); o=await t.cmd('silence'); ck(P+'after cancel asks again', o.includes('cannot be undone')); o=await t.cmd('silence'); ck(P+'Silence ending with 079 line', o.includes('ending "Silence"') && o.includes('YOU CHOSE TO FORGET'));
  o=await t.cmd('next'); ck(P+'ch3 intro after silence', o.includes('CHAOS FROM WITHIN') && o.includes('kept his word'));
  o=await t.cmd('clearance arwen'); ck(P+'surname as code', t.lv()==='4' && o.includes('MODEERF'));
  o=await t.cmd('clearance FREEDOM'); ck(P+'freedom → 5', t.lv()==='5');
  o=await t.cmd('tasks'); const m2=o.match(/(\d)\. Task: The Night of Open Doors/); await t.cmd('task '+(m2?m2[1]:'5'));
  await t.cmd('1'); o=await t.cmd('1'); ck(P+'night: sealing Able first fails', o.includes('Task failed'));
  await t.cmd('task '+(m2?m2[1]:'5')); await t.cmd('2'); await t.cmd('2'); o=t.out(); await wait(11500); o=t.out();
  ck(P+'night: not answering the voice (timeout) succeeds', o.includes('the real Reeves') && o.includes('report') && st(s).choice!==true);
  await t.cmd('report'); await t.cmd('2'); await t.cmd('4'); o=await t.cmd('3'); ck(P+'EN ch3 report right → flag', o.includes('Report noted') && st(s).choice===true && st(s).flags.report3_ok===true);
  await t.cmd('foundation'); o=await t.cmd('foundation'); ck(P+'Foundation ending variants: silence + released 079', o.includes('ending "Foundation"') && o.includes('no longer remembering') && o.includes('WAITING') && o.includes('Reeves is detained') && o.includes('03:41 · shift: Kim · first night'));
  ck(P+'past saved', st(s).past['1']==='release' && st(s).past['2']==='silence' && st(s).ch===3);
  ck(P+'no JS errors', !t.errs.length);
}
async function branchC(){ // RU: длань из сохранения + перезагрузка посреди главы
  const s={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:3,past:{1:'isolate',2:'silence'},level:5,seen:5,choice:true})}; let t=mk(s); await t.wake(); const P='[C ru] ';
  let o=t.out(); ck(P+'после перезагрузки на выборе гл.3 — напоминание', o.includes('фонд') && o.includes('длань') && t.chn()==='3');
  await t.cmd('длань'); o=await t.cmd('длань'); ck(P+'концовка «Длань» + вариант для «Молчания»', o.includes('концовка «Длань»') && o.includes('четырнадцати именах') && o.includes('Ривз сдаёт смену как обычно'));
  const s2={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:2,past:{1:'isolate'},level:3,seen:2})}; t=mk(s2); await t.wake(); o=t.out();
  ck(P+'перезагрузка в гл.2: недосмотренная сцена', o.includes('река забвения'));
  const s3={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:99,past:{1:'zzz'},level:9})}; t=mk(s3); await t.wake();
  ck(P+'испорченное сохранение (глава 99) не ломает', !t.errs.length && t.chn()==='9');
  o=await t.cmd('сброс'); o=await t.cmd('сброс'); await wait(2000);
  ck(P+'выход сбрасывает главу', t.chn()==='1');
}
async function branchD(){ // проверки по отчёту второго проверщика
  const P='[D] ';
  const s={'scp-lang':'en','scp-term':JSON.stringify({name:'Kim',ch:3,past:{1:'release',2:'expose'},level:5,seen:5})}; let t=mk(s); await t.wake();
  let o=await t.cmd('tasks'); const m=o.match(/(\d)\. Task: The Night of Open Doors/); await t.cmd('task '+m[1]); o=await t.cmd('3');
  const r=o.match(/Try again: task (\d)/); ck(P+'retry number matches the visible list', r && r[1]===m[1]);
  o=await t.cmd('task '+(r?r[1]:'x')); ck(P+'following the retry text restarts the same task', o.includes('Night of Open Doors') || o.includes('Sector B doors open')); await t.cmd('0');
  o=await t.cmd('106'); ck(P+'no raw [[ markup in 106 at clearance 5', !o.includes('[[') && !o.includes(']]'));
  const s2={'scp-lang':'ru','scp-term':JSON.stringify({name:'Ия',ch:2,past:{1:'isolate'},level:2,seen:2})}; t=mk(s2); await t.wake();
  o=await t.cmd('106'); ck(P+'106 на допуске 2: протокол вымаран, без [[', !o.includes('[[') && !o.includes('ДАННЫЕ УДАЛЕНЫ].]]'));
  o=await t.cmd('открыть лета'); ck(P+'документ: подпись «архив документов», без [[ и без SCP-lethe', !o.includes('SCP-lethe') && !o.includes('[['));
  o=await t.cmd('4471'); ck(P+'«4471» открывает дело Неймана', o.includes('Учётная запись: 4471'));
  o=await t.cmd('список'); ck(P+'гл.2: «Лета» не выдана в списке до допуска 4', !o.includes('«Лета»') && o.includes('Протокол L-19'));
  // подсказки не переносятся между главами
  const s3={'scp-lang':'ru','scp-term':JSON.stringify({name:'Ия',ch:2,past:{1:'isolate'},level:4,seen:4,choice:true,flags:{done_infirmary:true}})}; t=mk(s3); await t.wake();
  o=t.out(); ck(P+'перезагрузка на выборе гл.2 — напоминание о решении', o.includes('Копия приказа L-19 у вас') && o.includes('раскрыть'));
  await t.cmd('подсказка'); await t.cmd('подсказка'); await t.cmd('раскрыть'); await t.cmd('раскрыть'); await t.cmd('глава 3');
  o=await t.cmd('подсказка'); ck(P+'первая подсказка гл.3 — [1/3]', o.includes('[1/3]'));
  // ответ на границе таймера не засчитывается в новом узле
  const s4={'scp-lang':'ru','scp-term':JSON.stringify({name:'Ия',ch:2,past:{1:'isolate'},level:4,seen:4})}; t=mk(s4); await t.wake();
  o=await t.cmd('задания'); const m4=o.match(/(\d)\. Задание: архив медблока/); await t.cmd('задание '+m4[1]);
  for(let i=0;i<150 && !t.out().includes('Время вышло');i++) await wait(100);
  o=await t.cmd('1'); ck(P+'ответ сразу после таймера не засчитан', o.includes('не засчитан') && !o.includes('Задание провалено'));
  await wait(1300); o=await t.cmd('1'); ck(P+'следующий ответ работает: уборщик (первый вариант безопасен)', o.includes('уборщик'));
  ck(P+'ошибок JS нет', !t.errs.length);
}
(async()=>{ await branchA(); await branchB(); await branchC(); await branchD(); console.log(R.join('\n')); process.exit(0); })();
