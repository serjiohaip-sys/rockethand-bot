'use strict';
// Держит текущую версию базы знаний. Новая версия принимается только без ошибок, иначе бот работает на прежней.
const KB = require('./kb');
function createKbHolder(source, log = () => {}) {
  let kb = null, sig = '';
  async function reload(quiet) {
    let next;
    try { next = await KB.load(source); }
    catch (e) { if (!kb) throw e; log('База знаний: ошибка чтения —', e.message); return { ok: false, kb, errors: [e.message] }; }
    if (next.errors.length) {
      if (!kb) throw new Error(next.errors.join('; '));
      log('База знаний НЕ обновлена:', next.errors.join('; '));
      return { ok: false, kb: next, errors: next.errors };
    }
    const s = JSON.stringify([next.cats, next.qs, next.texts]);
    if (s !== sig) { kb = next; sig = s; log(`База знаний: категорий ${kb.cats.length}, вопросов ${kb.qs.length}, предупреждений ${kb.warnings.length}`); }
    else if (!quiet) log('База знаний без изменений');
    return { ok: true, kb, errors: [] };
  }
  return { get: () => kb, reload };
}
module.exports = { createKbHolder };
