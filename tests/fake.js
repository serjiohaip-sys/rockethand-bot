'use strict';
// Имитация Telegram Bot API в памяти: запоминает все вызовы бота, выдаёт message_id, умеет имитировать ошибки.
const { TelegramError } = require('../lib/telegram');
function fakeApi() {
  let mid = 1000;
  const calls = [], blocked = new Set();
  return {
    calls, blocked,
    async call(method, p = {}) {
      calls.push({ method, p });
      if (blocked.has(String(p.chat_id)) && /^(sendMessage|copyMessage)$/.test(method)) throw new TelegramError(method, 403, 'Forbidden: bot was blocked by the user');
      if (method === 'sendMessage') return { message_id: ++mid, chat: { id: p.chat_id }, text: p.text };
      if (method === 'copyMessage') return { message_id: ++mid };
      if (method === 'getMe') return { id: 1, username: 'rockethand_support_bot' };
      return true;
    },
    since(n) { return calls.slice(n); },
    sent(chatId, from = 0) { return calls.slice(from).filter(c => (c.method === 'sendMessage' || c.method === 'editMessageText') && String(c.p.chat_id) === String(chatId)); },
  };
}
// Конструкторы входящих обновлений
let uid = 1;
const user = (id, extra = {}) => Object.assign({ id, is_bot: false, first_name: 'Айгерим', username: 'aigerim_test' }, extra);
const msg = (from, text, extra = {}) => ({ update_id: uid++, message: Object.assign({ message_id: uid * 10, from, chat: { id: from.id, type: 'private' }, date: Math.floor(Date.now() / 1000), text }, extra) });
const groupMsg = (chatId, from, text, replyTo, extra = {}) => ({ update_id: uid++, message: Object.assign({ message_id: uid * 10, from, chat: { id: chatId, type: 'supergroup' }, date: Math.floor(Date.now() / 1000), text }, replyTo ? { reply_to_message: { message_id: replyTo } } : {}, extra) });
const cb = (from, data, message, chatType = 'private') => ({ update_id: uid++, callback_query: { id: 'cq' + uid, from, data, message: Object.assign({ message_id: 500 + uid, chat: { id: message && message.chatId || from.id, type: chatType } }, message || {}) } });
module.exports = { fakeApi, user, msg, groupMsg, cb };
