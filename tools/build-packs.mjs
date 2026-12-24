// Собирает пакеты платных глав в packs/: s2.<версия>.json и s3.<версия>.json.
// Запуск: npm run packs. Папка packs/ не попадает ни на сайт, ни в git.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadSources, split } from './split.mjs';

const { packs, gate } = split(await loadSources());
const out = path.join(ROOT, 'packs');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
for (const [s, text] of Object.entries(packs)) {
  const f = `${s}.${gate[s]}.json`;
  fs.writeFileSync(path.join(out, f), text);
  console.log(f, Math.round(text.length / 1024) + ' КБ');
}
