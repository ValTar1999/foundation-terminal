// Личные номера: у каждого игрока свои последние цифры в трёх кодах, поэтому чужой ответ из интернета не подходит.
// Меняются сразу везде — в текстах, подсказках и проверке кода, — так что загадка решается как обычно.
// Число игрока (seed) лежит в сохранении. seed = 0 — номера из сценария (старые сохранения и сборка без облака).

// base — номер из сценария; первые две цифры постоянны (их видно на стёртом пропуске «Л-44··» и в скане «П-4l07»)
export const NUMBERS = [
  { base: '4471', pre: '44' }, // учётная запись Неймана и пропуск лаборанта (главы 2, 4–6)
  { base: '1717', pre: '17' }, // табельный номер Вальд (глава 6)
  { base: '4107', pre: '41', scan: '4l' } // приказ П-41·· (глава 8); в скане единица распознана как «l»
];
// 1703 — номер терминала, 1730 — объект SCP: такие окончания не выдаём, чтобы не путать игрока
const SKIP = ['03', '30'];
const TAILS = Array.from({ length: 80 }, (_, i) => String(i + 20)).filter(t => !SKIP.includes(t));

export const newSeed = () => 1 + Math.floor(Math.random() * 0x7ffffffe);

const mix = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
export const tailsFor = seed => NUMBERS.map((x, i) => seed ? TAILS[mix(seed + i * 7919) % TAILS.length] : x.base.slice(2));

// служебные имена (флаги, узлы: 'order4107') не меняются: от них зависят сохранения
const isId = s => /^[a-z]\w*$/i.test(s);

// заменить номера во всех строках и выражениях дерева данных; дерево меняется на месте
export function rewrite(root, from, to) {
  const pairs = [];
  NUMBERS.forEach((x, i) => {
    if (from[i] === to[i]) return;
    pairs.push([x.pre + from[i], x.pre + to[i]]);
    if (x.scan) pairs.push([x.scan + from[i], x.scan + to[i]]);
  });
  if (!pairs.length) return root;
  const map = Object.fromEntries(pairs);
  const re = new RegExp('(?<!\\d)(' + pairs.map(p => p[0]).join('|') + ')(?!\\d)', 'g');
  const str = s => s.replace(re, m => map[m]);
  const walk = o => {
    Object.keys(o).forEach(k => {
      if (k === 'gate') return; // версии пакетов — не номера
      const v = o[k];
      if (typeof v === 'string') { if (!isId(v)) o[k] = str(v); }
      else if (v instanceof RegExp) { const s = str(v.source); if (s !== v.source) o[k] = new RegExp(s, v.flags); }
      else if (v && typeof v === 'object') walk(v);
    });
  };
  walk(root);
  return root;
}
