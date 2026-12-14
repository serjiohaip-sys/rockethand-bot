#!/usr/bin/env node
'use strict';
/**
 * Бот технической поддержки RocketHand.
 * Запуск: node index.js   (настройки — переменные окружения или файл .env, см. .env.example)
 * Node.js 18+, внешних зависимостей нет.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { createApi, poll } = require('./lib/telegram');
const { createStore } = require('./lib/store');
const { createBot, kbReport } = require('./lib/bot');
const { createKbHolder } = require('./lib/kbholder');

// .env (простые строки КЛЮЧ=значение), переменные окружения имеют приоритет
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/); if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
}
const E = process.env;
const config = {
  token: E.BOT_TOKEN,
  supportChatId: E.SUPPORT_CHAT_ID || '',
  supportTopicId: E.SUPPORT_TOPIC_ID || '',
  adminIds: (E.ADMIN_IDS || '').split(/[,\s]+/).filter(Boolean),
  kbSource: E.KB_SOURCE || path.join(__dirname, 'kb', 'knowledge_base.xlsx'),
  kbRefreshMin: +(E.KB_REFRESH_MIN || 5),
  dataFile: E.DATA_FILE || path.join(__dirname, 'data', 'state.json'),
  port: +(E.PORT || 0),
  webhookUrl: E.WEBHOOK_URL || '',
  webhookSecret: E.WEBHOOK_SECRET || crypto.createHash('sha256').update(String(E.BOT_TOKEN)).digest('hex').slice(0, 32),
  apiBase: E.TELEGRAM_API || 'https://api.telegram.org',
};
const log = (...a) => console.log(new Date().toISOString().replace('T', ' ').slice(0, 19), ...a);
if (!config.token) { console.error('Укажите BOT_TOKEN (токен от @BotFather) в переменных окружения или в файле .env'); process.exit(2); }
if (!config.supportChatId) log('⚠️ SUPPORT_CHAT_ID не задан: обращения к оператору не будут доставлены. Добавьте бота в группу поддержки и отправьте там /id');

const api = createApi({ token: config.token, base: config.apiBase, log });
const store = createStore(config.dataFile);
const holder = createKbHolder(config.kbSource, log);
async function reloadKb(quiet) {
  try { return await holder.reload(quiet); }
  catch (e) { console.error('Не удалось загрузить базу знаний:', e.message); process.exit(3); }
}

const bot = createBot({ api, getKb: holder.get, store, config, log, reloadKb });
const kbNow = () => holder.get();
const stop = { stop: false };

async function main() {
  const r = await reloadKb();
  for (const w of r.kb.warnings) log('⚠️', w);
  // автоматическое перечитывание базы знаний: файл — при изменении, ссылка — раз в KB_REFRESH_MIN минут
  if (/^https?:/i.test(config.kbSource)) setInterval(() => reloadKb(true), Math.max(1, config.kbRefreshMin) * 60e3).unref();
  else { let t; const kick = () => { clearTimeout(t); t = setTimeout(() => reloadKb(true), 1000); }; fs.watchFile(config.kbSource, { interval: 3000 }, kick); }

  const me = await api.call('getMe');
  log(`Бот @${me.username} запущен, режим: ${config.webhookUrl ? 'webhook' : 'long polling'}`);
  await api.call('setMyCommands', { commands: [{ command: 'start', description: 'Главное меню' }, { command: 'lang', description: 'Сменить язык / Тілді ауыстыру' }, { command: 'operator', description: 'Написать оператору' }, { command: 'help', description: 'Помощь' }] }).catch(e => log('setMyCommands:', e.message));
  await api.call('setMyCommands', { language_code: 'kk', commands: [{ command: 'start', description: 'Басты мәзір' }, { command: 'lang', description: 'Тілді ауыстыру' }, { command: 'operator', description: 'Операторға жазу' }, { command: 'help', description: 'Көмек' }] }).catch(() => {});

  const started = Date.now();
  if (config.port || config.webhookUrl) {
    const srv = http.createServer((req, res) => {
      if (req.method === 'GET' && (req.url === '/health' || req.url === '/')) { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ ok: true, bot: me.username, uptimeSec: Math.round((Date.now() - started) / 1000), kb: { categories: kbNow().cats.length, questions: kbNow().qs.length } })); }
      if (req.method === 'POST' && req.url === '/telegram' && config.webhookUrl) {
        if (req.headers['x-telegram-bot-api-secret-token'] !== config.webhookSecret) { res.writeHead(403); return res.end(); }
        let body = ''; req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });
        req.on('end', () => { res.writeHead(200); res.end('ok'); let up; try { up = JSON.parse(body); } catch (e) { return; } bot.handleUpdate(up).catch(e => log('ошибка обработки', e.message)); });
        return;
      }
      res.writeHead(404); res.end();
    });
    srv.listen(config.port || 8080, () => log('HTTP на порту', config.port || 8080, '(/health)'));
  }
  if (config.webhookUrl) {
    await api.call('setWebhook', { url: config.webhookUrl.replace(/\/$/, '') + '/telegram', secret_token: config.webhookSecret, allowed_updates: ['message', 'callback_query'], drop_pending_updates: false });
    log('Webhook установлен:', config.webhookUrl);
  } else {
    await api.call('deleteWebhook', { drop_pending_updates: false }).catch(() => {});
    await poll(api, u => bot.handleUpdate(u), { log, stopSignal: stop });
  }
}

function shutdown() { log('Остановка…'); stop.stop = true; store.flush(); process.exit(0); }
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);
process.on('unhandledRejection', e => log('unhandledRejection:', e && e.message));
main().catch(e => { console.error('Ошибка запуска:', e.message); store.flush(); process.exit(1); });

module.exports = { kbReport };
