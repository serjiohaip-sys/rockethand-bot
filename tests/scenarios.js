'use strict';
// Тестовые сценарии взаимодействия с ботом (критерий приёмки: не менее 20).
// Запуск: node tests/scenarios.js  — результаты печатаются и сохраняются в docs/TEST_REPORT.md
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createBot, maskCards } = require('../lib/bot');
const { createStore } = require('../lib/store');
const { createKbHolder } = require('../lib/kbholder');
const { fakeApi, user, msg, groupMsg, cb } = require('./fake');

const ROOT = path.join(__dirname, '..');
const GROUP = '-1001234567890';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rh-bot-'));
const results = [];
let timings = [];

async function setup({ kbSource = path.join(ROOT, 'kb', 'knowledge_base.xlsx'), dataFile = path.join(tmp, 'state-' + Math.random().toString(36).slice(2) + '.json'), adminIds = [] } = {}) {
  const api = fakeApi();
  const holder = createKbHolder(kbSource);
  await holder.reload(true);
  const store = createStore(dataFile);
  const bot = createBot({ api, getKb: holder.get, store, config: { supportChatId: GROUP, adminIds }, reloadKb: () => holder.reload(), log: () => {} });
  const send = async up => { const t0 = process.hrtime.bigint(); await bot.handleUpdate(up); timings.push(Number(process.hrtime.bigint() - t0) / 1e6); };
  return { api, holder, store, bot, send, dataFile, kb: () => holder.get() };
}
const last = (api, chatId) => { const s = api.sent(chatId); return s[s.length - 1]; };
const buttons = c => (c && c.p.reply_markup && c.p.reply_markup.inline_keyboard || []).flat();
const btnData = (c, re) => { const b = buttons(c).find(x => re.test(x.text)); if (!b) throw new Error('нет кнопки ' + re + ' среди: ' + buttons(c).map(x => x.text).join(' | ')); return b.callback_data; };
function assert(cond, what) { if (!cond) throw new Error(what); }
async function ready(lang = 'ru', id = 7001) { const env = await setup(); const u = user(id); await env.send(msg(u, '/start')); await env.send(cb(u, 'L:' + lang)); return Object.assign(env, { u }); }

const S = [];
const scenario = (name, check, fn) => S.push({ name, check, fn });

