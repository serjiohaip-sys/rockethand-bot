'use strict';
// Хранилище состояния в JSON-файле: пользователи (язык, шаг диалога), обращения, статистика.
// Запись атомарная (временный файл + rename) и отложенная, чтобы не писать диск на каждое сообщение.
const fs = require('fs');
const path = require('path');

function createStore(file) {
  let data = { users: {}, tickets: {}, msgMap: {}, seq: 0, stats: { answers: {}, helpful: 0, notHelpful: 0, searchHit: 0, searchMiss: 0, started: new Date().toISOString() } };
  if (file && fs.existsSync(file)) {
    try { data = Object.assign(data, JSON.parse(fs.readFileSync(file, 'utf8'))); } catch (e) { fs.copyFileSync(file, file + '.broken-' + Date.now()); }
  }
  let timer = null;
  function flush() {
    if (!file) return; clearTimeout(timer); timer = null;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const tmp = file + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(data)); fs.renameSync(tmp, file);
  }
  const save = () => { if (file && !timer) timer = setTimeout(flush, 500); };
  return {
    data, save, flush,
    user(id) { return data.users[id] || (data.users[id] = { lang: null, state: null, created: new Date().toISOString() }); },
  };
}
module.exports = { createStore };
