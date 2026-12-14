#!/usr/bin/env node
'use strict';
// Собирает веб-демо (demo/bot-bundle.js): тот же код бота + текущая база знаний, работает в браузере без Telegram.
const fs = require('fs');
const path = require('path');
const { readXLSX } = require('../lib/xlsx');
const R = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const sheets = readXLSX(fs.readFileSync(path.join(__dirname, '..', 'kb', 'knowledge_base.xlsx')));
const mod = (name, src) => `__defs[${JSON.stringify(name)}] = function (module, exports, require) {\n${src}\n};`;
const out = `// Сгенерировано tools/build-demo.js — не редактировать вручную
(function () {
const __defs = {}, __cache = { fs: {}, path: {}, './xlsx': { readXLSX() { throw new Error('XLSX в демо не читается'); }, readCSV() {} }, './telegram': { TelegramError: class extends Error { constructor(m, c, d) { super(m + ': ' + c + ' ' + d); this.code = c; } } } };
function __req(n) { if (__cache[n]) return __cache[n].exports || __cache[n]; const m = { exports: {} }; __cache[n] = m; __defs[n](m, m.exports, __req); return m.exports; }
${mod('./texts', R('lib/texts.js'))}
${mod('./kb', R('lib/kb.js'))}
${mod('./bot', R('lib/bot.js'))}
window.RH = { KB: __req('./kb'), Bot: __req('./bot'), SHEETS: ${JSON.stringify(sheets)} };
})();
`;
fs.writeFileSync(path.join(__dirname, '..', 'demo', 'bot-bundle.js'), out);
console.log('demo/bot-bundle.js:', (out.length / 1024).toFixed(0), 'КБ');
