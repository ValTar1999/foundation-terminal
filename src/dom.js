// Ссылки на элементы страницы. Модуль загружается после разбора HTML (type="module" работает как defer).
const $ = id => document.getElementById(id);

export const out = $('out');          // экран терминала
export const inp = $('in');           // строка ввода
export const form = $('f');
export const promptEl = $('prompt');
export const screenEl = document.querySelector('.screen');
export const srLog = $('sr');         // скрытый журнал для экранного диктора
export const dynEl = $('dyn');        // кнопки под экраном, меняются по ситуации
export const goalEl = $('goal');      // строка «что делать сейчас»
export const sndBtn = $('snd');
export const ambBtn = $('amb');
export const lngBtn = $('lng');
export { $ };
