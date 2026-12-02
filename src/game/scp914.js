// Испытания SCP-914: «914 часы тонко» — предмет из набора + режим → результат; находки копятся (S.found).
import { S, save, setFlag } from '../core/state.js';
import { TF, D, LANGS, L, M, fmt } from '../core/i18n.js';
import { norm } from '../core/util.js';
import { sfx } from '../audio/sound.js';
import { line, lines, call, bar } from '../ui/output.js';

export function parse914(words) {
  const all = norm(words.join(' '));
  // все названия режимов на всех языках; самое длинное совпадение в конце — «очень тонко» раньше, чем «тонко»
  const names = D.modes.flatMap(m => LANGS.flatMap(c => (TF[c].modes[m] || []).map(nm => [norm(nm), m]))).sort((a, b) => b[0].length - a[0].length);
  const hit = names.find(([nm]) => all.endsWith(nm));
  if (!hit) return { item: null, mode: null };
  const itemWord = all.slice(0, all.length - hit[0].length);
  const item = D.items.find(it => LANGS.some(c => (TF[c].items[it] || { words: [] }).words.map(norm).includes(itemWord)));
  return { item, mode: hit[1] };
}

const count = () => line(M('t914Count', { n: S.found.length, of: D.items.length * D.modes.length }), 'dim');

export function experiment(words) {
  if (S.level < D.min914) { sfx.denied(); line(M('t914Low', { n: D.min914 }), 'al'); return; }
  const { item, mode } = parse914(words);
  if (!mode) { line(M('t914Mode'), 'dim'); return; }
  if (!item) { line(M('t914Item'), 'dim'); kit(); return; }
  const key = item + ':' + mode, r = L().results[item][mode], fx = (D.r914[key] || {});
  bar(M('t914Run', { item: L().items[item].name, mode: L().modes[mode][0] }), 2000);
  call(() => { if (!S.found.includes(key)) { S.found.push(key); save(); } if (fx.set) setFlag(fx.set); });
  lines(r.map(l => fmt(l)));
  call(count);
}

export function kit() {
  line(M('kitHead'));
  line('  ' + D.items.map(it => L().items[it].name).join(' · '));
  line(M('kitHow'), 'dim');
  count();
}
