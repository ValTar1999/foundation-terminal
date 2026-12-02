const { pageHtml } = require('./harness.cjs');
const { JSDOM } = require('jsdom'); const fs = require('fs'); 
const html = pageHtml();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function run(navLangs, expect){
  const store={};
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/',beforeParse(w){
    Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});
    Object.defineProperty(w.navigator,'languages',{value:navLangs}); Object.defineProperty(w.navigator,'language',{value:navLangs[0]});}});
  const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));
  return {w,d,errs,store};
}
(async()=>{
  const R=[];const ck=(n,o)=>R.push((o?'OK   ':'FAIL ')+n);
  let {d}=await run(['ru-RU','ru']); ck('браузер на русском → русский', d.documentElement.lang==='ru' && d.getElementById('in').placeholder.startsWith('коснитесь'));
  ({d}=await run(['ro-RO','ro'])); ck('браузер на румынском → английский по умолчанию', d.documentElement.lang==='en');
  const x=await run(['en-US','en']); d=x.d; const w=x.w;
  const inp=d.getElementById('in'), out=()=>d.getElementById('out').textContent, has=s=>out().includes(s);
  const send=v=>{inp.value=v;d.getElementById('f').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));};
  ck('английский: заставка', has('SITE-19 TERMINAL · STANDBY') && d.title==='Foundation Terminal');
  d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key:'a',bubbles:true})); await wait(7000);
  ck('загрузка на английском', has('Scranton Reality Anchors') && has('Enter your name'));
  send('Agent K'); await wait(4000); ck('вход', has('Welcome, Agent K'));
  send('help'); await wait(4000); ck('help', has('Available commands'));
  send('log'); await wait(4000); ck('log', has('173-D-412'));
  send('clearance 412'); await wait(4000); ck('clearance 412', d.getElementById('lvlnum').textContent==='2' && has('NOW READ YOUR MAIL'));
  send('mail'); await wait(5000); ck('mail', has('first rule of working with 096'));
  send("clearance Don't look at its face"); await wait(14000); ck('clearance 3 «Don\'t look at its face» + breach', d.getElementById('lvlnum').textContent==='3' && has('CONTAINMENT BREACH') && has('THE DOCTOR KNOWS'));
  send('682'); await wait(5000); ck('682 on level 3', has('hydrochloric acid'));
  ck('ошибок JS нет', x.errs.length===0);
  console.log(R.join('\n'), x.errs); process.exit(0);
})();
