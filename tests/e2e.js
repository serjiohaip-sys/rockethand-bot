'use strict';
// Сквозные сценарии: настоящий процесс бота (index.js) против HTTP-имитации Telegram Bot API.
const http = require('http');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');

function mockTelegram() {
  const queue = [], calls = [], waiters = [];
  let mid = 5000, uid = 1;
  const srv = http.createServer((req, res) => {
    let body = ''; req.on('data', c => body += c);
    req.on('end', () => {
      const method = req.url.split('/').pop(); const p = body ? JSON.parse(body) : {};
      const reply = r => { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ok: true, result: r })); };
      if (method === 'getUpdates') {
        const give = () => { const ups = queue.filter(u => u.update_id >= (p.offset || 0)); queue.length = 0; reply(ups); };
        if (queue.length) return give();
        const t = setTimeout(give, Math.min(2000, (p.timeout || 0) * 1000)); waiters.push(() => { clearTimeout(t); give(); });
        return;
      }
      calls.push({ method, p, at: Date.now() });
      if (method === 'getMe') return reply({ id: 1, is_bot: true, username: 'rockethand_test_bot' });
      if (method === 'sendMessage' || method === 'copyMessage') return reply({ message_id: ++mid, chat: { id: p.chat_id } });
      reply(true);
    });
  });
  return {
    calls,
    listen: () => new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv.address().port))),
    push(update) { update.update_id = uid++; queue.push(update); const w = waiters.splice(0); w.forEach(f => f()); },
    close: () => srv.close(),
    waitFor: (pred, ms = 5000) => new Promise((res, rej) => { const t0 = Date.now(); const iv = setInterval(() => { const c = calls.find(pred); if (c) { clearInterval(iv); res(c); } else if (Date.now() - t0 > ms) { clearInterval(iv); rej(new Error('нет ответа за ' + ms + ' мс')); } }, 10); }),
  };
}
function startBot(env) {
  const p = spawn(process.execPath, [path.join(ROOT, 'index.js')], { env: Object.assign({}, process.env, env), stdio: ['ignore', 'pipe', 'pipe'] });
  let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  return { p, out: () => out, stop: () => new Promise(r => { p.on('exit', r); p.kill('SIGTERM'); }) };
}
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'rh-e2e-'));

const scenarios = [
  { name: 'Сквозной запуск: long polling', check: 'Процесс бота получает /start через getUpdates и отвечает за ≤ 5 с; выбор языка и меню', fn: async () => {
    const tg = mockTelegram(); const port = await tg.listen(); const dir = tmp();
    const bot = startBot({ BOT_TOKEN: 'TEST:TOKEN', TELEGRAM_API: `http://127.0.0.1:${port}`, SUPPORT_CHAT_ID: '-100777', DATA_FILE: path.join(dir, 'state.json'), PORT: '', WEBHOOK_URL: '' });
    try {
      await tg.waitFor(c => c.method === 'deleteWebhook', 8000);
      const from = { id: 42, first_name: 'Тест' };
      const t0 = Date.now(); tg.push({ message: { message_id: 1, from, chat: { id: 42, type: 'private' }, date: 0, text: '/start' } });
      await tg.waitFor(c => c.method === 'sendMessage' && c.p.chat_id === 42);
      const ms1 = Date.now() - t0;
      const t1 = Date.now(); tg.push({ callback_query: { id: 'x', from, data: 'L:ru', message: { message_id: 2, chat: { id: 42, type: 'private' } } } });
      await tg.waitFor(c => c.method === 'sendMessage' && /Главное меню/.test(c.p.text || ''));
      const ms2 = Date.now() - t1;
      if (Math.max(ms1, ms2) > 5000) throw new Error('дольше 5 с');
      return `ответ за ${ms1} и ${ms2} мс`;
    } finally { await bot.stop(); tg.close(); }
  } },
  { name: 'Сквозной запуск: webhook и проверка доступности', check: 'Режим webhook с секретным токеном; /health отвечает для мониторинга круглосуточной работы; чужой запрос без токена отклоняется', fn: async () => {
    const tg = mockTelegram(); const port = await tg.listen(); const dir = tmp();
    const hookPort = 20000 + Math.floor(Math.random() * 20000);
    const bot = startBot({ BOT_TOKEN: 'TEST:TOKEN', TELEGRAM_API: `http://127.0.0.1:${port}`, SUPPORT_CHAT_ID: '-100777', DATA_FILE: path.join(dir, 'state.json'), PORT: String(hookPort), WEBHOOK_URL: `https://bot.example.kz`, WEBHOOK_SECRET: 'sekret123' });
    try {
      const sw = await tg.waitFor(c => c.method === 'setWebhook', 8000);
      if (sw.p.url !== 'https://bot.example.kz/telegram' || sw.p.secret_token !== 'sekret123') throw new Error('неверный setWebhook');
      const h = await (await fetch(`http://127.0.0.1:${hookPort}/health`)).json();
      if (!h.ok || h.kb.questions < 20) throw new Error('health: ' + JSON.stringify(h));
      const bad = await fetch(`http://127.0.0.1:${hookPort}/telegram`, { method: 'POST', body: '{}' });
      if (bad.status !== 403) throw new Error('запрос без секрета принят');
      const t0 = Date.now();
      await fetch(`http://127.0.0.1:${hookPort}/telegram`, { method: 'POST', headers: { 'x-telegram-bot-api-secret-token': 'sekret123', 'content-type': 'application/json' }, body: JSON.stringify({ update_id: 1, message: { message_id: 1, from: { id: 43, first_name: 'W' }, chat: { id: 43, type: 'private' }, date: 0, text: '/start' } }) });
      await tg.waitFor(c => c.method === 'sendMessage' && c.p.chat_id === 43);
      return `ответ за ${Date.now() - t0} мс`;
    } finally { await bot.stop(); tg.close(); }
  } },
];
module.exports = { scenarios };
