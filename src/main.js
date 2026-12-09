// Точка входа «Терминала Фонда».
// шрифты лежат на нашем сайте (без Google Fonts): латиница, расширенная латиница, кириллица
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-ext-400.css';
import '@fontsource/ibm-plex-mono/cyrillic-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-ext-600.css';
import '@fontsource/ibm-plex-mono/cyrillic-600.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-ext-400.css';
import '@fontsource/ibm-plex-sans/cyrillic-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-ext-600.css';
import '@fontsource/ibm-plex-sans/cyrillic-600.css';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/caveat/cyrillic-600.css'; // записка охраны на мониторе
import './styles.css';
import { initScroll } from './ui/output.js';
import { initAmbient } from './audio/ambient.js';
import { initInput } from './ui/input.js';
import { applyUI } from './ui/hud.js';
import { standby } from './game/boot.js';
import { L } from './core/i18n.js';
import { hooks } from './core/state.js';
import { queuePush, clearRemote } from './cloud/cloud.js';

initScroll();
initAmbient();
initInput();
applyUI();
// облачные сохранения: каждое сохранение уходит в очередь, сброс стирает облачную копию (без ключей — ничего не делает)
hooks.save.push(queuePush);
hooks.reset.push(clearRemote);
standby();

// для тех, кто открыл консоль браузера: голос 079 (тексты — в lang/*.js → console). В тестах (jsdom) молчит.
if (!/jsdom/i.test(navigator.userAgent)) (L().console || []).forEach(l => console.log('%c' + l, 'color:#ffb347;font-family:monospace;font-size:13px'));
