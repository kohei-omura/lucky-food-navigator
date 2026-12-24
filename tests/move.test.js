// 引き継ぎ（ホーム画面アプリの入れ直し）の検査
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadEngine } = require('./load-engine.js');
new Function(fs.readFileSync(path.join(__dirname, '..', 'move.js'), 'utf8'))();
const { lfnLogMerge } = loadEngine(['lfnLogMerge']);
const box = init => { const m = new Map(Object.entries(init || {})); return { get length() { return m.size; }, key: i => [...m.keys()][i] ?? null, getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)) }; };
const make = storage => globalThis.createMove({ codePrefix: 'LUCKYFOOD-MOVE1:', keyPrefixes: ['lfn_'], merge: { lfn_log: lfnLogMerge }, storage });
const log = (...ids) => JSON.stringify(ids.map(id => ({ id, date: '2026-12-20', shop: '丸亀製麺', menus: ['釜揚げうどん🍜'], rating: 4, memo: '' })));

test('引き継ぎ: 自分のデータだけを、日本語も壊さず運ぶ', () => {
  const a = box({ lfn_log: log('a'), lfn_avoid: '0', lfn_shown: '[]', other_app: 'x' }), b = box();
  assert.equal(make(b).apply('メモ ' + make(a).code() + '\n'), 3);
  assert.equal(b.getItem('lfn_log'), a.getItem('lfn_log')); assert.equal(b.getItem('lfn_avoid'), '0'); assert.equal(b.getItem('other_app'), null);
});
test('引き継ぎ: 新しいアプリで先に付けた記録を消さず、同じ記録は二重にしない', () => {
  const b = box({ lfn_log: log('new', 'same') }), code = make(box({ lfn_log: log('old', 'same') })).code();
  make(b).apply(code); make(b).apply(code);
  assert.deepEqual(JSON.parse(b.getItem('lfn_log')).map(x => x.id).sort(), ['new', 'old', 'same']);
});
test('引き継ぎ: 壊れたコード・別アプリのコードは入れない', () => {
  const b = box({ lfn_log: log('keep') }), M = make(b);
  const other = globalThis.createMove({ codePrefix: 'OTHER-MOVE1:', keyPrefixes: ['lfn_'], storage: box({ lfn_log: log('bad') }) }).code();
  for (const x of ['', 'ただの文章', 'LUCKYFOOD-MOVE1:こわれた', other]) assert.equal(M.apply(x), 0);
  assert.equal(b.getItem('lfn_log'), log('keep'));
});
