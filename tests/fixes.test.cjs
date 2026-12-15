const { pageHtml } = require('./harness.cjs');
// проверки исправлений по отчёту агента: вход, перезагрузка посреди сцен, ошибочные команды
const { JSDOM } = require('jsdom'); const fs = require('fs'); 
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
function mk(store){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
  Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));const inp=d.getElementById('in');
  const out=()=>d.getElementById('out').textContent;const key=k=>inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}));
  const cmd=async v=>{inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));let same=0,last=-1;for(let i=0;i<200&&same<6;i++){key('x');await wait(150);const L=out().length;same=L===last?same+1:0;last=L;}};
  const wake=async()=>{d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key:'a',bubbles:true}));await wait(7500);};
  return {w,d,errs,out,cmd,wake,inp,has:s=>out().includes(s)};}
(async()=>{
  let st={'scp-lang':'ru'}; let t=mk(st); await t.wake();
  ck('имя: поле ограничено 24 символами', t.inp.getAttribute('maxlength')==='24');
  await t.cmd('помощь'); ck('команда вместо имени — просьба ввести имя', t.has('Сначала введите имя') && !t.has('Добро пожаловать, помощь'));
  await t.cmd('lang en'); ck('смена языка до входа работает', t.has('Interface language: English'));
  await t.cmd('Вера'); ck('вход после этого', t.has('Welcome, Вера'));
  // перезагрузка в середине сцены уровня 3: сохранение с seen=2, level=3
  st={'scp-lang':'ru','scp-term':JSON.stringify({name:'Вера',level:3,seen:2})}; t=mk(st); await t.wake(); await wait(4000);
  ck('после перезагрузки недосмотренная сцена ур.3 показана', t.has('ДОКТОР ЗНАЕТ ИМЯ БОЛЕЗНИ') && JSON.parse(st['scp-term']).seen===3);
  st={'scp-lang':'en','scp-term':JSON.stringify({name:'Vera',level:5,seen:5,choice:true})}; t=mk(st); await t.wake(); await wait(2000);
  ck('после перезагрузки на ур.5 — напоминание о решении', t.has('Awaiting your decision'));
  st={'scp-lang':'en','scp-term':JSON.stringify({name:'Vera',level:3})}; t=mk(st); await t.wake(); await wait(2000);
  ck('старое сохранение без seen не повторяет сцену', !t.has('THE DOCTOR KNOWS'));
  await t.cmd('list'); ck('список: 079 вымаран на ур.3', t.has('SCP-███ — [DATA EXPUNGED]') && !t.has('Old AI'));
  await t.cmd('hello!'); ck('«hello!» работает', t.has('HELLO, VERA'));
  await t.cmd('reset'); await t.cmd('list'); ck('после «reset» и другой команды подтверждение сбрасывается', !!st['scp-term']);
  st={'scp-lang':'ru','scp-term':JSON.stringify({name:'Вера',level:3,seen:3})}; t=mk(st); await t.wake();
  await t.cmd('допуск поветрием'); ck('код 4 в творительном падеже', t.d.getElementById('lvlnum').textContent==='4');
  await t.cmd('кто ты'); ck('«кто ты» на ур.4 — «открой моё дело»', t.has('ОТКРОЙ МОЁ ДЕЛО'));
  await t.cmd('079'); ck('079 на ур.4 открыт, в конце строка автора', t.has('Старый ИИ') && t.has('Оригинал: SCP-079') && t.has('автор неизвестен'));
  await t.cmd('лицензии'); ck('лицензии: с названиями статей и понятиями Фонда', t.has('SCP-173 — «Скульптура» — автор Moto42') && t.has('About the SCP Foundation'));
  ck('ошибок JS нет', !t.errs.length);
  console.log(R.join('\n')); process.exit(0);
})();
