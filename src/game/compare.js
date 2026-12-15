// Сверка почерка: «сверить запись лаборант». Образцы и их приметы — в story.js (DC().samples),
// названия образцов и примет — в языковых файлах (CH().samples, CH().traits).
import { M } from '../core/i18n.js';
import { DC, CH } from '../core/chapters.js';
import { line, lines, bar } from '../ui/output.js';

const sampleOf = w => {
  const T = CH().samples || {};
  return Object.keys(DC().samples || {}).find(k => k === w || (T[k] && (T[k].words || []).includes(w)));
};

export function compare(args) {
  const S = DC().samples || {}, T = CH().samples || {}, TR = CH().traits || {};
  if (!Object.keys(S).length) { line(M('cmpNone'), 'dim'); return; }
  const list = () => { line(M('cmpHead')); Object.keys(S).forEach(k => line('  <span class="cmd">' + T[k].words[0] + '</span> — ' + T[k].name)); const ks = Object.keys(S); line(M('cmpHow', { a: T[ks[0]].words[0], b: T[ks[1] || ks[0]].words[0] }), 'dim'); };
  if (args.length < 2) return list();
  const a = sampleOf(args[0]), b = sampleOf(args[1]);
  if (!a || !b) { line(M('cmpUnknown'), 'dim'); return list(); }
  if (a === b) { line(M('cmpSame'), 'dim'); return; }
  bar(M('cmpRun'), 900);
  const same = S[a].filter(t => S[b].includes(t));
  line('<span class="hd">' + T[a].name + '</span> ⟷ <span class="hd">' + T[b].name + '</span>');
  const all = Array.from(new Set(S[a].concat(S[b])));
  lines(all.map(t => (same.includes(t) ? '  <span class="ok">✓ ' : '  <span class="dim">✗ ') + TR[t] + '</span>'));
  line(M(same.length === all.length ? 'cmpFull' : same.length >= 3 ? 'cmpMatch' : same.length ? 'cmpPartial' : 'cmpNo', { n: same.length }), same.length === all.length ? 'ok' : '');
}
