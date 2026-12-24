// Делит игру на открытую часть (главы 1–3) и два пакета: s2 (главы 4–6) и s3 (главы 7–9).
// Исходники не меняются: story.js, ru.js и en.js остаются целыми, деление происходит при сборке.
import { createHash } from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const ROOT = path.resolve(import.meta.dirname, '..');
const SEASONS = { s2: [4, 5, 6], s3: [7, 8, 9] };

export async function loadSources(stamp = Date.now()) {
  const get = async f => (await import(pathToFileURL(path.join(ROOT, f)).href + '?t=' + stamp)).default;
  return { D: await get('src/data/story.js'), en: await get('src/lang/en.js'), ru: await get('src/lang/ru.js') };
}

const pick = (o, keys) => Object.fromEntries(Object.keys(o).filter(k => keys.has(k)).map(k => [k, o[k]]));
const omit = (o, keys) => Object.fromEntries(Object.keys(o).filter(k => !keys.has(k)).map(k => [k, o[k]]));

// RegExp в JSON
export const toJSON = v => JSON.stringify(v, (k, x) => x instanceof RegExp ? { $re: [x.source, x.flags] } : x);
// объект → исходный код модуля (с выражениями и функциями)
export function toSource(v) {
  if (v instanceof RegExp || typeof v === 'function') return v.toString();
  if (Array.isArray(v)) return '[' + v.map(toSource).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).map(k => JSON.stringify(k) + ':' + toSource(v[k])).join(',') + '}';
  return v === undefined ? 'undefined' : JSON.stringify(v);
}

export function split({ D, en, ru }) {
  const langs = { en, ru }, packs = {};
  const paid = new Set();
  const shared = ['net', 'mem079']; // карта сети и память 079 нужны в обоих сезонах
  for (const [s, chs] of Object.entries(SEASONS)) {
    const inS = x => chs.includes(x.ch || 1);
    const ch = new Set(chs.map(String));
    const files = new Set(Object.keys(D.files).filter(k => inS(D.files[k])));
    const dialogs = new Set(Object.keys(D.dialogs).filter(k => inS(D.dialogs[k])));
    [...files, ...dialogs].forEach(k => paid.add(k));
    const part = o => ({ ch: pick(o.ch, ch), files: pick(o.files, files), dialogs: pick(o.dialogs, dialogs), ...pick(o, new Set(shared)) });
    packs[s] = { D: part(D), en: part(en), ru: part(ru) };
  }
  const paidCh = new Set(Object.values(SEASONS).flat().map(String));
  const open = o => ({ ...omit(o, new Set(shared)), ch: omit(o.ch, paidCh), files: omit(o.files, paid), dialogs: omit(o.dialogs, paid) });
  const json = Object.fromEntries(Object.entries(packs).map(([s, p]) => [s, toJSON(p)]));
  const gate = Object.fromEntries(Object.entries(json).map(([s, t]) => [s, createHash('sha256').update(t).digest('hex').slice(0, 10)]));
  const base = { D: { ...open(D), total: 9, gate, net: { from: D.net.from, nodes: [] } }, en: open(langs.en), ru: open(langs.ru) };
  return { base, packs: json, gate };
}
