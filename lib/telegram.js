'use strict';
// Клиент Telegram Bot API на встроенном fetch (Node.js 18+). Повтор при 429 и сетевых сбоях.
class TelegramError extends Error { constructor(method, code, desc) { super(`${method}: ${code} ${desc}`); this.code = code; this.description = desc; } }

function createApi({ token, base = 'https://api.telegram.org', timeoutMs = 15000, log = () => {} }) {
  async function call(method, params = {}, { timeout = timeoutMs, retries = 3 } = {}) {
    for (let attempt = 0; ; attempt++) {
      const ac = new AbortController(); const timer = setTimeout(() => ac.abort(), timeout);
      try {
        const r = await fetch(`${base}/bot${token}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(params), signal: ac.signal });
        const j = await r.json().catch(() => ({ ok: false, error_code: r.status, description: 'не JSON' }));
        if (j.ok) return j.result;
        if (j.error_code === 429 && attempt < retries) { const s = (j.parameters && j.parameters.retry_after) || 1; log(`429, жду ${s} с`); await sleep(s * 1000); continue; }
        if (j.error_code >= 500 && attempt < retries) { await sleep(500 * (attempt + 1)); continue; }
        throw new TelegramError(method, j.error_code, j.description);
      } catch (e) {
        if (e instanceof TelegramError) throw e;
        if (attempt < retries) { await sleep(500 * (attempt + 1)); continue; }
        throw new TelegramError(method, 0, e.name === 'AbortError' ? 'таймаут' : e.message);
      } finally { clearTimeout(timer); }
    }
  }
  return { call };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Длинный опрос: getUpdates с timeout, обработка каждого обновления, переживает сбои сети
async function poll(api, onUpdate, { log = console.log, stopSignal = { stop: false }, timeout = 25 } = {}) {
  let offset = 0, fails = 0;
  while (!stopSignal.stop) {
    try {
      const ups = await api.call('getUpdates', { offset, timeout, allowed_updates: ['message', 'callback_query', 'edited_message'] }, { timeout: (timeout + 10) * 1000, retries: 0 });
      fails = 0;
      for (const u of ups) { offset = u.update_id + 1; try { await onUpdate(u); } catch (e) { log('ошибка обработки', u.update_id, e.message); } }
    } catch (e) {
      if (e.code === 409) { log('Конфликт: этот токен уже опрашивает другой экземпляр бота или включён webhook'); }
      else if (e.code === 401) { log('Неверный BOT_TOKEN'); throw e; }
      else log('getUpdates:', e.message);
      fails++; await sleep(Math.min(30000, 1000 * 2 ** Math.min(fails, 5)));
    }
  }
}

module.exports = { createApi, poll, TelegramError, sleep };
