// 画像・フォント・Service Worker の取りこぼし検査
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');

test('index.html と sw.js が参照するファイルがすべて存在する', () => {
  const html = read('index.html'), refs = [...html.matchAll(/(?:src|href)="(?:\.\/)?([\w./-]+\.(?:webp|png|js|json|woff2))"|url\((fonts\/[\w.-]+)\)/g)].map(m => m[1] || m[2]);
  const shell = [...read('sw.js').matchAll(/'\.\/([\w./-]+\.\w+)'/g)].map(m => m[1]);
  assert.ok(refs.length >= 8 && shell.length >= 12);
  for (const f of new Set([...refs, ...shell, 'map_1f_hd.webp', 'map_2f_hd.webp'])) assert.ok(fs.existsSync(path.join(root, f)), f);
  for (const f of refs.filter(f => /woff2|\.js$/.test(f))) assert.ok(shell.includes(f), 'オフライン用の控えに入っていない: ' + f);
});

test('表示を外部サイトに頼らない（フォント等を外から読み込まない）', () => {
  assert.ok(!/(?:src|href)="https?:\/\/(?!kohei-omura)[^"]+"\s*(?:rel|>|as|type)/.test(read('index.html').split('<body>')[0]));
  assert.ok(!/fonts\.g(oogleapis|static)/.test(read('index.html').replace(/<!--[\s\S]*?-->/g, '')));
});
