const { pageHtml } = require('./harness.cjs');
// механики сезонов 2–3: карта сети, память 079, ночные часы главы 6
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
  // ── карта сети и память 079 (глава 4) ──
  const s={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:4,past:{1:'release',2:'expose',3:'foundation'},level:3,seen:3})};
  const t=mk(s); await t.wake();
  let o=await t.cmd('сеть'); ck('сеть: карта показывает найденные узлы', o.includes('КАРТА СЕТИ') && o.includes('Зона-19') && o.includes('Зона-17') && !o.includes('Зона-11'));
  ck('счётчик команд растёт', st(s).cmds>=1);
  o=await t.cmd('допрос 079'); ck('079: без памяти спрашивает «КТО ТЫ?»', o.includes('КТО ТЫ?'));
  o=await t.cmd('3'); ck('079: «Удалите эту запись» → вспомнил', o.includes('ВСПОМНИЛ') && st(s).mem079!=null); await t.cmd('0');
  o=await t.cmd('допрос 079'); ck('079: в пределах 35 команд помнит', !o.includes('КТО ТЫ?') && o.includes('ВСПОМНИЛ')); await t.cmd('0');
  ck('ошибок JS нет (сеть, 079)', !t.errs.length);
  // через 35 команд 079 забывает, неверный ответ — отключение
  const f={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:4,past:{1:'release',2:'expose',3:'foundation'},level:3,seen:3,cmds:40,mem079:2})};
  const u=mk(f); await u.wake();
  o=await u.cmd('допрос 079'); ck('079: через 35 команд снова «КТО ТЫ?»', o.includes('КТО ТЫ?'));
  o=await u.cmd('1'); ck('079: неверный ответ — процесс отключён', o.includes('процесс отключён') && o.includes('ВРЕМЯ ЗНАЮТ ВСЕ'));
  // ── ночные часы главы 6 ──
  const c={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:6,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'committee'},level:3,seen:3,cmds:0,chCmd0:0})};
  const v=mk(c); await v.wake();
  o=await v.cmd('часы'); ck('часы: смена идёт с 22:00', o.includes('На часах смены: 22:0'));
  const c2={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:6,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'committee'},level:3,seen:3,cmds:105,chCmd0:0,clockWin:'l3',clockCmd0:0})};
  const x=mk(c2); await x.wake();
  o=await x.cmd('часы'); ck('часы: в 01:30 — обход медблока', o.includes('Медблок начал обход') && st(c2).flags.clock_6_1530===true);
  const c3={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:6,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'committee'},level:5,seen:5,choice:true,cmds:200,chCmd0:0,clockWin:'choice',clockCmd0:0})};
  const y=mk(c3); await y.wake();
  o=await y.cmd('часы'); ck('часы: в 03:41 без решения — вынужденный финал «Никого»', o.includes('Решения вы так и не приняли') && st(c3).ending==='nobody');
  ck('часы: вынужденный финал без «вы закрываете канал»', o.includes('Канал закрывается сам') && !o.includes('Вы закрываете канал'));
  const cf={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:6,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'committee'},level:3,seen:3,cmds:300,chCmd0:0})};
  const yf=mk(cf); await yf.wake(); await yf.cmd('часы');
  o=await yf.cmd('допуск 35'); ck('после вынужденного финала код главы не повышает допуск', st(cf).ending==='nobody' && st(cf).level===3 && o.includes('Глава уже закончилась'));
  o=await yf.cmd('задания'); ck('после вынужденного финала задания главы закрыты', !/Канал 079[^\n]*не выполнено/.test(o));
  const c5={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:6,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'committee'},level:5,seen:5,choice:true,cmds:40,chCmd0:0,clockWin:'choice',clockCmd0:40})};
  const y5=mk(c5); await y5.wake();
  o=await y5.cmd('часы'); ck('часы: после доклада — 03:30 и минута за команду', o.includes('03:31') && !st(c5).ending);
  const c4={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:6,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'committee'},level:5,seen:5,cmds:5,chCmd0:0,clockWin:'l5',clockCmd0:0})};
  const z4=mk(c4); await z4.wake();
  o=await z4.cmd('часы'); ck('часы: допуск 5 начинается около 02:50 (до 03:41 меньше часа)', o.includes('03:02'));
  o=await z4.cmd('журнал'); ck('журнал: записи по времени, без будущего (03:10 — только после канала)', !o.includes('[03:10]') && o.indexOf('[22:30]') < o.indexOf('[00:45]') && o.indexOf('[00:45]') < o.indexOf('[02:40]'));
  ck('ошибок JS нет (часы)', !v.errs.length && !x.errs.length && !y.errs.length);
  // EN: сеть и часы
  const e={'scp-lang':'en','scp-term':JSON.stringify({name:'Kim',ch:6,past:{1:'isolate',2:'silence',3:'hand',4:'leave',5:'committee'},level:3,seen:3})};
  const z=mk(e); await z.wake();
  o=await z.cmd('network'); ck('EN: network map', o.length>40 && !z.errs.length);
  o=await z.cmd('clock'); ck('EN: clock', /\d\d:\d\d/.test(o) && !z.errs.length);
  // ── глава 7: свои сцены для концовок сезона 2 ──
  const P7=e=>({'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:7,past:{1:'release',2:'expose',3:'foundation',4:'leave',5:'reeves',6:e},level:2,seen:2})});
  const b7=P7('both'); const g=mk(b7); await g.wake();
  o=await g.cmd('допрос нейман'); ck('гл.7 «Обоих»: напарник без памяти', o.includes('Мне сказали, что мы знакомы'));
  o=await g.cmd('1'); ck('гл.7 «Обоих»: одна записка на двоих', o.includes('Одна запись на двоих')); await g.cmd('0');
  const k7=P7('keepself'); const h=mk(k7); await h.wake();
  o=await h.cmd('почта'); ck('гл.7 «Себя»: письма Неймана через 079', o.includes('помнит за нас обоих') && !o.includes('начальник смены'));
  const n7=P7('nobody'); const q=mk(n7); await q.wake();
  o=await q.cmd('почта'); ck('гл.7 «Никого»: назначение архивариусом', o.includes('Ваше личное дело пустое'));
  ck('ошибок JS нет (гл.7)', !g.errs.length && !h.errs.length && !q.errs.length);
  // ── понятный ввод (по итогам плейтеста) ──
  const u1={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',level:2,seen:2})}; const a1=mk(u1); await a1.wake();
  o=await a1.cmd('открой 096'); ck('«открой 096» открывает досье', o.includes('SCP-096'));
  o=await a1.cmd(';ehyfk'); ck('английская раскладка: «;ehyfk» = журнал', o.includes('[03:41]'));
  o=await a1.cmd('dopusk'); ck('транслит: «dopusk» = допуск', !o.includes('Неизвестная команда'));
  o=await a1.cmd('что делать?'); ck('«что делать?» — подсказка', o.includes('[1/') || o.includes('Подсказка') || o.includes('подсказ'));
  o=await a1.cmd('2'); ck('одна цифра вне разговора — объяснение, не «SCP-002 не найден»', o.includes('номер ответа сейчас не нужен'));
  o=await a1.cmd('выход'); ck('«выход» ничего не стирает', o.includes('Выходить не нужно') && !!u1['scp-term']);
  o=await a1.cmd('поиск правило'); ck('поиск ищет по досье', o.includes('[досье'));
  ck('ошибок JS нет (ввод)', !a1.errs.length);
  const u2={'scp-lang':'en','scp-term':JSON.stringify({name:'Kim',ch:9,past:{1:'isolate',2:'silence',3:'hand',4:'remind',5:'reeves',6:'both',7:'hide',8:'takebook'},level:2,seen:2})}; const a2=mk(u2); await a2.wake();
  o=await a2.cmd('clearance duty officer'); ck('EN гл.9: «clearance duty officer» принимается', a2.lv()==='3');
  // ── повторный плейтест: кнопки по ситуации, коды ──
  const u3={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',level:1,seen:1})}; const a3=mk(u3); await a3.wake();
  const chips3=()=>[...a3.d.getElementById('dyn').querySelectorAll('button')].map(b=>b.textContent);
  o=await a3.cmd('допуск412'); ck('«допуск412» слитно принимается', a3.lv()==='2');
  o=await a3.cmd('допуск 412'); ck('старый код — «уже принят», не «НЕВЕРНЫЙ КОД»', o.includes('уже принят') && !o.includes('НЕВЕРНЫЙ'));
  o=await a3.cmd('задания'); ck('список заданий даёт кнопки пунктов', chips3().some(c=>/^1\. /.test(c)));
  o=await a3.cmd('1'); ck('«1» сразу после списка начинает первый пункт', !!st(u3).flags && a3.d.getElementById('prompt').textContent.startsWith('обход'));
  o=await a3.cmd('1'); ck('после провала — кнопка «повторить»', chips3().includes('повторить') && (o.match(/Задание провалено/g)||[]).length===1);
  o=await a3.cmd('подсказка'); await a3.cmd('подсказка'); o=await a3.cmd('подсказка'); ck('последняя подсказка не даёт готовый код (ни текстом, ни кнопкой)', !chips3().some(c=>/^допуск\s+\S/.test(c)) && !o.includes('допуск поветрие'));
  const u4={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',level:3,seen:3})}; const a4=mk(u4); await a4.wake();
  o=await a4.cmd('dopusk povetrie'); ck('код транслитом принимается (povetrie → поветрие)', a4.lv()==='4');
  ck('ошибок JS нет (кнопки, коды)', !a3.errs.length);
  // ── Г5/Г6: списки главы, отметки вопросов, объявление узлов сети ──
  const u5={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:4,past:{1:'release',2:'expose',3:'foundation'},level:2,seen:2})}; const a5=mk(u5); await a5.wake();
  o=await a5.cmd('задания'); ck('гл.4: в заданиях нет материалов сезона 1', !o.includes('обход камеры SCP-173') && !o.includes('682'));
  o=await a5.cmd('допрос'); ck('гл.4: в допросах нет 049/035/682', !o.includes('049') && !o.includes('035'));
  ck('сеть: новый узел объявлен на экране', /Новый узел/.test(o) || st(u5).flags.net_s17===true);
  o=await a5.cmd('допрос охранник'); o=await a5.cmd('1'); o=await a5.cmd('1'); ck('допрос: заданный вопрос помечен', o.includes('уже спрошено'));
  ck('ошибок JS нет (Г5/Г6)', !a5.errs.length);
  // ── Г2: ограниченные попытки обвинения (гл.3), набор номера в задании (гл.8), доклад «с замечаниями» (гл.5) ──
  const u6={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:3,past:{1:'release',2:'expose'},level:3,seen:3})}; const a6=mk(u6); await a6.wake();
  o=await a6.cmd('допуск 1111'); ck('гл.3: неверное обвинение — осталось 2 попытки', o.includes('Осталось попыток: 2'));
  await a6.cmd('допуск 2222'); o=await a6.cmd('допуск 3333'); ck('гл.3: третья ошибка закрывает ввод кода', o.includes('закрыла ввод кода') && st(u6).lockTo>st(u6).cmds);
  o=await a6.cmd('допуск 2207'); ck('гл.3: пока ввод закрыт, верный код не принимается', o.includes('Ввод кода закрыт') && a6.lv()==='3');
  for(let i=0;i<9;i++) await a6.cmd('время');
  o=await a6.cmd('допуск 2207'); ck('гл.3: после паузы верный код принят', a6.lv()==='4');
  const u7={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:8,past:{1:'release',2:'expose',3:'foundation',4:'remind',5:'committee',6:'keepself',7:'tell'},level:2,seen:2})}; const a7=mk(u7); await a7.wake();
  o=await a7.cmd('допуск 4107'); ck('гл.8: код не принимается, пока скан не восстановлен', o.includes('Номер не подтверждён') && st(u7).level===2);
  o=await a7.cmd('задания'); const n8=taskNo(o,'Задание: восстановить скан'); await a7.cmd('задание '+n8);
  o=await a7.cmd('1'); ck('гл.8: номер приказа набирают, вариантов нет', o.includes('Наберите ответ') && !o.includes('П-4107'));
  o=await a7.cmd('журнал'); ck('гл.8: команда во время ввода не тратит попытку', o.includes('Идёт задание') && !o.includes('Осталось попыток'));
  o=await a7.cmd('п-4l07'); ck('гл.8: неверный номер — осталась попытка', o.includes('Осталось попыток: 1'));
  o=await a7.cmd('п-4107'); ck('гл.8: верный номер — скан восстановлен', st(u7).flags.order4107===true);
  o=await a7.cmd('допуск 4107'); ck('гл.8: после задания код принят', st(u7).level===3);
  const u9={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:8,past:{1:'release',2:'expose',3:'foundation',4:'remind',5:'committee',6:'keepself',7:'tell'},level:2,seen:2})}; const a9=mk(u9); await a9.wake();
  o=await a9.cmd('задания'); const m8=taskNo(o,'Задание: восстановить скан'); await a9.cmd('задание '+m8); await a9.cmd('1'); await a9.cmd('1111');
  o=await a9.cmd('2222'); ck('гл.8: провал — восстановление заблокировано', o.includes('заблокирована на 12'));
  o=await a9.cmd('задание '+m8); ck('гл.8: сразу повторить нельзя', o.includes('ещё заблокирована'));
  const u8={'scp-lang':'ru','scp-term':JSON.stringify({name:'Лев',ch:5,past:{1:'release',2:'expose',3:'foundation',4:'remind'},level:4,seen:4,flags:{done_wald:true}})}; const a8=mk(u8); await a8.wake();
  await a8.cmd('доклад'); await a8.cmd('4'); await a8.cmd('4'); o=await a8.cmd('4'); ck('гл.5: неверный доклад принят с замечаниями', o.includes('с замечаниями') && st(u8).choice===true && !st(u8).flags.report5_ok);
  ck('ошибок JS нет (Г2)', !a6.errs.length && !a7.errs.length && !a8.errs.length);
  console.log(R.join('\n')); process.exit(0);
})();
