'use strict';
// Логика бота: меню, ответы из базы знаний, обращения к оператору, ответы операторов из группы поддержки.
const { search, t: tr } = require('./kb');

const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const LANG_NAME = { ru: 'русский', kk: 'казахский' };
const MAX_TEXT = 3000, MAX_TICKETS_PER_HOUR = 5;

// Номера банковских карт скрываются до передачи сотруднику: 15–19 цифр подряд — всегда, 13–14 — если проходят проверку Луна
function maskCards(text) {
  let masked = false;
  const out = String(text).replace(/\b(?:\d[ -]?){12,18}\d\b/g, m => {
    const d = m.replace(/\D/g, ''); if (d.length < 13 || d.length > 19) return m;
    let sum = 0; for (let i = 0; i < d.length; i++) { let x = +d[d.length - 1 - i]; if (i % 2) { x *= 2; if (x > 9) x -= 9; } sum += x; }
    if (sum % 10 && d.length < 15) return m; // 15–19 цифр скрываем всегда (даже с опечаткой), 13–14 — только если похоже на карту
    masked = true; return '**** **** **** ' + d.slice(-4);
  });
  return { text: out, masked };
}

function createBot({ api, getKb, store, config, log = () => {}, reloadKb }) {
  const S = store.data;
  const support = config.supportChatId ? String(config.supportChatId) : '';
  const admins = new Set((config.adminIds || []).map(String));
  const T = (u, key, vars) => tr(getKb(), key, u.lang || 'ru', vars);
  const kb = () => getKb();
  const catName = (u, id) => { const c = kb().cats.find(x => x.id === id); return c ? c.name[u.lang || 'ru'] : ''; };
  const menuRow = u => [{ text: T(u, 'menu_btn'), callback_data: 'M' }];
  const replyKb = u => ({ keyboard: [[{ text: T(u, 'menu_btn') }]], resize_keyboard: true, is_persistent: true });
  const isMenuText = text => ['ru', 'kk'].some(l => text === tr(kb(), 'menu_btn', l)) || /^(меню|главное меню|мәзір|басты мәзір|menu)$/i.test(text.replace(/^🏠\s*/, ''));

  async function send(chatId, text, extra = {}) { return api.call('sendMessage', Object.assign({ chat_id: chatId, text, disable_web_page_preview: true }, extra)); }
  async function show(cq, u, text, keyboard) {
    // Навигация по меню — правкой того же сообщения, чтобы не засорять чат; если правка невозможна — новым сообщением
    const markup = { inline_keyboard: keyboard };
    if (cq && cq.message) {
      try { return await api.call('editMessageText', { chat_id: cq.message.chat.id, message_id: cq.message.message_id, text, reply_markup: markup, disable_web_page_preview: true }); }
      catch (e) { if (/not modified/.test(e.message)) return; }
    }
    return send(u.chatId, text, { reply_markup: markup });
  }

  // ---------- экраны ----------
  async function askLang(chatId, u, cq) {
    const k = getKb();
    const text = tr(k, 'welcome', 'ru') + '\n\n' + tr(k, 'welcome', 'kk') + '\n\n' + tr(k, 'choose_lang', 'ru');
    return show(cq, Object.assign({ chatId }, u), text, [[{ text: '🇷🇺 Русский', callback_data: 'L:ru' }, { text: '🇰🇿 Қазақша', callback_data: 'L:kk' }]]);
  }
  async function mainMenu(u, cq, prefix = '') {
    u.state = null; u.pending = null;
    const rows = kb().cats.map(c => [{ text: c.name[u.lang], callback_data: c.operator ? 'O:-' : 'C:' + c.id }]);
    rows.push([{ text: T(u, 'lang_btn'), callback_data: 'L:' + (u.lang === 'ru' ? 'kk' : 'ru') }]);
    return show(cq, u, (prefix ? prefix + '\n\n' : '') + T(u, 'main_menu'), rows);
  }
  async function category(u, catId, cq) {
    const c = kb().cats.find(x => x.id === catId);
    if (!c) return mainMenu(u, cq);
    if (c.operator) return askOperator(u, null, cq);
    u.state = null;
    const qs = kb().qs.filter(q => q.cat === catId);
    const rows = qs.map(q => [{ text: q.q[u.lang].slice(0, 120), callback_data: 'Q:' + q.id }]);
    rows.push([{ text: T(u, 'operator_btn'), callback_data: 'O:' + catId }]);
    rows.push(menuRow(u));
    return show(cq, u, T(u, qs.length ? 'category_intro' : 'category_empty', { cat: c.name[u.lang] }), rows);
  }
  async function answer(u, q, intro = '', similar = []) {
    S.stats.answers[q.id] = (S.stats.answers[q.id] || 0) + 1;
    const rows = [[{ text: T(u, 'helpful_btn'), callback_data: `F:${q.id}:1` }, { text: T(u, 'not_helpful_btn'), callback_data: `F:${q.id}:0` }]];
    for (const s of similar) rows.push([{ text: '❓ ' + s.q[u.lang].slice(0, 100), callback_data: 'Q:' + s.id }]);
    rows.push([{ text: T(u, 'back_btn'), callback_data: 'C:' + q.cat }, { text: T(u, 'operator_btn'), callback_data: 'O:' + q.cat }]);
    rows.push(menuRow(u));
    store.save();
    return send(u.chatId, (intro ? intro + '\n\n' : '') + '❓ ' + q.q[u.lang] + '\n\n' + q.a[u.lang], { reply_markup: { inline_keyboard: rows } });
  }
  async function askOperator(u, catId, cq, ticketNo) {
    u.state = { step: 'ticket', cat: catId && catId !== '-' ? catId : null, ticket: ticketNo || null };
    store.save();
    return show(cq, u, T(u, 'ask_operator'), [[{ text: T(u, 'cancel_btn'), callback_data: 'M' }]]);
  }

  // ---------- обращения ----------
  function recentTickets(u) { const h = Date.now() - 3600e3; return Object.values(S.tickets).filter(x => x.userId === u.id && Date.parse(x.created) > h && !x.followup).length; }
  async function createTicket(u, from, msg, rawText) {
    if (!support) { await send(u.chatId, T(u, 'support_unavailable')); log('SUPPORT_CHAT_ID не задан'); return; }
    const followTo = u.state && u.state.ticket ? S.tickets[u.state.ticket] : null;
    if (!followTo && recentTickets(u) >= MAX_TICKETS_PER_HOUR) { u.state = null; return send(u.chatId, T(u, 'rate_limited'), { reply_markup: { inline_keyboard: [menuRow(u)] } }); }
    if (rawText.length > MAX_TEXT) return send(u.chatId, T(u, 'too_long'));
    const { text, masked } = maskCards(rawText);
    const cat = u.state && u.state.cat;
    const who = `<a href="tg://user?id=${u.id}">${esc([from.first_name, from.last_name].filter(Boolean).join(' ') || 'Пользователь')}</a>${from.username ? ' @' + esc(from.username) : ''}`;
    const thread = config.supportTopicId ? { message_thread_id: +config.supportTopicId } : {};
    let tk, head;
    if (followTo) {
      tk = followTo; if (tk.status === 'closed') tk.status = 'open';
      head = `📎 <b>Дополнение к обращению №${tk.n}</b>\nОт: ${who}, Telegram ID: <code>${u.id}</code>\n\n${esc(text) || '<i>(вложение)</i>'}`;
    } else {
      tk = { n: ++S.seq, userId: u.id, chatId: u.chatId, name: [from.first_name, from.last_name].filter(Boolean).join(' '), username: from.username || '', lang: u.lang, cat, status: 'open', created: new Date().toISOString(), text: text.slice(0, 500), msgIds: [] };
      S.tickets[tk.n] = tk;
      head = `🆕 <b>Обращение №${tk.n}</b>\nКатегория: ${esc(cat ? catName({ lang: 'ru' }, cat) : 'без категории')}\nЯзык: ${LANG_NAME[u.lang] || u.lang}\nПользователь: ${who}\nTelegram ID: <code>${u.id}</code>\n\n${esc(text) || '<i>(вложение)</i>'}\n\n<i>Чтобы ответить — ответьте (reply) на это сообщение.</i>`;
    }
    let sent;
    try {
      sent = await api.call('sendMessage', Object.assign({ chat_id: support, text: head, parse_mode: 'HTML', disable_web_page_preview: true,
        reply_markup: { inline_keyboard: [[{ text: '✅ Закрыть', callback_data: 'Z:' + tk.n }]] } }, thread, followTo && tk.msgIds[0] ? { reply_parameters: { message_id: tk.msgIds[0], allow_sending_without_reply: true } } : {}));
      S.msgMap[sent.message_id] = tk.n; tk.msgIds.push(sent.message_id);
      if (msg && (msg.photo || msg.document || msg.video || msg.voice)) {
        const cp = await api.call('copyMessage', Object.assign({ chat_id: support, from_chat_id: u.chatId, message_id: msg.message_id, reply_parameters: { message_id: sent.message_id, allow_sending_without_reply: true } }, thread));
        S.msgMap[cp.message_id] = tk.n; tk.msgIds.push(cp.message_id);
      }
    } catch (e) {
      log('не удалось передать обращение:', e.message);
      if (!followTo) { delete S.tickets[tk.n]; S.seq--; }
      return send(u.chatId, T(u, 'support_unavailable'));
    }
    u.state = null; u.pending = null; store.save();
    if (masked) await send(u.chatId, T(u, 'card_masked'));
    return send(u.chatId, T(u, followTo ? 'ticket_followup_sent' : 'ticket_sent', { n: tk.n }), { reply_markup: { inline_keyboard: [menuRow(u)] } });
  }

  // ---------- сообщения от пользователя ----------
  async function onPrivate(msg) {
    const from = msg.from || {}, u = store.user(from.id);
    u.id = from.id; u.chatId = msg.chat.id; u.name = from.first_name || ''; u.seen = new Date().toISOString();
    const text = (msg.text || msg.caption || '').trim();
    const cmd = (text.match(/^\/(\w+)/) || [])[1];
    if (cmd === 'start' || !u.lang) {
      if (!u.lang) return askLang(msg.chat.id, u);
      await send(u.chatId, T(u, 'welcome'), { reply_markup: replyKb(u) });
      return mainMenu(u);
    }
    if (cmd === 'lang') return askLang(msg.chat.id, u);
    if (cmd === 'help') return send(u.chatId, T(u, 'help'), { reply_markup: { inline_keyboard: [menuRow(u)] } });
    if (cmd === 'menu' || isMenuText(text)) return mainMenu(u);
    if (cmd === 'id') return send(u.chatId, `Ваш Telegram ID: ${u.id}`);
    if (cmd === 'operator') return askOperator(u, null);
    if (u.state && u.state.step === 'ticket') {
      if (!text && !(msg.photo || msg.document || msg.video || msg.voice)) return send(u.chatId, T(u, 'unsupported'));
      return createTicket(u, from, msg, text);
    }
    if (cmd) return send(u.chatId, T(u, 'help'), { reply_markup: { inline_keyboard: [menuRow(u)] } });
    if (!text) return send(u.chatId, T(u, 'unsupported'), { reply_markup: { inline_keyboard: [[{ text: T(u, 'operator_btn'), callback_data: 'O:-' }], menuRow(u)] } });
    // свободный текст — поиск по базе знаний
    const found = search(getKb(), text, 3);
    if (found.length) { S.stats.searchHit++; return answer(u, found[0], T(u, 'found_intro'), found.slice(1)); }
    S.stats.searchMiss++;
    u.pending = maskCards(text).text.slice(0, MAX_TEXT); store.save();
    return send(u.chatId, T(u, 'not_found'), { reply_markup: { inline_keyboard: [[{ text: T(u, 'send_as_ticket_btn'), callback_data: 'T' }], menuRow(u)] } });
  }

  async function onCallback(cq) {
    const data = cq.data || '', from = cq.from || {};
    const inSupport = cq.message && String(cq.message.chat.id) === support;
    if (data.startsWith('Z:')) {
      if (!inSupport && !admins.has(String(from.id))) return api.call('answerCallbackQuery', { callback_query_id: cq.id });
      const tk = S.tickets[data.slice(2)];
      if (!tk) return api.call('answerCallbackQuery', { callback_query_id: cq.id, text: 'Обращение не найдено' });
      const already = tk.status === 'closed';
      tk.status = 'closed'; tk.closed = new Date().toISOString(); tk.closedBy = from.username ? '@' + from.username : from.first_name; store.save();
      await api.call('answerCallbackQuery', { callback_query_id: cq.id, text: already ? 'Уже закрыто' : `Обращение №${tk.n} закрыто` });
      try { await api.call('editMessageReplyMarkup', { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [[{ text: `✅ Закрыто — ${tk.closedBy || ''}`.trim(), callback_data: 'Z:' + tk.n }]] } }); } catch (e) { /* сообщение уже изменено */ }
      if (!already) { const u = store.user(tk.userId); u.lang = u.lang || tk.lang; u.chatId = u.chatId || tk.chatId; try { await send(tk.chatId, T(u, 'ticket_closed', { n: tk.n }), { reply_markup: { inline_keyboard: [menuRow(u)] } }); } catch (e) { log('пользователь недоступен:', e.message); } }
      return;
    }
    if (!cq.message || cq.message.chat.type !== 'private') return api.call('answerCallbackQuery', { callback_query_id: cq.id });
    const u = store.user(from.id); u.id = from.id; u.chatId = cq.message.chat.id;
    const ack = (text) => api.call('answerCallbackQuery', Object.assign({ callback_query_id: cq.id }, text ? { text } : {})).catch(() => {});
    const [kind, a, b] = data.split(':');
    if (kind === 'L') {
      u.lang = a === 'kk' ? 'kk' : 'ru'; store.save(); await ack(T(u, 'lang_set'));
      // убираем кнопки у сообщения с выбором, затем по порядку: «Язык: …» (с постоянной кнопкой меню) и новое меню
      try { await api.call('editMessageReplyMarkup', { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } }); } catch (e) { /* уже без кнопок */ }
      await send(u.chatId, T(u, 'lang_set'), { reply_markup: replyKb(u) });
      return mainMenu(u);
    }
    if (!u.lang) { await ack(); return askLang(u.chatId, u, cq); }
    await ack();
    if (kind === 'M') return mainMenu(u, cq);
    if (kind === 'C') return category(u, a, cq);
    if (kind === 'Q') { const q = getKb().qs.find(x => x.id === a); return q ? answer(u, q) : mainMenu(u, cq); }
    if (kind === 'O') return askOperator(u, a, cq);
    if (kind === 'R') return askOperator(u, null, cq, a);
    if (kind === 'F') {
      if (b === '1') { S.stats.helpful++; store.save(); return send(u.chatId, T(u, 'thanks_feedback'), { reply_markup: { inline_keyboard: [menuRow(u)] } }); }
      S.stats.notHelpful++; S.stats.answers['-' + a] = (S.stats.answers['-' + a] || 0) + 1; store.save();
      const q = getKb().qs.find(x => x.id === a);
      return send(u.chatId, T(u, 'not_helpful_reply'), { reply_markup: { inline_keyboard: [[{ text: T(u, 'operator_btn'), callback_data: 'O:' + (q ? q.cat : '-') }], menuRow(u)] } });
    }
    if (kind === 'T') {
      if (!u.pending) return mainMenu(u, cq);
      const text = u.pending; u.state = { step: 'ticket', cat: null };
      return createTicket(u, from, null, text);
    }
    return mainMenu(u, cq);
  }

  // ---------- группа поддержки ----------
  async function onSupport(msg) {
    const text = (msg.text || '').trim();
    const cmd = (text.match(/^\/(\w+)/) || [])[1];
    if (cmd === 'id') return send(msg.chat.id, `ID этого чата: ${msg.chat.id}`);
    if (cmd === 'reload') { const r = await reloadKb(); return send(msg.chat.id, kbReport(r), { reply_parameters: { message_id: msg.message_id } }); }
    if (cmd === 'stats') return send(msg.chat.id, statsText());
    if (cmd === 'open') {
      const open = Object.values(S.tickets).filter(x => x.status !== 'closed').slice(-30);
      return send(msg.chat.id, open.length ? '📋 Открытые обращения:\n' + open.map(x => `№${x.n} · ${x.name || x.userId}${x.username ? ' @' + x.username : ''} · ${x.status === 'answered' ? 'есть ответ' : 'ждёт ответа'} · ${x.text.slice(0, 60)}`).join('\n') : 'Открытых обращений нет 🎉');
    }
    if (cmd === 'help') return send(msg.chat.id, 'Команды группы поддержки:\n• ответьте (reply) на обращение — ответ уйдёт пользователю;\n• «✅ Закрыть» под обращением — закрыть его;\n/open — открытые обращения\n/stats — статистика\n/reload — перечитать базу знаний\n/id — ID этого чата');
    const ref = msg.reply_to_message && S.msgMap[msg.reply_to_message.message_id];
    if (!ref) return; // обычная переписка сотрудников
    const tk = S.tickets[ref]; if (!tk) return;
    const u = store.user(tk.userId); u.lang = u.lang || tk.lang;
    const head = T(u, 'ticket_reply', { n: tk.n });
    const buttons = { inline_keyboard: [[{ text: T(u, 'reply_btn'), callback_data: 'R:' + tk.n }], menuRow(u)] };
    try {
      if (msg.text) await send(tk.chatId, head + '\n\n' + msg.text, { reply_markup: buttons });
      else { await send(tk.chatId, head); await api.call('copyMessage', { chat_id: tk.chatId, from_chat_id: msg.chat.id, message_id: msg.message_id, reply_markup: buttons }); }
      tk.status = 'answered'; tk.answered = new Date().toISOString(); tk.operator = msg.from && (msg.from.username ? '@' + msg.from.username : msg.from.first_name); store.save();
      try { await api.call('setMessageReaction', { chat_id: msg.chat.id, message_id: msg.message_id, reaction: [{ type: 'emoji', emoji: '👍' }] }); } catch (e) { /* реакции могут быть выключены */ }
    } catch (e) {
      const why = e.code === 403 ? 'пользователь заблокировал бота' : e.message;
      await send(msg.chat.id, `⚠️ Ответ по обращению №${tk.n} не доставлен: ${why}`, { reply_parameters: { message_id: msg.message_id } });
    }
  }

  function statsText() {
    const tk = Object.values(S.tickets);
    const k = getKb();
    const top = Object.entries(S.stats.answers).filter(([id]) => !id.startsWith('-')).sort((a, b) => b[1] - a[1]).slice(0, 5)
      .map(([id, n]) => { const q = k.qs.find(x => x.id === id); return `  • ${q ? q.q.ru.slice(0, 60) : id}: ${n}`; });
    return [`📊 Статистика с ${S.stats.started.slice(0, 10)}`, `Пользователей: ${Object.keys(S.users).length}`, `Автоответов показано: ${Object.entries(S.stats.answers).filter(([id]) => !id.startsWith('-')).reduce((s, [, n]) => s + n, 0)}`,
      `Найдено по свободному тексту: ${S.stats.searchHit}, не найдено: ${S.stats.searchMiss}`, `Оценки: 👍 ${S.stats.helpful} · 👎 ${S.stats.notHelpful}`,
      `Обращений: ${tk.length} (открыто ${tk.filter(x => x.status === 'open').length}, с ответом ${tk.filter(x => x.status === 'answered').length}, закрыто ${tk.filter(x => x.status === 'closed').length})`,
      top.length ? 'Частые вопросы:\n' + top.join('\n') : ''].filter(Boolean).join('\n');
  }

  async function handleUpdate(up) {
    if (up.callback_query) return onCallback(up.callback_query);
    const msg = up.message; if (!msg || !msg.chat) return;
    if (msg.chat.type === 'private') return onPrivate(msg);
    if (support && String(msg.chat.id) === support) return onSupport(msg);
    if (/^\/id\b/.test(msg.text || '')) return send(msg.chat.id, `ID этого чата: ${msg.chat.id}`); // помогает узнать ID группы при настройке
  }
  return { handleUpdate, statsText };
}

function kbReport(r) {
  if (!r) return 'База знаний не загружена';
  const k = r.kb;
  const lines = [r.ok ? `✅ База знаний загружена: категорий ${k.cats.length}, вопросов ${k.qs.length}` : `❌ Ошибка в базе знаний — бот продолжает работать на прежней версии`];
  for (const e of (r.errors || []).slice(0, 15)) lines.push('❌ ' + e);
  for (const w of (k && k.warnings || []).slice(0, 15)) lines.push('⚠️ ' + w);
  return lines.join('\n');
}

module.exports = { createBot, maskCards, kbReport, esc };
