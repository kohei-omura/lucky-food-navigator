// menus.js（メニューデータ）の形式検査
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadEngine } = require('./load-engine.js');

const w = {};
new Function('window', fs.readFileSync(path.join(__dirname, '..', 'menus.js'), 'utf8'))(w);
const data = w.LFN_MENU_DATA;
const KINDS = ['main', 'noodle', 'don', 'teishoku', 'light', 'sweet', 'drink', 'side'];
const TASTES = ['spicy', 'meat', 'fish', 'veg', 'warm', 'cold', 'sweet', 'light', 'rich'];
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T12:00:00'));

test('menus.js: 店名はアプリの店と一致し、全店にデータがある', () => {
  const names = loadEngine(['restaurants']).restaurants.map(r => r.name);
  for (const n of Object.keys(data.shops)) assert.ok(names.includes(n), '存在しない店名: ' + n);
  for (const n of names) assert.ok(data.shops[n] && data.shops[n].regular.length + data.shops[n].limited.length > 0, 'データなし: ' + n);
  assert.ok(isDate(data.checked));
});

test('menus.js: 商品名・種類・味・期間・出典の形式が正しい', () => {
  for (const [shop, v] of Object.entries(data.shops)) {
    const seen = new Set();
    for (const m of v.regular.concat(v.limited)) {
      const id = shop + ' / ' + m.name;
      assert.ok(m.name && m.name.length <= 60, id);
      assert.ok(!seen.has(m.name), '重複: ' + id); seen.add(m.name);
      assert.ok(KINDS.includes(m.kind), id + ' kind=' + m.kind);
      for (const t of m.taste) assert.ok(TASTES.includes(t), id + ' taste=' + t);
      assert.match(m.src, /^https?:\/\//, id + ' に出典がない');
    }
    for (const m of v.limited) {
      assert.ok(isDate(m.from), shop + ' / ' + m.name + ' from');
      if (m.to) assert.ok(isDate(m.to) && m.to >= m.from, shop + ' / ' + m.name + ' to');
    }
  }
});
