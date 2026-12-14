{
const { KB, Bot, SHEETS } = window.RH;
const GROUP = -1001000000001, USER = { id: 552100331, first_name: 'Айгерим', username: 'aigerim_k', is_bot: false }, OPER = { id: 9001, first_name: 'Дана', username: 'dana_support' };
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Скриншот-пример для кнопки «📎»
const SHOT = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#f4f6f8"/><rect x="20" y="20" width="280" height="36" rx="8" fill="#101418"/><text x="36" y="44" fill="#fff" font-family="sans-serif" font-size="14">RocketHand · Баланс</text><rect x="40" y="80" width="240" height="80" rx="10" fill="#fff" stroke="#e5484d" stroke-width="2"/><text x="160" y="112" text-anchor="middle" fill="#e5484d" font-family="sans-serif" font-size="15" font-weight="700">Ошибка вывода</text><text x="160" y="138" text-anchor="middle" fill="#5a6470" font-family="sans-serif" font-size="12">Код 502 · попробуйте позже</text></svg>');

let msgs, mid, uid, kb, store, bot, replyTo, unread;
function reset() {
  msgs = new Map(); mid = 100; uid = 1; replyTo = null; unread = 0;
  kb = KB.build(SHEETS, 'demo');
  const data = { users: {}, tickets: {}, msgMap: {}, seq: 0, stats: { answers: {}, helpful: 0, notHelpful: 0, searchHit: 0, searchMiss: 0, started: new Date().toISOString() } };
  store = { data, save() {}, flush() {}, user(id) { return data.users[id] || (data.users[id] = { lang: null, state: null }); } };
  bot = Bot.createBot({ api, getKb: () => kb, store, config: { supportChatId: GROUP }, reloadKb: async () => ({ ok: true, kb, errors: [] }), log: () => {} });
  $('#userFeed').innerHTML = ''; $('#groupFeed').innerHTML = '<p class="empty" id="groupEmpty">Здесь появятся обращения, которые пользователь отправит оператору.</p>'; $('#replyKb').innerHTML = '';
  setReply(null); badge();
  userSays('/start');
}
// ---------- имитация Telegram Bot API ----------
const api = {
  async call(method, p) {
    if (method === 'sendMessage') return add({ chat: p.chat_id, text: p.text, html: p.parse_mode === 'HTML', markup: p.reply_markup, replyTo: p.reply_parameters && p.reply_parameters.message_id });
    if (method === 'copyMessage') { const src = msgs.get(p.message_id); return add({ chat: p.chat_id, text: src ? src.text : '', img: src && src.img, markup: p.reply_markup, replyTo: p.reply_parameters && p.reply_parameters.message_id }); }
    if (method === 'editMessageText') { const m = msgs.get(p.message_id); if (m) { if (m.text === p.text && JSON.stringify(m.markup) === JSON.stringify(p.reply_markup)) throw new Error('message is not modified'); m.text = p.text; m.markup = p.reply_markup; draw(m); } return true; }
    if (method === 'editMessageReplyMarkup') { const m = msgs.get(p.message_id); if (m) { m.markup = p.reply_markup; draw(m); } return true; }
    if (method === 'answerCallbackQuery') { if (p.text) toast(p.text); return true; }
    if (method === 'setMessageReaction') { const m = msgs.get(p.message_id); if (m) { m.react = '👍 доставлено пользователю'; draw(m); } return true; }
    return true;
  },
};
function add(o) {
  const m = Object.assign({ id: ++mid, mine: false }, o); msgs.set(m.id, m);
  if (m.markup && m.markup.keyboard) drawReplyKb(m.markup.keyboard);
  draw(m); return { message_id: m.id, chat: { id: m.chat } };
}
// ---------- отрисовка ----------
const feedOf = m => String(m.chat) === String(GROUP) ? $('#groupFeed') : $('#userFeed');
function safeHtml(t) {
  // бот уже экранирует ввод пользователя; разрешаем только его теги оформления
  return String(t).split(/(<\/?(?:b|i|code)>|<a href="[^"]*">|<\/a>)/g).map(part => {
    if (/^<\/?(b|i|code)>$/.test(part)) return part;
    if (/^<a /.test(part)) return '<u>'; if (part === '</a>') return '</u>';
    return part.replace(/<|>/g, c => c === '<' ? '&lt;' : '&gt;');
  }).join('');
}
function draw(m) {
  const feed = feedOf(m); const empty = feed.querySelector('.empty'); if (empty && String(m.chat) === String(GROUP)) empty.remove();
  let el = document.getElementById('m' + m.id);
  if (!el) { el = document.createElement('div'); el.id = 'm' + m.id; el.className = 'wrap'; el.style.display = 'contents'; feed.appendChild(el); if (String(m.chat) === String(GROUP) && !m.mine) { unread++; badge(); } }
  const quoted = m.replyTo && msgs.get(m.replyTo);
  const body = (quoted ? `<span class="q">${esc((quoted.text || 'вложение').replace(/<[^>]+>/g, '').slice(0, 70))}…</span>` : '') + (m.img ? `<img src="${m.img}" alt="Скриншот пользователя">` : '') + (m.html ? safeHtml(m.text) : esc(m.text));
  let h = `<div class="msg ${m.mine ? 'me' : ''}">${body}${m.react ? `<br><span class="react">${esc(m.react)}</span>` : ''}</div>`;
  const ik = m.markup && m.markup.inline_keyboard;
  if (ik && String(m.chat) !== String(GROUP)) h += `<div class="kb">${ik.map(row => `<div class="row">${row.map(b => `<button type="button" data-m="${m.id}" data-cb="${esc(b.callback_data)}">${esc(b.text)}</button>`).join('')}</div>`).join('')}</div>`;
  if (String(m.chat) === String(GROUP) && !m.mine && /Обращени|Дополнение/.test(m.text || '') || (String(m.chat) === String(GROUP) && m.img)) {
    const close = ik && ik[0] && ik[0][0];
    h += `<div class="meta"><button type="button" data-reply="${m.id}">↩️ Ответить</button>${close ? `<button type="button" data-m="${m.id}" data-cb="${esc(close.callback_data)}" data-group="1">${esc(close.text)}</button>` : ''}</div>`;
  }
  el.innerHTML = h;
  feed.scrollTop = feed.scrollHeight;
}
function drawReplyKb(rows) { $('#replyKb').innerHTML = rows.map(r => r.map(b => `<button type="button" data-rk="${esc(b.text)}">${esc(b.text)}</button>`).join('')).join(''); }
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1800); }
function badge() { const b = $('#badge'); const onGroup = $('.stage').dataset.pane === 'group'; if (onGroup) unread = 0; b.hidden = !unread; b.textContent = unread; }
// ---------- действия ----------
async function userSays(text, img) {
  const m = add({ chat: USER.id, text: text || '', img, mine: true });
  const message = { message_id: m.message_id, from: USER, chat: { id: USER.id, type: 'private' }, date: 0 };
  if (img) { message.caption = text; message.photo = [{ file_id: 'demo' }]; } else message.text = text;
  await bot.handleUpdate({ update_id: uid++, message });
}
async function press(msgId, data, inGroup) {
  const m = msgs.get(+msgId);
  await bot.handleUpdate({ update_id: uid++, callback_query: { id: 'cq' + uid, from: inGroup ? OPER : USER, data, message: { message_id: +msgId, chat: { id: m.chat, type: inGroup ? 'supergroup' : 'private' } } } });
}
async function operatorSays(text) {
  const m = add({ chat: GROUP, text, mine: true, replyTo });
  const message = { message_id: m.message_id, from: OPER, chat: { id: GROUP, type: 'supergroup' }, date: 0, text };
  if (replyTo) message.reply_to_message = { message_id: replyTo };
  setReply(null);
  await bot.handleUpdate({ update_id: uid++, message });
}
function setReply(id) {
  replyTo = id; $('#replying').hidden = !id;
  if (id) { const m = msgs.get(id); $('#replyingText').textContent = 'Ответ на: ' + (m.text || '').replace(/<[^>]+>/g, '').split('\n')[0]; $('#groupInput').focus(); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.cb) press(b.dataset.m, b.dataset.cb, !!b.dataset.group);
  else if (b.dataset.rk) userSays(b.dataset.rk);
  else if (b.dataset.reply) setReply(+b.dataset.reply);
});
$('#userForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#userInput').value.trim(); if (!v) return; $('#userInput').value = ''; userSays(v); });
$('#groupForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#groupInput').value.trim(); if (!v) return; $('#groupInput').value = ''; operatorSays(v); });
$('#attach').addEventListener('click', () => { const v = $('#userInput').value.trim(); $('#userInput').value = ''; userSays(v || 'Скриншот ошибки', SHOT); });
$('#replyCancel').addEventListener('click', () => setReply(null));
$('#reset').addEventListener('click', reset);
function pane(p) { $('.stage').dataset.pane = p; $('#tabUser').setAttribute('aria-selected', p === 'user'); $('#tabGroup').setAttribute('aria-selected', p === 'group'); badge(); }
$('#tabUser').addEventListener('click', () => pane('user')); $('#tabGroup').addEventListener('click', () => pane('group'));
pane('user');
reset();
}