scenario('Запуск командой /start новым пользователем', 'Приветствие на двух языках и выбор языка', async () => {
  const { api, send } = await setup(); const u = user(7001);
  await send(msg(u, '/start'));
  const m = last(api, u.id);
  assert(/Здравствуйте/.test(m.p.text) && /Сәлеметсіз бе/.test(m.p.text), 'приветствие на двух языках');
  assert(buttons(m).some(b => b.callback_data === 'L:ru') && buttons(m).some(b => b.callback_data === 'L:kk'), 'кнопки языков');
});
scenario('Выбор русского языка', 'Главное меню на русском, 7 категорий, постоянная кнопка «Главное меню»', async () => {
  const { api, u } = await ready('ru');
  const all = api.sent(u.id);
  assert(all.some(c => c.p.reply_markup && c.p.reply_markup.keyboard && c.p.reply_markup.keyboard[0][0].text === '🏠 Главное меню'), 'постоянная кнопка меню');
  const m = all[all.length - 1];
  assert(/Главное меню/.test(m.p.text), 'заголовок меню');
  const cats = buttons(m).filter(b => /^[CO]:/.test(b.callback_data));
  assert(cats.length === 7, 'категорий: ' + cats.length);
});
scenario('Выбор казахского языка', 'Меню, кнопки и категории на казахском', async () => {
  const { api, u } = await ready('kk');
  const m = last(api, u.id);
  assert(/Басты мәзір/.test(m.p.text), 'заголовок на казахском');
  assert(buttons(m).some(b => /Ақшаны шығару/.test(b.text)) && buttons(m).some(b => /Оператормен байланыс/.test(b.text)), 'категории на казахском');
});
scenario('Все категории обращений доступны', 'Каждая из 7 категорий открывается: 6 — список вопросов, «Связь с оператором» — форма обращения', async () => {
  const { api, u, send } = await ready('ru');
  const menu = last(api, u.id);
  const need = ['Регистрация и авторизация', 'Начисление вознаграждений', 'Вывод денежных средств', 'Налогообложение самозанятых', 'Чеки и акты выполненных работ', 'Технические проблемы', 'Связь с оператором'];
  for (const name of need) {
    const b = buttons(menu).find(x => x.text.includes(name)); assert(b, 'нет категории ' + name);
    await send(cb(u, b.callback_data));
    const m = last(api, u.id);
    if (name === 'Связь с оператором') assert(/Опишите проблему/.test(m.p.text), 'форма обращения');
    else assert(buttons(m).filter(x => x.callback_data.startsWith('Q:')).length >= 3, `в «${name}» нет вопросов`);
    await send(cb(u, 'M'));
  }
});
scenario('Ответ из базы знаний (RU)', 'Нажатие на вопрос возвращает утверждённый ответ слово в слово', async () => {
  const { api, u, send, kb } = await ready('ru');
  await send(cb(u, 'C:withdrawal')); await send(cb(u, 'Q:wd_how'));
  const q = kb().qs.find(x => x.id === 'wd_how');
  assert(last(api, u.id).p.text.includes(q.a.ru), 'текст ответа совпадает с базой');
});
scenario('Ответ из базы знаний (KK)', 'Тот же вопрос на казахском — казахский ответ из базы', async () => {
  const { api, u, send, kb } = await ready('kk');
  await send(cb(u, 'Q:wd_how'));
  const q = kb().qs.find(x => x.id === 'wd_how');
  assert(last(api, u.id).p.text.includes(q.a.kk), 'казахский ответ');
});
scenario('Возврат назад из ответа', 'Кнопка «Назад» под ответом открывает категорию вопроса', async () => {
  const { api, u, send } = await ready('ru');
  await send(cb(u, 'Q:reg_sms'));
  await send(cb(u, btnData(last(api, u.id), /Назад/)));
  assert(/Регистрация и авторизация/.test(last(api, u.id).p.text), 'открыта категория');
});
scenario('Возврат в главное меню с любого шага', 'Кнопка «🏠 Главное меню» из формы обращения сбрасывает шаг; следующее сообщение не уходит оператору', async () => {
  const { api, u, send, store } = await ready('ru');
  await send(cb(u, 'O:-'));
  assert(store.data.users[u.id].state && store.data.users[u.id].state.step === 'ticket', 'ждём текст обращения');
  await send(msg(u, '🏠 Главное меню'));
  assert(/Главное меню/.test(last(api, u.id).p.text) && !store.data.users[u.id].state, 'меню, шаг сброшен');
  const n = api.calls.length; await send(msg(u, 'не приходит смс'));
  assert(!api.since(n).some(c => String(c.p.chat_id) === GROUP), 'в группу ничего не ушло');
});
scenario('Команда /menu и кнопка «Отмена»', 'Возврат в меню командой и кнопкой «Отмена» в форме обращения', async () => {
  const { api, u, send } = await ready('ru');
  await send(cb(u, 'C:tax')); await send(msg(u, '/menu'));
  assert(/Главное меню/.test(last(api, u.id).p.text), '/menu');
  await send(cb(u, 'O:-')); await send(cb(u, btnData(last(api, u.id), /Отмена/)));
  assert(/Главное меню/.test(last(api, u.id).p.text), 'отмена');
});
scenario('Поиск ответа по свободному тексту (RU)', 'Вопрос своими словами «не приходит смс с кодом» → ответ из базы', async () => {
  const { api, u, send } = await ready('ru');
  await send(msg(u, 'не приходит смс с кодом'));
  const m = last(api, u.id); assert(/Не приходит СМС с кодом/.test(m.p.text) && /Отправить код повторно/.test(m.p.text), 'найден ответ');
});
scenario('Поиск ответа по свободному тексту (KK)', '«ақша келмеді» → ответ о выводе денег на казахском', async () => {
  const { api, u, send } = await ready('kk');
  await send(msg(u, 'ақша келмеді'));
  assert(/Шығару өтпеді/.test(last(api, u.id).p.text), 'найден ответ на казахском');
});
scenario('Вопрос без ответа → оператору в один клик', 'Нет ответа в базе — кнопка «Отправить оператору» передаёт исходный текст и Telegram ID в группу', async () => {
  const { api, u, send } = await ready('ru');
  await send(msg(u, 'Хочу сотрудничать как юридическое лицо, кому написать?'));
  const m = last(api, u.id); assert(/не нашлось/.test(m.p.text), 'предложено оператору');
  await send(cb(u, btnData(m, /Отправить оператору/)));
  const g = last(api, GROUP); assert(g && /юридическое лицо/.test(g.p.text) && g.p.text.includes(`<code>${u.id}</code>`), 'в группе текст и ID');
});
scenario('Обращение к оператору', 'В группу приходят: номер обращения, категория, язык, имя, @username, Telegram ID и текст; пользователь получает подтверждение с номером', async () => {
  const { api, u, send } = await ready('ru');
  await send(cb(u, 'C:withdrawal')); await send(cb(u, 'O:withdrawal'));
  await send(msg(u, 'Вывела 15000 тг 3 дня назад, статус «Выполнен», денег нет'));
  const g = last(api, GROUP).p.text;
  for (const part of ['Обращение №1', 'Вывод денежных средств', 'русский', 'Айгерим', '@aigerim_test', `<code>${u.id}</code>`, 'Вывела 15000']) assert(g.includes(part), 'нет в обращении: ' + part);
  assert(/Обращение №1 передано/.test(last(api, u.id).p.text), 'подтверждение пользователю');
});
scenario('Обращение со скриншотом', 'Фото с подписью: в группу уходит карточка обращения и само фото ответом на неё', async () => {
  const { api, u, send } = await ready('ru');
  await send(cb(u, 'O:-'));
  const n = api.calls.length;
  await send(msg(u, undefined, { caption: 'Вот ошибка при входе', photo: [{ file_id: 'AgAC', width: 800, height: 600 }] }));
  const calls = api.since(n).filter(c => String(c.p.chat_id) === GROUP);
  assert(calls[0].method === 'sendMessage' && /Вот ошибка при входе/.test(calls[0].p.text), 'карточка');
  assert(calls[1] && calls[1].method === 'copyMessage' && String(calls[1].p.from_chat_id) === String(u.id), 'фото скопировано в группу');
});
scenario('Ответ оператора пользователю', 'Сотрудник отвечает (reply) на обращение в группе — пользователь получает ответ с номером обращения', async () => {
  const { api, u, send, store } = await ready('ru');
  await send(cb(u, 'O:-')); await send(msg(u, 'Не могу войти'));
  const mid = store.data.tickets[1].msgIds[0];
  await send(groupMsg(GROUP, user(9001, { first_name: 'Оператор', username: 'op_dana' }), 'Здравствуйте! Сбросили блокировку, попробуйте войти снова.', mid));
  const m = last(api, u.id); assert(/Ответ поддержки по обращению №1/.test(m.p.text) && /Сбросили блокировку/.test(m.p.text), 'ответ доставлен');
  assert(buttons(m).some(b => b.callback_data === 'R:1'), 'кнопка «Ответить»');
});
scenario('Дополнение пользователя к обращению', 'Кнопка «Ответить» под ответом оператора — сообщение уходит в группу как дополнение к тому же обращению', async () => {
  const env = await ready('ru'); const { api, u, send, store } = env;
  await send(cb(u, 'O:-')); await send(msg(u, 'Не приходит чек'));
  const mid = store.data.tickets[1].msgIds[0];
  await send(groupMsg(GROUP, user(9001), 'Уточните дату операции', mid));
  await send(cb(u, 'R:1')); await send(msg(u, '12 декабря, 25 000 тг'));
  const g = last(api, GROUP); assert(/Дополнение к обращению №1/.test(g.p.text) && g.p.reply_parameters.message_id === mid, 'дополнение ответом на карточку');
  assert(Object.keys(store.data.tickets).length === 1, 'новое обращение не создано');
});
scenario('Закрытие обращения', '«✅ Закрыть» в группе: пользователь уведомлён, кнопка меняется; посторонний не может закрыть', async () => {
  const { api, u, send, store } = await ready('ru');
  await send(cb(u, 'O:-')); await send(msg(u, 'Вопрос по акту'));
  await send(cb(user(9001, { username: 'op_dana' }), 'Z:1', { chatId: GROUP }, 'supergroup'));
  assert(store.data.tickets[1].status === 'closed', 'закрыто');
  assert(/Обращение №1 закрыто/.test(last(api, u.id).p.text), 'пользователь уведомлён');
  assert(api.calls.some(c => c.method === 'editMessageReplyMarkup' && /Закрыто — @op_dana/.test(JSON.stringify(c.p))), 'отметка в группе');
  store.data.tickets[1].status = 'open';
  await send(cb(user(666), 'Z:1', { chatId: 666 }, 'private'));
  assert(store.data.tickets[1].status === 'open', 'посторонний не закрыл');
});
scenario('Защита платёжных данных', 'Номер банковской карты в обращении скрывается до передачи сотруднику, пользователь предупреждён', async () => {
  const { api, u, send } = await ready('ru');
  await send(cb(u, 'O:-')); await send(msg(u, 'Деньги не пришли на карту 4400 4301 2345 6782, помогите'));
  const g = last(api, GROUP).p.text;
  assert(!g.includes('4400 4301 2345 6782') && g.includes('**** **** **** 6782'), 'номер скрыт');
  assert(api.sent(u.id).some(c => /номер банковской карты/.test(c.p.text)), 'предупреждение');
  assert(maskCards('ИИН 900101300123').text === 'ИИН 900101300123', 'ИИН не скрывается');
});
scenario('Защита от спама обращениями', 'Не более 5 новых обращений в час от одного пользователя', async () => {
  const { api, u, send, store } = await ready('ru');
  for (let i = 0; i < 6; i++) { await send(cb(u, 'O:-')); await send(msg(u, 'обращение ' + i)); }
  assert(Object.keys(store.data.tickets).length === 5, 'создано ' + Object.keys(store.data.tickets).length);
  assert(/много обращений/.test(last(api, u.id).p.text), 'сообщение об ограничении');
});
scenario('Изменение базы знаний без правки кода', 'Добавлен вопрос в CSV/XLSX → команда /reload в группе → новый вопрос сразу доступен пользователям', async () => {
  const dir = path.join(tmp, 'kb-edit-' + Date.now()); fs.cpSync(path.join(ROOT, 'kb', 'csv'), dir, { recursive: true });
  const env = await setup({ kbSource: dir }); const { api, send } = env; const u = user(7101);
  await send(msg(u, '/start')); await send(cb(u, 'L:ru'));
  fs.appendFileSync(path.join(dir, 'Вопросы.csv'), '\r\nwd_limit;withdrawal;Есть ли лимит на вывод?;Минимальная сумма вывода — 1 000 ₸.;Шығару лимиті бар ма?;Ең аз шығару сомасы — 1 000 ₸.;лимит, минимальная сумма;9;да;');
  await send(groupMsg(GROUP, user(9001), '/reload'));
  assert(/База знаний загружена: категорий 7, вопросов 25/.test(last(api, GROUP).p.text), 'отчёт о загрузке');
  await send(cb(u, 'C:withdrawal'));
  assert(buttons(last(api, u.id)).some(b => b.callback_data === 'Q:wd_limit'), 'новый вопрос в меню');
  await send(msg(u, 'какой минимальный лимит вывода'));
  assert(/1 000 ₸/.test(last(api, u.id).p.text), 'находится поиском');
});
scenario('Ошибка в базе знаний не ломает бота', 'Строка с несуществующей категорией: бот сообщает, что исправить, и продолжает работать на прежней версии', async () => {
  const dir = path.join(tmp, 'kb-bad-' + Date.now()); fs.cpSync(path.join(ROOT, 'kb', 'csv'), dir, { recursive: true });
  const env = await setup({ kbSource: dir }); const { api, send } = env; const u = user(7102);
  fs.appendFileSync(path.join(dir, 'Вопросы.csv'), '\r\nbad1;нет_такой;Вопрос;Ответ;;;;1;да;');
  await send(groupMsg(GROUP, user(9001), '/reload'));
  const r = last(api, GROUP).p.text; assert(/Ошибка в базе знаний/.test(r) && /неизвестная категория «нет_такой»/.test(r), 'понятный отчёт: ' + r);
  await send(msg(u, '/start')); await send(cb(u, 'L:ru')); await send(cb(u, 'Q:wd_how'));
  assert(/Баланс/.test(last(api, u.id).p.text), 'бот отвечает по прежней базе');
});
scenario('Смена языка в процессе работы', 'Кнопка в меню и команда /lang переключают язык', async () => {
  const { api, u, send, store } = await ready('ru');
  await send(cb(u, btnData(last(api, u.id), /Қазақ тілі/)));
  assert(store.data.users[u.id].lang === 'kk' && /Басты мәзір/.test(last(api, u.id).p.text), 'переключено на казахский');
  await send(msg(u, '/lang')); await send(cb(u, 'L:ru'));
  assert(store.data.users[u.id].lang === 'ru', 'обратно на русский');
});
scenario('Пользователь заблокировал бота', 'Ответ оператора не доставлен — в группе появляется понятное предупреждение', async () => {
  const { api, u, send, store } = await ready('ru');
  await send(cb(u, 'O:-')); await send(msg(u, 'Помогите'));
  api.blocked.add(String(u.id));
  await send(groupMsg(GROUP, user(9001), 'Ответ', store.data.tickets[1].msgIds[0]));
  assert(/не доставлен: пользователь заблокировал бота/.test(last(api, GROUP).p.text), 'предупреждение');
});
scenario('Сохранение данных после перезапуска', 'Язык пользователя и обращения сохраняются в файле и доступны после перезапуска бота', async () => {
  const env = await ready('kk'); const { u, send, store, dataFile } = env;
  await send(cb(u, 'O:-')); await send(msg(u, 'Чек жоқ')); store.flush();
  const env2 = await setup({ dataFile }); await env2.send(msg(u, 'құпиясөзді ұмыттым'));
  assert(/Құпиясөзді ұмыттым/.test(last(env2.api, u.id).p.text), 'язык сохранился');
  await env2.send(groupMsg(GROUP, user(9001), 'Жауап', env2.store.data.tickets[1].msgIds[0]));
  assert(/№1 өтініш бойынша/.test(last(env2.api, u.id).p.text), 'ответ по старому обращению после перезапуска');
});
scenario('Команды группы поддержки', '/open — список открытых обращений, /stats — статистика, /id — ID чата; чужие группы игнорируются', async () => {
  const { api, u, send } = await ready('ru');
  await send(cb(u, 'Q:wd_how')); await send(cb(u, 'F:wd_how:1'));
  await send(cb(u, 'O:-')); await send(msg(u, 'Тест'));
  await send(groupMsg(GROUP, user(9001), '/open')); assert(/№1/.test(last(api, GROUP).p.text), '/open');
  await send(groupMsg(GROUP, user(9001), '/stats')); const st = last(api, GROUP).p.text;
  assert(/Пользователей: 1/.test(st) && /👍 1/.test(st) && /Обращений: 1/.test(st), '/stats: ' + st);
  const n = api.calls.length; await send(groupMsg('-100999', user(9001), 'привет'));
  assert(api.since(n).length === 0, 'чужая группа игнорируется');
  await send(groupMsg('-100999', user(9001), '/id')); assert(/-100999/.test(last(api, '-100999').p.text), '/id');
});
scenario('Оценка ответа', '«👎 Не помогло» предлагает написать оператору; оценки попадают в статистику', async () => {
  const { api, u, send, store } = await ready('ru');
  await send(cb(u, 'Q:tech_app')); await send(cb(u, 'F:tech_app:0'));
  const m = last(api, u.id); assert(/не помог/.test(m.p.text) && buttons(m).some(b => b.callback_data === 'O:tech'), 'предложен оператор');
  assert(store.data.stats.notHelpful === 1, 'учтено');
});

