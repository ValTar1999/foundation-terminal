// Точка входа «Терминала Фонда».
import './styles.css';
import { initScroll } from './ui/output.js';
import { initAmbient } from './audio/ambient.js';
import { initInput } from './ui/input.js';
import { applyUI } from './ui/hud.js';
import { standby } from './game/boot.js';

initScroll();
initAmbient();
initInput();
applyUI();
standby();
