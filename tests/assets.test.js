// 画像・フォント・Service Worker の取りこぼし検査
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');

test('index.html と sw.js が参照するファイルがすべて存在する', () => {
  const html = read('index.html'), refs = [...html.matchAll(/(?:src|href)="(?:\.\/)?([\w./-]+\.(?:webp|png|js|json|woff2))(?:\?v=\d+)?"|url\((fonts\/[\w.-]+)\)/g)].map(m => m[1] || m[2]);
  const shell = [...read('sw.js').matchAll(/'\.\/([\w./-]+\.\w+)(?:\?v=\d+)?'/g)].map(m => m[1]);
  assert.ok(refs.length >= 8 && shell.length >= 12);
  for (const f of new Set([...refs, ...shell, 'map_1f_hd.webp', 'map_2f_hd.webp'])) assert.ok(fs.existsSync(path.join(root, f)), f);
  for (const f of refs.filter(f => /woff2|\.js$/.test(f))) assert.ok(shell.includes(f), 'オフライン用の控えに入っていない: ' + f);
});

test('表示を外部サイトに頼らない（フォント等を外から読み込まない）', () => {
  assert.ok(!/(?:src|href)="https?:\/\/(?!kohei-omura)[^"]+"\s*(?:rel|>|as|type)/.test(read('index.html').split('<body>')[0]));
  assert.ok(!/fonts\.g(oogleapis|static)/.test(read('index.html').replace(/<!--[\s\S]*?-->/g, '')));
});

test('アイコン: 各サイズが正しく、版番号(?v=)がどこでも同じ', () => {
  const size = f => { const b = fs.readFileSync(path.join(root, f)); return [b.readUInt32BE(16), b.readUInt32BE(20), b[25]]; };   // 色の種類 2=RGB（透明なし。iPhone は透明を黒にする）
  for (const [f, n] of [['icon-192.png', 192], ['icon-512.png', 512], ['icon-512-maskable.png', 512], ['apple-touch-icon.png', 180], ['favicon-32.png', 32]]) assert.deepEqual(size(f), [n, n, 2], f);
  for (const i of JSON.parse(read('manifest.json')).icons) assert.ok(fs.existsSync(path.join(root, i.src.split('?')[0])), i.src);
  const v = [...(read('index.html') + read('sw.js') + read('manifest.json')).matchAll(/(?:icon[\w-]*|logo)\.(?:png|webp)(\?v=\d+)?/g)].map(m => m[1]);
  assert.equal(new Set(v).size, 1, [...new Set(v)].join());
});