(async () => {
  const t0 = Date.now();
  for (const s of S) {
    try { await s.fn(); results.push({ ...s, ok: true }); console.log('  ✓', s.name); }
    catch (e) { results.push({ ...s, ok: false, err: e.message }); console.log('  ✗', s.name, '—', e.message); }
  }
  // сквозная проверка с запуском index.js и HTTP-имитацией Telegram (long polling и webhook)
  const e2e = require('./e2e');
  for (const s of e2e.scenarios) {
    try { const info = await s.fn(); results.push({ ...s, ok: true, info }); console.log('  ✓', s.name, info ? `(${info})` : ''); }
    catch (e) { results.push({ ...s, ok: false, err: e.message }); console.log('  ✗', s.name, '—', e.message); }
  }
  const ok = results.filter(r => r.ok).length;
  const max = Math.max(...timings), avg = timings.reduce((a, b) => a + b, 0) / timings.length;
  console.log(`\nИтого: ${ok} из ${results.length} сценариев пройдено. Обработка одного сообщения: в среднем ${avg.toFixed(1)} мс, максимум ${max.toFixed(1)} мс (требование — до 5 с).`);
  const md = ['# Протокол тестирования бота технической поддержки RocketHand', '',
    `Дата: ${new Date().toISOString().slice(0, 10)} · Node.js ${process.version} · сценариев: ${results.length}, пройдено: ${ok}`, '',
    'Бот проверяется на имитации Telegram Bot API: сценарии отправляют боту такие же обновления, какие присылает Telegram, и проверяют каждое сообщение и кнопку, которые бот отправил пользователю и в группу поддержки. Сквозные сценарии запускают бота целиком (`node index.js`) против HTTP-имитации Telegram.', '',
    '| № | Сценарий | Что проверяется | Результат |', '|---|---|---|---|',
    ...results.map((r, i) => `| ${i + 1} | ${r.name} | ${r.check}${r.info ? ` (${r.info})` : ''} | ${r.ok ? '✅ пройден' : '❌ ' + r.err} |`), '',
    `Время обработки сообщения ботом: в среднем ${avg.toFixed(1)} мс, максимум ${max.toFixed(1)} мс (критерий — не более 5 секунд). Время доставки через Telegram добавляет обычно 0,1–0,5 с.`, '',
    'Повторить: `npm test`'];
  fs.writeFileSync(path.join(ROOT, 'docs', 'TEST_REPORT.md'), md.join('\n') + '\n');
  process.exit(ok === results.length ? 0 : 1);
})();
