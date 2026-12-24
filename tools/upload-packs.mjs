// Загружает packs/ в закрытое хранилище Supabase. Нужны SUPABASE_URL и SUPABASE_SERVICE_KEY.
// Ключ секретный: он хранится только в GitHub → Settings → Secrets → Actions и никогда не попадает в код сайта.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './split.mjs';

const url = (process.env.SUPABASE_URL || '').replace(/\/$/, ''), key = process.env.SUPABASE_SERVICE_KEY;
if (!url || !key) { console.error('Нет SUPABASE_URL или SUPABASE_SERVICE_KEY'); process.exit(1); }
const dir = path.join(ROOT, 'packs');
for (const f of fs.readdirSync(dir)) {
  const r = await fetch(`${url}/storage/v1/object/packs/${f}`, {
    method: 'POST', body: fs.readFileSync(path.join(dir, f)),
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'x-upsert': 'true' }
  });
  if (!r.ok) { console.error(f, r.status, await r.text()); process.exit(1); }
  console.log(f, 'загружен');
}
