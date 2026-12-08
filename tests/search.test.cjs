const { pageHtml } = require('./harness.cjs');
// команда «поиск»: журнал, почта и архив, который в «журнале» не виден
const { JSDOM } = require('jsdom');
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
function mk(store){const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
  Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));const inp=d.getElementById('in');
  const out=()=>d.getElementById('out').textContent;const key=k=>inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}));
  const cmd=async v=>{const before=out().length;inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));let same=0,last=-1;for(let i=0;i<200&&same<6;i++){key('x');await wait(120);const L=out().length;same=L===last?same+1:0;last=L;}return out().slice(before);};
  const wake=async()=>{d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key:'a',bubbles:true}));await wait(7500);};
  return {w,d,errs,out,cmd,wake};}
(async()=>{
  let t=mk({'scp-lang':'ru'}); await t.wake(); await t.cmd('Тестер');
  let o=await t.cmd('журнал'); ck('архив не виден в журнале', !o.includes('архив ·') && o.includes('03:41'));
  o=await t.cmd('поиск аб'); ck('слишком короткий запрос — подсказка', o.includes('не короче трёх знаков'));
  o=await t.cmd('поиск зебра'); ck('ничего не найдено', o.includes('ничего не найдено'));
  o=await t.cmd('поиск тестер'); ck('своё имя находит старую смену', o.includes('[архив]') && o.includes('Ночная смена: Тестер') && o.includes('3 года назад'));
  ck('записи выше допуска не видны', !o.includes('1 месяц назад'));
  o=await t.cmd('поиск 03:41'); ck('03:41 находит журнал', o.includes('[журнал]') && o.includes('Напоминание новичкам'));
  o=await t.cmd('найти ТЕСТЕР'); ck('синоним и регистр', o.includes('Ночная смена: Тестер'));
  o=await t.cmd('поиск 19-Б-07'); ck('подсказка из консоли: поиск по номеру терминала', o.includes('Ночная смена: Тестер'));
  o=await t.cmd('помощь'); ck('поиск есть в помощи', o.includes('поиск <слово>'));
  await t.cmd('допуск 412');
  o=await t.cmd('поиск тестер'); ck('на допуске 2 — вторая запись', o.includes('1 месяц назад') && o.includes('Найдено записей по запросу «тестер»: 2'));
  o=await t.cmd('поиск опять вы'); ck('уборщик в журнале', o.includes('Опять вы?'));
  let e=mk({'scp-lang':'en'}); await e.wake(); await e.cmd('Tester');
  o=await e.cmd('search tester'); ck('EN: name finds the old shift', o.includes('[archive]') && o.includes('Night shift: Tester'));
  o=await e.cmd('find 03:41'); ck('EN: 03:41 found in log', o.includes('[log]') && o.includes('Reminder for new hires'));
  ck('ошибок JS нет', !t.errs.length && !e.errs.length);
  console.log(R.join('\n')); process.exit(0);
})();
