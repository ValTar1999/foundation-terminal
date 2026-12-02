// Запускает все наборы тестов параллельно. Каждый набор печатает строки «OK …» / «FAIL …».
// Код выхода 1, если есть хоть один FAIL, ошибка или набор не напечатал ни одной проверки.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const only = process.argv.slice(2);
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.cjs') && (!only.length || only.some(o => f.includes(o))));

const runOne = f => new Promise(res => {
  const p = spawn(process.execPath, [path.join(__dirname, f)], { stdio: ['ignore', 'pipe', 'pipe'] });
  let out = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('close', code => res({ f, code, out }));
});

(async () => {
  const t0 = Date.now();
  const results = await Promise.all(files.map(runOne));
  let bad = 0, total = 0;
  for (const r of results) {
    const ok = (r.out.match(/^OK /gm) || []).length;
    const fail = r.out.split('\n').filter(l => /^FAIL /.test(l));
    total += ok + fail.length;
    const broken = r.code !== 0 || fail.length || !ok;
    if (broken) bad++;
    console.log((broken ? '✗ ' : '✓ ') + r.f.padEnd(22) + ok + ' OK' + (fail.length ? ', ' + fail.length + ' FAIL' : ''));
    fail.forEach(l => console.log('    ' + l));
    if (r.code !== 0 || !ok) console.log(r.out.split('\n').slice(-15).join('\n'));
  }
  console.log(`\n${total} проверок, ${bad ? bad + ' наборов с ошибками' : 'всё прошло'} · ${Math.round((Date.now() - t0) / 1000)} с`);
  process.exit(bad ? 1 : 0);
})();
