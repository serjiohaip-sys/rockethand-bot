// Сгенерировано tools/build-demo.js — не редактировать вручную
(function () {
const __defs = {}, __cache = { fs: {}, path: {}, './xlsx': { readXLSX() { throw new Error('XLSX в демо не читается'); }, readCSV() {} }, './telegram': { TelegramError: class extends Error { constructor(m, c, d) { super(m + ': ' + c + ' ' + d); this.code = c; } } } };
function __req(n) { if (__cache[n]) return __cache[n].exports || __cache[n]; const m = { exports: {} }; __cache[n] = m; __defs[n](m, m.exports, __req); return m.exports; }
__defs["./texts"] = function (module, exports, require) {
'use strict';
// Тексты интерфейса по умолчанию. Любой из них можно переопределить на листе «Тексты» базы знаний — без правки кода.
// {name}, {n}, {cat} и т. п. подставляются ботом.
module.exports = {
  welcome: {
    ru: 'Здравствуйте! 👋 Это бот технической поддержки RocketHand.\nЗдесь можно быстро найти ответ на частый вопрос или написать сотруднику поддержки. Бот работает круглосуточно.',
    kk: 'Сәлеметсіз бе! 👋 Бұл — RocketHand техникалық қолдау боты.\nМұнда жиі қойылатын сұраққа жылдам жауап табуға немесе қолдау қызметкеріне жазуға болады. Бот тәулік бойы жұмыс істейді.',
  },
  choose_lang: { ru: 'Выберите язык / Тілді таңдаңыз:', kk: 'Тілді таңдаңыз / Выберите язык:' },
  lang_set: { ru: 'Язык: русский 🇷🇺', kk: 'Тіл: қазақ тілі 🇰🇿' },
  main_menu: { ru: '🏠 Главное меню\nВыберите тему обращения или просто напишите вопрос своими словами:', kk: '🏠 Басты мәзір\nӨтініш тақырыбын таңдаңыз немесе сұрағыңызды өз сөзіңізбен жазыңыз:' },
  menu_btn: { ru: '🏠 Главное меню', kk: '🏠 Басты мәзір' },
  back_btn: { ru: '⬅️ Назад', kk: '⬅️ Артқа' },
  lang_btn: { ru: '🌐 Қазақ тілі', kk: '🌐 Русский язык' },
  operator_btn: { ru: '✍️ Написать оператору', kk: '✍️ Операторға жазу' },
  cancel_btn: { ru: '❌ Отмена', kk: '❌ Болдырмау' },
  category_intro: { ru: '📂 {cat}\nВыберите вопрос:', kk: '📂 {cat}\nСұрақты таңдаңыз:' },
  category_empty: { ru: '📂 {cat}\nПо этой теме готовых ответов пока нет. Напишите оператору — он поможет.', kk: '📂 {cat}\nБұл тақырып бойынша дайын жауаптар әзірге жоқ. Операторға жазыңыз — ол көмектеседі.' },
  helpful_btn: { ru: '👍 Помогло', kk: '👍 Көмектесті' },
  not_helpful_btn: { ru: '👎 Не помогло', kk: '👎 Көмектеспеді' },
  thanks_feedback: { ru: 'Спасибо за оценку! 🙌', kk: 'Бағалағаныңызға рахмет! 🙌' },
  not_helpful_reply: { ru: 'Жаль, что ответ не помог. Опишите проблему оператору — он разберётся.', kk: 'Жауап көмектеспегеніне өкінеміз. Мәселені операторға сипаттаңыз — ол көмектеседі.' },
  ask_operator: {
    ru: '✍️ Опишите проблему одним сообщением: что случилось, на каком шаге, что вы видите на экране. Можно приложить скриншот.\n\n🔒 Не отправляйте пароли, коды из СМС и данные банковских карт — сотрудники поддержки их никогда не запрашивают.',
    kk: '✍️ Мәселені бір хабарламамен сипаттаңыз: не болды, қай қадамда, экранда не көрінеді. Скриншот қоса беруге болады.\n\n🔒 Құпиясөздерді, СМС-кодтарды және банк картасының деректерін жібермеңіз — қолдау қызметкерлері оларды ешқашан сұрамайды.',
  },
  ticket_sent: {
    ru: '✅ Обращение №{n} передано в поддержку. Ответ придёт сюда, в этот чат.\nОбычно отвечаем в рабочее время в течение часа.',
    kk: '✅ №{n} өтініш қолдау қызметіне жіберілді. Жауап осы чатқа келеді.\nӘдетте жұмыс уақытында бір сағат ішінде жауап береміз.',
  },
  ticket_followup_sent: { ru: '✅ Дополнение к обращению №{n} передано.', kk: '✅ №{n} өтінішке толықтыру жіберілді.' },
  ticket_reply: { ru: '💬 Ответ поддержки по обращению №{n}:', kk: '💬 №{n} өтініш бойынша қолдау жауабы:' },
  reply_btn: { ru: '✍️ Ответить', kk: '✍️ Жауап беру' },
  ticket_closed: { ru: '✅ Обращение №{n} закрыто. Если вопрос остался — напишите снова, мы поможем.', kk: '✅ №{n} өтініш жабылды. Сұрақ қалса — қайта жазыңыз, көмектесеміз.' },
  found_intro: { ru: '🔎 Похоже, вот ответ на ваш вопрос:', kk: '🔎 Сұрағыңызға жауап мынау болуы мүмкін:' },
  also_btn: { ru: 'Ещё похожие вопросы:', kk: 'Ұқсас сұрақтар:' },
  not_found: { ru: '🤔 Готового ответа на этот вопрос не нашлось. Отправить его сотруднику поддержки?', kk: '🤔 Бұл сұраққа дайын жауап табылмады. Оны қолдау қызметкеріне жіберейік пе?' },
  send_as_ticket_btn: { ru: '📨 Отправить оператору', kk: '📨 Операторға жіберу' },
  too_long: { ru: 'Сообщение слишком длинное. Пожалуйста, сократите до 3000 символов.', kk: 'Хабарлама тым ұзын. 3000 таңбаға дейін қысқартыңыз.' },
  rate_limited: { ru: 'Вы отправили много обращений подряд. Пожалуйста, подождите ответа по уже отправленным — мы обязательно ответим.', kk: 'Сіз қатарынан көп өтініш жібердіңіз. Жіберілген өтініштерге жауап күтіңіз — міндетті түрде жауап береміз.' },
  card_masked: { ru: '🔒 В сообщении был номер банковской карты — мы скрыли его и не передали сотруднику.', kk: '🔒 Хабарламада банк картасының нөмірі болды — біз оны жасырдық және қызметкерге бермедік.' },
  unsupported: { ru: 'Пожалуйста, отправьте текст или скриншот.', kk: 'Мәтін немесе скриншот жіберіңіз.' },
  support_unavailable: { ru: 'Не удалось передать обращение — попробуйте ещё раз через минуту.', kk: 'Өтінішті жіберу мүмкін болмады — бір минуттан кейін қайталап көріңіз.' },
  help: {
    ru: 'Как пользоваться ботом:\n• /start или «🏠 Главное меню» — темы обращений;\n• напишите вопрос своими словами — бот найдёт ответ;\n• «✍️ Написать оператору» — передать вопрос сотруднику;\n• /lang — сменить язык.',
    kk: 'Ботты қалай пайдалану керек:\n• /start немесе «🏠 Басты мәзір» — өтініш тақырыптары;\n• сұрағыңызды өз сөзіңізбен жазыңыз — бот жауап табады;\n• «✍️ Операторға жазу» — сұрақты қызметкерге жіберу;\n• /lang — тілді ауыстыру.',
  },
};

};
__defs["./kb"] = function (module, exports, require) {
'use strict';
// База знаний: категории, вопросы-ответы на двух языках, тексты интерфейса.
// Источник — XLSX (листы «Категории», «Вопросы», «Тексты»), папка с CSV или ссылка (Google Таблица → «Опубликовать в интернете» → XLSX).
const fs = require('fs');
const path = require('path');
const { readXLSX, readCSV } = require('./xlsx');
const DEFAULT_TEXTS = require('./texts');

const LANGS = ['ru', 'kk'];
const low = s => String(s == null ? '' : s).trim().toLowerCase().replace(/ё/g, 'е');
const yes = v => !/^(нет|no|0|false|жоқ|скрыть|-)$/i.test(String(v == null ? '' : v).trim());

// Колонки узнаются по названию (порядок и лишние колонки не важны)
const COLS = {
  cat: { id: /^(id|код|код категории)$/, ru: /(назв|категор|name).*(ru|рус)|^(ru|рус(ский)?)$/, kk: /(назв|категор|name|атау).*(kk|kz|каз|қаз)|^(kk|kz|каз(ахский)?|қазақша)$/, order: /^(порядок|order|№|#)$/, active: /^(показывать|активна?|active|вкл)/, operator: /оператор/ },
  q: { id: /^(id|код)$/, cat: /категор|category/, qru: /вопрос.*(ru|рус)|question.*ru/, aru: /ответ.*(ru|рус)|answer.*ru/, qkk: /(вопрос|сұрақ).*(kk|kz|каз|қаз)|сұрақ|question.*(kk|kz)/, akk: /(ответ|жауап).*(kk|kz|каз|қаз)|жауап|answer.*(kk|kz)/, keys: /ключ|keyword|тег|синоним/, order: /^(порядок|order|№|#)$/, active: /^(показывать|активен|active|вкл)/ },
  t: { key: /^(ключ|key|код)$/, ru: /^(ru|рус|русский|текст ru|текст.*рус)/, kk: /^(kk|kz|каз|қаз|казахский|қазақша|текст kk|текст.*каз)/ },
};
function mapHeader(header, spec) {
  const h = header.map(low), m = {};
  for (const [k, re] of Object.entries(spec)) { const i = h.findIndex((x, j) => re.test(x) && !Object.values(m).includes(j)); if (i >= 0) m[k] = i; }
  return m;
}
function table(rows, spec, need, sheet, errors) {
  if (!rows || !rows.length) return [];
  const hi = rows.findIndex(r => { const m = mapHeader(r, spec); return need.every(k => k in m); });
  if (hi < 0) { errors.push(`Лист «${sheet}»: не найдены колонки ${need.join(', ')}`); return []; }
  const m = mapHeader(rows[hi], spec);
  return rows.slice(hi + 1).map((r, i) => { const o = { _row: hi + i + 2 }; for (const k in m) o[k] = String(r[m[k]] == null ? '' : r[m[k]]).trim(); return o; });
}

function build(sheets, source) {
  const errors = [], warnings = [];
  const find = re => Object.keys(sheets).find(n => re.test(low(n)));
  const catSheet = find(/категор|categor|санат/), qSheet = find(/вопрос|faq|question|сұрақ/), tSheet = find(/текст|text|мәтін/);
  if (!catSheet) errors.push('Нет листа «Категории»');
  if (!qSheet) errors.push('Нет листа «Вопросы»');
  const cats = table(sheets[catSheet], COLS.cat, ['id', 'ru'], catSheet, errors).filter(c => c.id && yes(c.active))
    .map((c, i) => ({ id: c.id.replace(/\s+/g, '_').slice(0, 24), name: { ru: c.ru, kk: c.kk || '' }, order: +c.order || i + 1, operator: /^(да|yes|1|true|иә)$/i.test(c.operator || '') || /оператор|operator/.test(low(c.id)), row: c._row }))
    .sort((a, b) => a.order - b.order);
  const catIds = new Set();
  for (const c of cats) {
    if (catIds.has(c.id)) errors.push(`Категории, строка ${c.row}: повторяется id «${c.id}»`);
    catIds.add(c.id);
    if (!c.name.kk) { warnings.push(`Категория «${c.name.ru}»: нет названия на казахском — показывается русское`); c.name.kk = c.name.ru; }
  }
  const qs = [];
  const qIds = new Set();
  table(sheets[qSheet], COLS.q, ['cat', 'qru', 'aru'], qSheet, errors).forEach((q, i) => {
    if (!q.qru && !q.aru && !q.qkk) return;
    if (!yes(q.active)) return;
    const where = `Вопросы, строка ${q._row}`;
    let catId = q.cat.replace(/\s+/g, '_');
    if (!catIds.has(catId)) { const byName = cats.find(c => low(c.name.ru) === low(q.cat) || low(c.name.kk) === low(q.cat)); if (byName) catId = byName.id; }
    if (!catIds.has(catId)) { errors.push(`${where}: неизвестная категория «${q.cat}»`); return; }
    if (!q.qru || !q.aru) { errors.push(`${where}: нет вопроса или ответа на русском`); return; }
    let id = (q.id || `q${i + 1}`).replace(/\s+/g, '_').slice(0, 24);
    if (qIds.has(id)) { errors.push(`${where}: повторяется id «${id}»`); return; }
    qIds.add(id);
    if (!q.qkk || !q.akk) warnings.push(`${where} («${q.qru.slice(0, 50)}»): нет перевода на казахский — показывается русский текст`);
    if (q.aru.length > 3900 || (q.akk || '').length > 3900) errors.push(`${where}: ответ длиннее 3900 символов (ограничение Telegram 4096)`);
    qs.push({ id, cat: catId, q: { ru: q.qru, kk: q.qkk || q.qru }, a: { ru: q.aru, kk: q.akk || q.aru }, keys: (q.keys || '').split(/[,;\n]+/).map(s => s.trim()).filter(Boolean), order: +q.order || i + 1 });
  });
  qs.sort((a, b) => a.order - b.order);
  const texts = JSON.parse(JSON.stringify(DEFAULT_TEXTS));
  if (tSheet) for (const t of table(sheets[tSheet], COLS.t, ['key', 'ru'], tSheet, errors)) {
    if (!texts[t.key]) { warnings.push(`Тексты, строка ${t._row}: неизвестный ключ «${t.key}» — пропущен`); continue; }
    if (t.ru) texts[t.key].ru = t.ru.replace(/\\n/g, '\n');
    if (t.kk) texts[t.key].kk = t.kk.replace(/\\n/g, '\n');
  }
  if (!cats.length) errors.push('Нет ни одной категории');
  if (!cats.some(c => c.operator)) warnings.push('Нет категории «Связь с оператором» (колонка «Оператор» = да) — кнопка оператора есть внутри каждой категории');
  for (const c of cats) if (!c.operator && !qs.some(q => q.cat === c.id)) warnings.push(`Категория «${c.name.ru}»: нет ни одного вопроса`);
  return { cats, qs, texts, errors, warnings, source, loadedAt: new Date().toISOString(), index: buildIndex(qs) };
}

// ---------- поиск по свободному тексту ----------
const STOP = new Set('и в во на не что как где когда мне меня у я с по за для от до из или а но же ли бы то это мой моя мои ваш вас вам нет да есть был была было почему зачем можно нужно надо ли ещё еще уже очень и мен менің маған қалай неге қайда қашан бар жоқ не мен және үшін бұл осы ма ме ба бе па пе'.split(' '));
const norm = s => low(s).replace(/[^\p{L}\p{N}\s]/gu, ' ');
const stem = w => w.length > 6 ? w.slice(0, w.length - 2) : w.length > 4 ? w.slice(0, w.length - 1) : w;
const tokens = s => norm(s).split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(stem);
function buildIndex(qs) {
  return qs.map(q => {
    const strong = new Set(), weak = new Set();
    for (const k of q.keys) tokens(k).forEach(t => strong.add(t));
    for (const l of LANGS) tokens(q.q[l]).forEach(t => strong.add(t));
    for (const l of LANGS) tokens(q.a[l]).forEach(t => weak.add(t));
    return { id: q.id, strong, weak, phrases: q.keys.map(k => norm(k).trim()).filter(k => k.includes(' ')) };
  });
}
function search(kb, text, limit = 3) {
  const t = tokens(text); const ntext = ' ' + norm(text).replace(/\s+/g, ' ') + ' ';
  if (!t.length) return [];
  const res = [];
  for (const ix of kb.index) {
    let s = 0;
    for (const w of t) {
      if (ix.strong.has(w)) s += 3;
      else if ([...ix.strong].some(x => x.length >= 4 && w.length >= 4 && (x.startsWith(w) || w.startsWith(x)))) s += 2;
      else if (ix.weak.has(w)) s += 0.5;
    }
    for (const p of ix.phrases) if (ntext.includes(' ' + p + ' ')) s += 4;
    const score = s / Math.max(2, t.length);
    if (score >= 1) res.push({ id: ix.id, score });
  }
  return res.sort((a, b) => b.score - a.score).slice(0, limit).map(r => Object.assign({ score: r.score }, kb.qs.find(q => q.id === r.id)));
}

// ---------- загрузка ----------
async function readSource(src) {
  if (/^https?:\/\//i.test(src)) {
    const r = await fetch(src, { redirect: 'follow' });
    if (!r.ok) throw new Error(`не удалось скачать базу знаний: HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf[0] === 0x50 && buf[1] === 0x4b) return readXLSX(buf);
    throw new Error('по ссылке не XLSX: в Google Таблице выберите «Файл → Поделиться → Опубликовать в интернете → формат Microsoft Excel (.xlsx)»');
  }
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    const out = {};
    for (const f of fs.readdirSync(src).filter(f => /\.csv$/i.test(f))) out[f.replace(/\.csv$/i, '')] = readCSV(fs.readFileSync(path.join(src, f), 'utf8'));
    return out;
  }
  if (/\.csv$/i.test(src)) throw new Error('укажите папку с CSV-файлами (Категории.csv, Вопросы.csv, Тексты.csv) или XLSX-файл');
  return readXLSX(fs.readFileSync(src));
}
async function load(src) { return build(await readSource(src), src); }

const t = (kb, key, lang, vars = {}) => {
  const e = (kb && kb.texts[key]) || DEFAULT_TEXTS[key];
  if (!e) return key;
  return String(e[lang] || e.ru).replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : '');
};

module.exports = { load, build, search, t, tokens, LANGS };

};
__defs["./bot"] = function (module, exports, require) {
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

};
window.RH = { KB: __req('./kb'), Bot: __req('./bot'), SHEETS: {"Инструкция":[["Как редактировать базу знаний (без программиста)"],["1. Лист «Вопросы»: одна строка = один вопрос. Колонки «Вопрос RU», «Ответ RU» обязательны; «Вопрос KK», «Ответ KK» — перевод (если пусто, показывается русский текст)."],["2. «Категория» — id категории с листа «Категории» (выбирается из списка)."],["3. «Ключевые слова» — как пользователи могут спросить своими словами, через запятую, на обоих языках. По ним бот находит ответ на свободный вопрос."],["4. «Порядок» — порядок кнопок; «Показывать» = нет — скрыть вопрос, не удаляя его."],["5. Лист «Категории»: названия кнопок главного меню; «Оператор» = да — кнопка сразу ведёт к обращению к сотруднику."],["6. Лист «Тексты»: приветствие и все сообщения бота на двух языках. {n} — номер обращения, {cat} — название категории."],["7. Сохраните файл. Бот перечитает его сам в течение минуты (для Google Таблицы — в течение 5 минут) или по команде /reload в группе поддержки; в ответ придёт отчёт об ошибках."],["8. Если в файле ошибка (например, неизвестная категория), бот продолжит работать на прежней версии базы и сообщит, что исправить."],["Ограничение Telegram: ответ — не длиннее 3900 символов, текст кнопки вопроса — до 120 символов."]],"Категории":[["id","Название RU","Название KK","Порядок","Показывать","Оператор"],["registration","🔐 Регистрация и авторизация","🔐 Тіркелу және авторизация","1","да","нет"],["rewards","💰 Начисление вознаграждений","💰 Сыйақы есептеу","2","да","нет"],["withdrawal","💳 Вывод денежных средств","💳 Ақшаны шығару","3","да","нет"],["tax","🧾 Налогообложение самозанятых","🧾 Өзін-өзі жұмыспен қамтығандарға салық салу","4","да","нет"],["documents","📄 Чеки и акты выполненных работ","📄 Чектер және орындалған жұмыстар актілері","5","да","нет"],["tech","🛠 Технические проблемы","🛠 Техникалық ақаулар","6","да","нет"],["operator","👩‍💻 Связь с оператором","👩‍💻 Оператормен байланыс","7","да","да"]],"Вопросы":[["id","Категория","Вопрос RU","Ответ RU","Вопрос KK","Ответ KK","Ключевые слова","Порядок","Показывать","Статус"],["reg_how","registration","Как зарегистрироваться в RocketHand?","Скачайте приложение RocketHand или откройте сайт платформы, нажмите «Регистрация» и укажите номер мобильного телефона. Введите код из СМС и заполните профиль: ФИО и ИИН. После проверки данных профиль станет активным — об этом придёт уведомление.","RocketHand-та қалай тіркелуге болады?","RocketHand қосымшасын жүктеп алыңыз немесе платформа сайтын ашыңыз, «Тіркелу» батырмасын басып, ұялы телефон нөмірін көрсетіңіз. СМС-тегі кодты енгізіп, профильді толтырыңыз: аты-жөні және ЖСН. Деректер тексерілгеннен кейін профиль белсенді болады — бұл туралы хабарлама келеді.","регистрация, зарегистрироваться, создать аккаунт, новый аккаунт, тіркелу, тіркелу қалай, аккаунт ашу","1","да","черновик — заменить утверждённым текстом"],["reg_sms","registration","Не приходит СМС с кодом","1. Проверьте, что номер введён правильно, в формате +7 7XX XXX XX XX.\n2. Подождите 1–2 минуты и нажмите «Отправить код повторно».\n3. Проверьте, не заблокированы ли СМС от коротких номеров у вашего оператора и есть ли сигнал сети.\n4. Перезагрузите телефон.\nЕсли код так и не пришёл — напишите оператору и укажите номер телефона (без кода).","Коды бар СМС келмейді","1. Нөмірдің дұрыс енгізілгенін тексеріңіз: +7 7XX XXX XX XX форматында.\n2. 1–2 минут күтіп, «Кодты қайта жіберу» батырмасын басыңыз.\n3. Ұялы байланыс операторыңызда қысқа нөмірлерден келетін СМС бұғатталмағанын және желі бар екенін тексеріңіз.\n4. Телефонды қайта іске қосыңыз.\nКод бәрібір келмесе — операторға жазып, телефон нөмірін көрсетіңіз (кодсыз).","смс не приходит, код не приходит, нет смс, не пришел код, смс келмейді, код келмеді, код келмейді","2","да","черновик — заменить утверждённым текстом"],["reg_password","registration","Забыл пароль. Как восстановить доступ?","На экране входа нажмите «Забыли пароль?», укажите номер телефона и подтвердите его кодом из СМС. После этого задайте новый пароль. Никому не сообщайте код из СМС — сотрудники поддержки его никогда не спрашивают.","Құпиясөзді ұмыттым. Қолжетімділікті қалай қалпына келтіруге болады?","Кіру экранында «Құпиясөзді ұмыттыңыз ба?» батырмасын басып, телефон нөмірін көрсетіңіз және оны СМС-тегі кодпен растаңыз. Содан кейін жаңа құпиясөз орнатыңыз. СМС-тегі кодты ешкімге айтпаңыз — қолдау қызметкерлері оны ешқашан сұрамайды.","забыл пароль, восстановить пароль, сброс пароля, не могу войти, не помню пароль, құпиясөзді ұмыттым, құпиясөз, кіре алмаймын","3","да","черновик — заменить утверждённым текстом"],["reg_blocked","registration","Аккаунт заблокирован или не проходит проверку","Проверка профиля может не пройти, если ФИО или ИИН введены с ошибкой либо не совпадают с данными самозанятого. Откройте профиль, исправьте данные и отправьте на проверку повторно. Если аккаунт заблокирован — напишите оператору, сотрудник проверит причину.","Аккаунт бұғатталды немесе тексеруден өтпейді","Аты-жөні немесе ЖСН қате енгізілсе не өзін-өзі жұмыспен қамтыған тұлғаның деректерімен сәйкес келмесе, профиль тексеруден өтпеуі мүмкін. Профильді ашып, деректерді түзетіңіз де, қайта тексеруге жіберіңіз. Аккаунт бұғатталса — операторға жазыңыз, қызметкер себебін тексереді.","заблокирован, блокировка, не проходит проверку, верификация, отклонен профиль, бұғатталды, тексеруден өтпейді","4","да","черновик — заменить утверждённым текстом"],["reg_phone","registration","Как сменить номер телефона?","Сменить номер можно в профиле: «Настройки» → «Номер телефона». Потребуется подтвердить старый и новый номера кодами из СМС. Если доступа к старому номеру нет — напишите оператору.","Телефон нөмірін қалай ауыстыруға болады?","Нөмірді профильде ауыстыруға болады: «Баптаулар» → «Телефон нөмірі». Ескі және жаңа нөмірлерді СМС-кодтармен растау қажет. Ескі нөмірге қолжетімділік болмаса — операторға жазыңыз.","сменить номер, поменять телефон, новый номер, нөмірді ауыстыру, телефонды ауыстыру","5","да","черновик — заменить утверждённым текстом"],["rew_when","rewards","Когда начисляется вознаграждение?","Вознаграждение начисляется после того, как заказчик подтвердит выполнение задания. Статус и сумма видны в разделе «Мои задания» и в истории операций. Срок подтверждения указан в условиях задания.","Сыйақы қашан есептеледі?","Сыйақы тапсырыс беруші тапсырманың орындалғанын растағаннан кейін есептеледі. Мәртебесі мен сомасы «Менің тапсырмаларым» бөлімінде және операциялар тарихында көрінеді. Растау мерзімі тапсырма шарттарында көрсетілген.","когда начислят, начисление, вознаграждение, оплата за задание, заработок, сыйақы қашан, сыйақы есептеу","1","да","черновик — заменить утверждённым текстом"],["rew_missing","rewards","Вознаграждение не начислено","Проверьте статус задания в разделе «Мои задания»:\n• «На проверке» — заказчик ещё не подтвердил выполнение, дождитесь проверки;\n• «Отклонено» — откройте задание и посмотрите комментарий заказчика;\n• «Выполнено», но денег нет — напишите оператору и укажите номер или название задания.","Сыйақы есептелмеді","«Менің тапсырмаларым» бөлімінде тапсырма мәртебесін тексеріңіз:\n• «Тексеруде» — тапсырыс беруші әлі растамады, тексеруді күтіңіз;\n• «Қабылданбады» — тапсырманы ашып, тапсырыс берушінің түсініктемесін қараңыз;\n• «Орындалды», бірақ ақша жоқ — операторға жазып, тапсырманың нөмірін немесе атауын көрсетіңіз.","не начислили, не пришло вознаграждение, нет денег за задание, не заплатили, сыйақы келмеді, ақша түспеді, төленбеді","2","да","черновик — заменить утверждённым текстом"],["rew_amount","rewards","Сумма вознаграждения меньше ожидаемой","Из суммы вознаграждения может удерживаться налог по режиму самозанятых и, если это предусмотрено условиями, комиссия платформы. Подробная расшифровка — в истории операций: откройте нужную операцию. Если расчёт всё равно не сходится — напишите оператору.","Сыйақы сомасы күткеннен аз","Сыйақы сомасынан өзін-өзі жұмыспен қамтығандар режимі бойынша салық және, егер шарттарда көзделсе, платформа комиссиясы ұсталуы мүмкін. Толық есеп операциялар тарихында: қажетті операцияны ашыңыз. Есеп бәрібір сәйкес келмесе — операторға жазыңыз.","меньше, удержали, комиссия, сумма не та, недоплатили, аз түсті, ұсталды, комиссия","3","да","черновик — заменить утверждённым текстом"],["rew_history","rewards","Где посмотреть историю начислений?","История начислений и выплат — в разделе «Баланс» → «История операций». Можно отфильтровать операции по периоду.","Есептеулер тарихын қайдан көруге болады?","Есептеулер мен төлемдер тарихы — «Баланс» → «Операциялар тарихы» бөлімінде. Операцияларды кезең бойынша сүзуге болады.","история, баланс, где посмотреть, выписка, начисления, тарих, баланс, операциялар","4","да","черновик — заменить утверждённым текстом"],["wd_how","withdrawal","Как вывести деньги?","Откройте «Баланс» → «Вывести», выберите сохранённую карту или счёт, укажите сумму и подтвердите операцию. Деньги можно выводить только на карту или счёт, оформленные на ваше имя.","Ақшаны қалай шығаруға болады?","«Баланс» → «Шығару» бөлімін ашып, сақталған картаны немесе шотты таңдаңыз, соманы көрсетіп, операцияны растаңыз. Ақшаны тек өз атыңызға ресімделген картаға немесе шотқа шығаруға болады.","вывести деньги, вывод, снять деньги, перевести на карту, ақша шығару, шығару, картаға аудару","1","да","черновик — заменить утверждённым текстом"],["wd_time","withdrawal","Сколько идёт вывод денег?","Обычно деньги поступают в течение нескольких минут, но банк может зачислять перевод до 3 рабочих дней. Статус вывода виден в истории операций.","Ақша шығару қанша уақыт алады?","Әдетте ақша бірнеше минут ішінде түседі, бірақ банк аударымды 3 жұмыс күніне дейін есептеуі мүмкін. Шығару мәртебесі операциялар тарихында көрінеді.","сколько идет, долго, когда придут деньги, срок вывода, қанша уақыт, қашан түседі, ұзақ","2","да","черновик — заменить утверждённым текстом"],["wd_failed","withdrawal","Вывод не прошёл или деньги не пришли","Проверьте статус в истории операций:\n• «В обработке» — подождите, банк ещё зачисляет перевод;\n• «Отклонён» — средства вернутся на баланс; проверьте, что карта действует и оформлена на вас;\n• «Выполнен», но денег нет больше 3 рабочих дней — напишите оператору, указав дату и сумму вывода.\n🔒 Не отправляйте номер карты полностью и CVV-код.","Шығару өтпеді немесе ақша келмеді","Операциялар тарихында мәртебені тексеріңіз:\n• «Өңделуде» — күтіңіз, банк аударымды әлі есептеп жатыр;\n• «Қабылданбады» — қаражат балансқа қайтарылады; картаның жарамды және сіздің атыңызға ресімделгенін тексеріңіз;\n• «Орындалды», бірақ 3 жұмыс күнінен астам ақша жоқ — шығару күні мен сомасын көрсетіп, операторға жазыңыз.\n🔒 Картаның толық нөмірін және CVV-кодын жібермеңіз.","не пришли деньги, вывод не прошел, отклонен, ошибка вывода, деньги не дошли, ақша келмеді, шығару өтпеді, қабылданбады","3","да","черновик — заменить утверждённым текстом"],["wd_card","withdrawal","Как добавить или сменить карту для вывода?","Откройте «Баланс» → «Способы вывода» → «Добавить карту». Данные карты вводятся только на защищённой странице банка — бот и сотрудники поддержки их не запрашивают.","Шығаруға арналған картаны қалай қосуға немесе ауыстыруға болады?","«Баланс» → «Шығару тәсілдері» → «Карта қосу» бөлімін ашыңыз. Карта деректері тек банктің қорғалған бетінде енгізіледі — бот пен қолдау қызметкерлері оларды сұрамайды.","добавить карту, сменить карту, новая карта, привязать карту, карта қосу, картаны ауыстыру","4","да","черновик — заменить утверждённым текстом"],["tax_who","tax","Кто такой самозанятый и нужно ли регистрироваться?","Самозанятый — физическое лицо, которое оказывает услуги и платит налог по упрощённому специальному режиму. Чтобы получать вознаграждения на платформе, нужно иметь статус самозанятого — порядок регистрации указан в разделе «Профиль» → «Налоговый статус». Требования устанавливает Налоговый кодекс РК.","Өзін-өзі жұмыспен қамтыған тұлға дегеніміз кім және тіркелу керек пе?","Өзін-өзі жұмыспен қамтыған тұлға — қызмет көрсететін және оңайлатылған арнаулы режим бойынша салық төлейтін жеке тұлға. Платформада сыйақы алу үшін өзін-өзі жұмыспен қамтыған мәртебесі болуы қажет — тіркелу тәртібі «Профиль» → «Салық мәртебесі» бөлімінде көрсетілген. Талаптарды ҚР Салық кодексі белгілейді.","самозанятый, статус, режим, регистрация самозанятого, ИП, өзін-өзі жұмыспен қамтыған, мәртебе, салық режимі","1","да","черновик — заменить утверждённым текстом"],["tax_pay","tax","Нужно ли платить налог самому?","Если платформа удерживает налог при выплате, отдельно платить его не нужно — удержанная сумма видна в расшифровке операции. Актуальную ставку и порядок уплаты уточняйте на сайте Комитета госдоходов (kgd.gov.kz) или у оператора.","Салықты өзім төлеуім керек пе?","Егер платформа төлем кезінде салықты ұстаса, оны бөлек төлеудің қажеті жоқ — ұсталған сома операцияның толық есебінде көрінеді. Өзекті мөлшерлеме мен төлеу тәртібін Мемлекеттік кірістер комитетінің сайтынан (kgd.gov.kz) немесе оператордан нақтылаңыз.","платить налог, налог самому, удержание налога, ставка налога, ИПН, салық төлеу, салық мөлшерлемесі","2","да","черновик — заменить утверждённым текстом"],["tax_cert","tax","Как получить справку об уплаченных налогах?","Сведения об уплаченных налогах доступны в личном кабинете налогоплательщика на cabinet.kgd.gov.kz и в eGov. Если нужна справка о выплатах на платформе — напишите оператору, указав период.","Төленген салықтар туралы анықтаманы қалай алуға болады?","Төленген салықтар туралы мәліметтер cabinet.kgd.gov.kz сайтындағы салық төлеушінің жеке кабинетінде және eGov-та қолжетімді. Платформадағы төлемдер туралы анықтама қажет болса — кезеңді көрсетіп, операторға жазыңыз.","справка, налоги, уплаченные налоги, подтверждение дохода, анықтама, төленген салық","3","да","черновик — заменить утверждённым текстом"],["doc_check","documents","Где взять чек по выплате?","Чек формируется автоматически после каждой выплаты. Откройте «Баланс» → «История операций», выберите операцию и нажмите «Чек» — его можно скачать или отправить.","Төлем бойынша чекті қайдан алуға болады?","Чек әр төлемнен кейін автоматты түрде қалыптасады. «Баланс» → «Операциялар тарихы» бөлімін ашып, операцияны таңдаңыз да, «Чек» батырмасын басыңыз — оны жүктеп алуға немесе жіберуге болады.","чек, где чек, скачать чек, квитанция, чек қайда, чекті жүктеу, түбіртек","1","да","черновик — заменить утверждённым текстом"],["doc_act","documents","Как сформировать акт выполненных работ?","Акт выполненных работ формируется по завершённому заданию: откройте задание → «Документы» → «Акт». Проверьте данные и подпишите акт, если это требуется условиями. Готовый акт можно скачать в PDF.","Орындалған жұмыстар актісін қалай қалыптастыруға болады?","Орындалған жұмыстар актісі аяқталған тапсырма бойынша қалыптасады: тапсырманы ашыңыз → «Құжаттар» → «Акт». Деректерді тексеріп, егер шарттарда талап етілсе, актіге қол қойыңыз. Дайын актіні PDF түрінде жүктеп алуға болады.","акт, акт выполненных работ, сформировать акт, подписать акт, акт қалыптастыру, орындалған жұмыстар актісі","2","да","черновик — заменить утверждённым текстом"],["doc_error","documents","В чеке или акте ошибка","Если в чеке или акте неверные данные (ФИО, ИИН, сумма, дата), напишите оператору: укажите номер задания или дату операции и что нужно исправить. Скриншот документа поможет решить вопрос быстрее.","Чекте немесе актіде қате бар","Чекте немесе актіде деректер қате болса (аты-жөні, ЖСН, сома, күні), операторға жазыңыз: тапсырма нөмірін немесе операция күнін және нені түзету керегін көрсетіңіз. Құжаттың скриншоты мәселені тезірек шешуге көмектеседі.","ошибка в чеке, ошибка в акте, неправильный акт, исправить чек, чектегі қате, актідегі қате","3","да","черновик — заменить утверждённым текстом"],["tech_app","tech","Приложение не открывается или вылетает","1. Обновите приложение до последней версии в App Store или Google Play.\n2. Перезапустите приложение и телефон.\n3. Проверьте интернет: попробуйте Wi-Fi и мобильную сеть.\n4. Если не помогло — переустановите приложение (данные аккаунта сохранятся).\nЕсли ошибка повторяется — напишите оператору, приложите скриншот и укажите модель телефона.","Қосымша ашылмайды немесе жабылып қалады","1. Қосымшаны App Store немесе Google Play-де соңғы нұсқаға дейін жаңартыңыз.\n2. Қосымшаны және телефонды қайта іске қосыңыз.\n3. Интернетті тексеріңіз: Wi-Fi мен мобильді желіні қолданып көріңіз.\n4. Көмектеспесе — қосымшаны қайта орнатыңыз (аккаунт деректері сақталады).\nҚате қайталанса — операторға жазып, скриншот қоса беріңіз және телефон моделін көрсетіңіз.","не открывается, вылетает, зависает, не работает приложение, ошибка, глючит, ашылмайды, жабылып қалады, қосымша жұмыс істемейді","1","да","черновик — заменить утверждённым текстом"],["tech_error","tech","На экране ошибка — что делать?","Сделайте скриншот ошибки и попробуйте повторить действие через несколько минут. Если ошибка не исчезла — напишите оператору: приложите скриншот и опишите, что вы делали перед её появлением.","Экранда қате шықты — не істеу керек?","Қатенің скриншотын жасап, әрекетті бірнеше минуттан кейін қайталап көріңіз. Қате жойылмаса — операторға жазыңыз: скриншотты қоса беріп, қате шыққанға дейін не істегеніңізді сипаттаңыз.","ошибка, сбой, что-то пошло не так, не загружается, қате, ақау, жүктелмейді","2","да","черновик — заменить утверждённым текстом"],["tech_notify","tech","Не приходят уведомления","Проверьте, что уведомления для приложения RocketHand разрешены в настройках телефона и не включён режим «Не беспокоить» или энергосбережения. Выйдите из аккаунта и войдите снова.","Хабарландырулар келмейді","Телефон баптауларында RocketHand қосымшасы үшін хабарландырулар рұқсат етілгенін және «Мазаламау» немесе қуатты үнемдеу режимі қосылмағанын тексеріңіз. Аккаунттан шығып, қайта кіріңіз.","уведомления, пуш, не приходят уведомления, push, хабарландыру, хабарлама келмейді","3","да","черновик — заменить утверждённым текстом"],["tech_lang","tech","Как сменить язык в боте?","Отправьте команду /lang или нажмите в главном меню кнопку «🌐 Қазақ тілі».","Боттағы тілді қалай ауыстыруға болады?","/lang командасын жіберіңіз немесе басты мәзірдегі «🌐 Русский язык» батырмасын басыңыз.","язык, сменить язык, казахский, русский, тіл, тілді ауыстыру, қазақша, орысша","4","да","черновик — заменить утверждённым текстом"],["tech_security","tech","Мне пишут от имени поддержки и просят код из СМС","Это мошенники. Сотрудники RocketHand никогда не запрашивают коды из СМС, пароли и данные банковских карт. Не сообщайте их никому. Если вы уже передали код — сразу смените пароль и напишите оператору.","Маған қолдау атынан жазып, СМС-кодты сұрайды","Бұл — алаяқтар. RocketHand қызметкерлері СМС-кодтарды, құпиясөздерді және банк картасының деректерін ешқашан сұрамайды. Оларды ешкімге айтпаңыз. Егер кодты беріп қойсаңыз — құпиясөзді дереу ауыстырып, операторға жазыңыз.","мошенники, просят код, развод, безопасность, взлом, алаяқтар, кодты сұрайды, қауіпсіздік","5","да","черновик — заменить утверждённым текстом"]],"Тексты":[["Ключ","RU","KK","Где используется"],["welcome","Здравствуйте! 👋 Это бот технической поддержки RocketHand.\nЗдесь можно быстро найти ответ на частый вопрос или написать сотруднику поддержки. Бот работает круглосуточно.","Сәлеметсіз бе! 👋 Бұл — RocketHand техникалық қолдау боты.\nМұнда жиі қойылатын сұраққа жылдам жауап табуға немесе қолдау қызметкеріне жазуға болады. Бот тәулік бойы жұмыс істейді.","Приветствие при /start"],["choose_lang","Выберите язык / Тілді таңдаңыз:","Тілді таңдаңыз / Выберите язык:",""],["lang_set","Язык: русский 🇷🇺","Тіл: қазақ тілі 🇰🇿",""],["main_menu","🏠 Главное меню\nВыберите тему обращения или просто напишите вопрос своими словами:","🏠 Басты мәзір\nӨтініш тақырыбын таңдаңыз немесе сұрағыңызды өз сөзіңізбен жазыңыз:","Заголовок главного меню"],["menu_btn","🏠 Главное меню","🏠 Басты мәзір",""],["back_btn","⬅️ Назад","⬅️ Артқа",""],["lang_btn","🌐 Қазақ тілі","🌐 Русский язык",""],["operator_btn","✍️ Написать оператору","✍️ Операторға жазу",""],["cancel_btn","❌ Отмена","❌ Болдырмау",""],["category_intro","📂 {cat}\nВыберите вопрос:","📂 {cat}\nСұрақты таңдаңыз:",""],["category_empty","📂 {cat}\nПо этой теме готовых ответов пока нет. Напишите оператору — он поможет.","📂 {cat}\nБұл тақырып бойынша дайын жауаптар әзірге жоқ. Операторға жазыңыз — ол көмектеседі.",""],["helpful_btn","👍 Помогло","👍 Көмектесті",""],["not_helpful_btn","👎 Не помогло","👎 Көмектеспеді",""],["thanks_feedback","Спасибо за оценку! 🙌","Бағалағаныңызға рахмет! 🙌",""],["not_helpful_reply","Жаль, что ответ не помог. Опишите проблему оператору — он разберётся.","Жауап көмектеспегеніне өкінеміз. Мәселені операторға сипаттаңыз — ол көмектеседі.",""],["ask_operator","✍️ Опишите проблему одним сообщением: что случилось, на каком шаге, что вы видите на экране. Можно приложить скриншот.\n\n🔒 Не отправляйте пароли, коды из СМС и данные банковских карт — сотрудники поддержки их никогда не запрашивают.","✍️ Мәселені бір хабарламамен сипаттаңыз: не болды, қай қадамда, экранда не көрінеді. Скриншот қоса беруге болады.\n\n🔒 Құпиясөздерді, СМС-кодтарды және банк картасының деректерін жібермеңіз — қолдау қызметкерлері оларды ешқашан сұрамайды.","Подсказка перед обращением к оператору"],["ticket_sent","✅ Обращение №{n} передано в поддержку. Ответ придёт сюда, в этот чат.\nОбычно отвечаем в рабочее время в течение часа.","✅ №{n} өтініш қолдау қызметіне жіберілді. Жауап осы чатқа келеді.\nӘдетте жұмыс уақытында бір сағат ішінде жауап береміз.","Подтверждение, что обращение передано ({n} — номер)"],["ticket_followup_sent","✅ Дополнение к обращению №{n} передано.","✅ №{n} өтінішке толықтыру жіберілді.",""],["ticket_reply","💬 Ответ поддержки по обращению №{n}:","💬 №{n} өтініш бойынша қолдау жауабы:","Заголовок ответа оператора"],["reply_btn","✍️ Ответить","✍️ Жауап беру",""],["ticket_closed","✅ Обращение №{n} закрыто. Если вопрос остался — напишите снова, мы поможем.","✅ №{n} өтініш жабылды. Сұрақ қалса — қайта жазыңыз, көмектесеміз.","Сообщение о закрытии обращения"],["found_intro","🔎 Похоже, вот ответ на ваш вопрос:","🔎 Сұрағыңызға жауап мынау болуы мүмкін:",""],["also_btn","Ещё похожие вопросы:","Ұқсас сұрақтар:",""],["not_found","🤔 Готового ответа на этот вопрос не нашлось. Отправить его сотруднику поддержки?","🤔 Бұл сұраққа дайын жауап табылмады. Оны қолдау қызметкеріне жіберейік пе?","Когда ответ не найден"],["send_as_ticket_btn","📨 Отправить оператору","📨 Операторға жіберу",""],["too_long","Сообщение слишком длинное. Пожалуйста, сократите до 3000 символов.","Хабарлама тым ұзын. 3000 таңбаға дейін қысқартыңыз.",""],["rate_limited","Вы отправили много обращений подряд. Пожалуйста, подождите ответа по уже отправленным — мы обязательно ответим.","Сіз қатарынан көп өтініш жібердіңіз. Жіберілген өтініштерге жауап күтіңіз — міндетті түрде жауап береміз.",""],["card_masked","🔒 В сообщении был номер банковской карты — мы скрыли его и не передали сотруднику.","🔒 Хабарламада банк картасының нөмірі болды — біз оны жасырдық және қызметкерге бермедік.",""],["unsupported","Пожалуйста, отправьте текст или скриншот.","Мәтін немесе скриншот жіберіңіз.",""],["support_unavailable","Не удалось передать обращение — попробуйте ещё раз через минуту.","Өтінішті жіберу мүмкін болмады — бір минуттан кейін қайталап көріңіз.",""],["help","Как пользоваться ботом:\n• /start или «🏠 Главное меню» — темы обращений;\n• напишите вопрос своими словами — бот найдёт ответ;\n• «✍️ Написать оператору» — передать вопрос сотруднику;\n• /lang — сменить язык.","Ботты қалай пайдалану керек:\n• /start немесе «🏠 Басты мәзір» — өтініш тақырыптары;\n• сұрағыңызды өз сөзіңізбен жазыңыз — бот жауап табады;\n• «✍️ Операторға жазу» — сұрақты қызметкерге жіберу;\n• /lang — тілді ауыстыру.","Команда /help"]]} };
})();
