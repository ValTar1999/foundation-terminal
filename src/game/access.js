// Загрузка сохранения и платных глав: что взять — локальную или облачную копию, есть ли доступ к нужному сезону.
import { S, rt, SAVE_KEY } from '../core/state.js';
import { D, M } from '../core/i18n.js';
import { parseSave, lastCh } from '../core/chapters.js';
import { GATED, seasonOf, chReady, addPack, cachedPack, cachePack, dropPacks, personalize } from '../core/packs.js';
import { store } from '../core/util.js';
import { cloudOn, pull, access, downloadPack } from '../cloud/cloud.js';
import { pickSave } from '../cloud/merge.js';
import { line } from '../ui/output.js';

const RANGE = { s2: '4–6', s3: '7–9' };
export const rawLocal = () => { try { return JSON.parse(store.get(SAVE_KEY) || 'null'); } catch (e) { return null; } };
const valid = d => !!d && typeof d === 'object' && typeof d.name === 'string' && !!d.name.trim();
const chOfRaw = d => Math.min(lastCh(), Math.max(1, parseInt(d.ch, 10) || 1));
// сохранение до разбора — только то, что нужно для выбора: глава может быть ещё не загружена
const obj = x => x && typeof x === 'object' ? x : {};
const peek = d => valid(d) ? { ch: chOfRaw(d), past: obj(d.past), level: parseInt(d.level, 10) || 1, ending: d.ending, flags: obj(d.flags), found: Array.isArray(d.found) ? d.found : [], t: Number(d.t) || 0 } : null;

// выбранное сохранение: { raw, fromCloud } или null
export function choose(local, remote) {
  const w = pickSave(peek(local), peek(remote));
  return w ? { raw: w === 'remote' ? remote : local, fromCloud: w === 'remote' } : null;
}

// получить главы сезона, к которому относится глава ch: 'ok' | 'locked' | 'net'
export async function loadSeason(ch) {
  const s = seasonOf(ch);
  if (!s || chReady(ch)) return 'ok';
  let open = null; try { open = await access(); } catch (e) {} // нет сети — остаётся копия в браузере
  if (open && !open.includes(s)) { store.remove('scp-pack-' + s); return 'locked'; }
  let text = cachedPack(s);
  if (!text) {
    if (!open) return 'net';
    try { text = await downloadPack(s, D.gate[s]); } catch (e) { return 'net'; }
    cachePack(s, text);
  }
  try { addPack(text); return 'ok'; } catch (e) { store.remove('scp-pack-' + s); return 'net'; }
}

// перед загрузкой терминала: облачная копия и главы, на которых остановился игрок
export async function prepare() {
  rt.cloudRaw = null; rt.packState = null;
  if (cloudOn()) { try { rt.cloudRaw = await pull(); } catch (e) {} }
  if (!GATED) return;
  const c = choose(rawLocal(), rt.cloudRaw);
  if (c && !chReady(chOfRaw(c.raw))) rt.packState = await loadSeason(chOfRaw(c.raw));
}

// поставить сохранение в игру. Если его глава закрыта, терминал стоит в конце последней открытой главы,
// а само сохранение ждёт нетронутым (rt.held) — вернётся, когда появится доступ
export function restore(raw) {
  personalize(Number.isInteger(raw.seed) && raw.seed > 0 && raw.seed <= 0x7fffffff ? raw.seed : 0);
  const ch = chOfRaw(raw);
  if (chReady(ch)) { rt.held = null; return parseSave(raw); }
  let c = ch - 1; while (!chReady(c)) c--;
  const dc = c > 1 ? D.ch[c] : D, end = obj(raw.past)[c];
  rt.held = { raw, ch };
  return parseSave(Object.assign({}, raw, { ch: c, level: dc.maxLevel, seen: dc.maxLevel, choice: true, ending: dc.choices.includes(end) ? end : dc.choices[0] }));
}

export function lockedLines(state, ch) {
  const v = { list: RANGE[seasonOf(ch)], ch };
  if (state !== 'locked') { line(M('packNet', v), 'al'); return; }
  line(M('packLocked', v)); line(M('packHow'), 'dim');
  if (rt.held) line(M('packHeld', v), 'dim');
}
export const packBar = ch => M('packLoading', { list: RANGE[seasonOf(ch)] });
export { dropPacks };
