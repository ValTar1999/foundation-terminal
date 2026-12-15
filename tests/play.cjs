// Клиент пульта: node tests/play.cjs <порт> cmd "<команда>" | click <N> | state
const [port, kind = 'state', ...rest] = process.argv.slice(2);
const http = require('http');
const body = rest.join(' ');
const req = http.request({ host: '127.0.0.1', port, path: '/' + kind, method: kind === 'state' ? 'GET' : 'POST' }, res => {
  let s = ''; res.setEncoding('utf8'); res.on('data', c => s += c); res.on('end', () => {
    const r = JSON.parse(s);
    if (r.error) console.log('ОШИБКА:', r.error);
    if (r.out) console.log(r.out);
    console.log('\n--- глава ' + r.chapter + ' · допуск ' + r.level + ' · ' + (r.goal || '').replace(/^Задача:|^Goal:/, 'цель: '));
    if (r.buttons && r.buttons.length) console.log('--- кнопки: ' + r.buttons.join(' | '));
    if (r.jsErrors && r.jsErrors.length) console.log('!!! JS-ОШИБКИ: ' + r.jsErrors.join(' ; '));
  });
});
req.on('error', e => console.log('Сервер не отвечает (' + e.message + '). Запусти play-server.cjs.'));
req.end(body);
