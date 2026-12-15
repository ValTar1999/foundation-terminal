export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// код допуска приводится к одному виду: строчные буквы, без пробелов, апострофов и дефисов
export const normCode = c => c.toLowerCase().replace(/[\s'’`\-_.,!]+/g, '');
// слова для испытаний 914: то же, плюс кавычки и вопросительные знаки
export const norm = x => x.toLowerCase().replace(/[\s'’`\-_.,!?«»"]+/g, '');

// расстояние Левенштейна — для подсказки при опечатке
export function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// localStorage может быть недоступен (приватный режим, запрет cookies) — терминал работает и без него
export const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  remove(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

// латиница → кириллица для кодов, набранных транслитом: «povetrie» → «поветрие», «leta» → «лета»
const TR = [['shch', 'щ'], ['sch', 'щ'], ['zh', 'ж'], ['ch', 'ч'], ['sh', 'ш'], ['ya', 'я'], ['yu', 'ю'], ['yo', 'ё'], ['ts', 'ц'], ['kh', 'х'],
  ['a', 'а'], ['b', 'б'], ['v', 'в'], ['g', 'г'], ['d', 'д'], ['e', 'е'], ['z', 'з'], ['i', 'и'], ['j', 'й'], ['y', 'ы'], ['k', 'к'], ['l', 'л'], ['m', 'м'],
  ['n', 'н'], ['o', 'о'], ['p', 'п'], ['r', 'р'], ['s', 'с'], ['t', 'т'], ['u', 'у'], ['f', 'ф'], ['h', 'х'], ['c', 'ц'], ['w', 'в'], ['x', 'кс'], ['q', 'к']];
export const toCyr = s => { let o = '', i = 0; while (i < s.length) { const t = TR.find(([a]) => s.startsWith(a, i)); if (t) { o += t[1]; i += t[0].length; } else o += s[i++]; } return o; };
