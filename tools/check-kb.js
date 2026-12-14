#!/usr/bin/env node
'use strict';
// Проверка базы знаний перед загрузкой: node tools/check-kb.js [путь к XLSX | папка с CSV | ссылка]
const path = require('path');
const KB = require('../lib/kb');
const src = process.argv[2] || process.env.KB_SOURCE || path.join(__dirname, '..', 'kb', 'knowledge_base.xlsx');
KB.load(src).then(kb => {
  console.log(`Источник: ${src}\nКатегорий: ${kb.cats.length}, вопросов: ${kb.qs.length}`);
  for (const c of kb.cats) console.log(`  ${c.name.ru}: ${c.operator ? 'связь с оператором' : kb.qs.filter(q => q.cat === c.id).length + ' вопр.'}`);
  kb.errors.forEach(e => console.log('❌', e)); kb.warnings.forEach(w => console.log('⚠️', w));
  console.log(kb.errors.length ? '\nЕсть ошибки — бот не примет эту версию, пока их не исправить.' : '\n✅ Ошибок нет.');
  process.exit(kb.errors.length ? 1 : 0);
}).catch(e => { console.error('❌', e.message); process.exit(1); });
