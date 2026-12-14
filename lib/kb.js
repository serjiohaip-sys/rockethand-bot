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
