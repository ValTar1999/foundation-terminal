// Команды аккаунта: «аккаунт», «вход» (почта → код из письма), «выйти», «стереть».
// Почта и код вводятся в ту же строку, что и команды; пока идёт вход, rt.acct = { step, email, type }.
import { S, rt, SAVE_KEY } from '../core/state.js';
import { L, M, ALIAS } from '../core/i18n.js';
import { GATED } from '../core/packs.js';
import { esc, store } from '../core/util.js';
import { sfx } from '../audio/sound.js';
import { line, call, bar, waitFor } from '../ui/output.js';
import { hud } from '../ui/hud.js';
import { cloudOn, accountEmail, access, sendCode, checkCode, signOut, deleteAccount } from '../cloud/cloud.js';
import { dropPacks } from './access.js';
import { restart } from './boot.js';

const LIMIT = 90000; // проверка от ботов может ждать нажатия
// запрос с полосой загрузки: then получает ответ в своей очереди вывода
function ask(label, promise, then) {
  let r = { error: 'net' };
  bar(label, 700);
  waitFor(promise.then(x => { r = x; }, () => {}), LIMIT);
  call(() => then(r));
}
const err = r => { sfx.denied(); line(M('accErr_' + r.error), 'al'); };
const off = () => { if (cloudOn()) return false; line(M('accOff'), 'dim'); return true; };
const email = () => accountEmail().then(e => ({ email: e }));

export function account() {
  if (off()) return;
  ask(M('accLoading'), Promise.all([email(), GATED ? access() : []]).then(([a, open]) => ({ email: a.email, open })), r => {
    if (r.error) return line(M('accNet'), 'al');
    line(r.email ? M('accMail', { email: esc(r.email) }) : M('accAnon'));
    if (GATED) line(M('accSeasons', { list: [M('accFree'), ...r.open.sort().map(s => M('acc_' + s))].join(', ') }));
    line(M(r.email ? 'accMailHow' : 'accAnonHow'), 'dim');
  });
}

export function login() {
  if (off()) return;
  ask(M('accLoading'), email().catch(() => ({ email: null })), r => {
    if (r.email) return line(M('accAlready', { email: esc(r.email) }), 'dim');
    rt.acct = { step: 'email' }; hud();
    line(M('accAsk')); line(M('accAskNote'), 'dim');
  });
}

function send(to) {
  rt.acct = { step: 'wait' }; hud();
  ask(M('accSending'), sendCode(to), r => {
    if (r.error) { rt.acct = { step: 'email' }; err(r); hud(); return; }
    rt.acct = { step: 'code', email: to, type: r.type }; hud();
    line(M('accSent', { email: esc(to) }));
  });
}

// ввод почты или кода
export function acctInput(raw) {
  const a = rt.acct, v = raw.trim(), w = v.toLowerCase();
  if (a.step === 'wait') { line(M('accBusy'), 'dim'); return; }
  if (w === '0' || ALIAS[w] === 'exit') { rt.acct = null; hud(); line(M('accCancel'), 'dim'); return; }
  if (a.step === 'email') {
    if (!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(v) || v.length > 254) { line(M('accBadEmail'), 'al'); return; }
    return send(w);
  }
  if (L().ui.again.includes(w)) return send(a.email);
  const code = v.replace(/[\s-]/g, '');
  if (!/^\d{6}$/.test(code)) { line(M('accBadCode'), 'al'); return; }
  rt.acct = { step: 'wait' }; hud();
  ask(M('accChecking'), checkCode(a.email, code, a.type), r => {
    if (r.error) { rt.acct = a; err(r); hud(); return; }
    rt.acct = null; sfx.granted(); line(M('accIn', { email: esc(a.email) }), 'ok');
    return restart('login'); // терминал загружается заново уже с сохранением аккаунта
  });
}

export function logout() {
  if (off()) return;
  ask(M('accLeaving'), email().then(a => a.email ? signOut() : { anon: true }), r => {
    if (r.anon) return line(M('accOutAnon'), 'dim');
    if (r.error) return err(r);
    wipe(); return restart('out');
  });
}

export function erase() {
  if (off()) return;
  if (!S.eraseArmed) { S.eraseArmed = true; line(M('accEraseWarn')); return; }
  S.eraseArmed = false;
  ask(M('accErasing'), deleteAccount(), r => {
    if (r.error) return err(r);
    wipe(); return restart('erased');
  });
}
// на общем компьютере после выхода не должно остаться ни прогресса, ни купленных глав
function wipe() { store.remove(SAVE_KEY); dropPacks(); }
