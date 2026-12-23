// 前回保存した内容（HEAD）と比べ、公開し直すべきなら 0、不要なら 1 で終わる。
// 商品に変化が無くても7日に1回は保存する（画面の「最終更新」と、GitHub の定期実行の自動停止（60日無更新）対策）
import { execFileSync } from 'node:child_process';
import { readAuto, addDays } from './fetch-menus.mjs';
let prev = { checked: '', shops: {} };
try { const w = {}; new Function('window', execFileSync('git', ['show', 'HEAD:menus-auto.js'], { encoding: 'utf8', maxBuffer: 1e7, stdio: ['ignore', 'pipe', 'ignore'] }))(w); prev = w.LFN_MENU_AUTO || prev; } catch {}
const now = readAuto(), slim = v => JSON.stringify(v, (k, x) => (k === 'hide' ? undefined : x));   // hide は毎日ずれるので比べない
process.exit(slim([prev.shops, prev.hours]) !== slim([now.shops, now.hours]) || !prev.checked || addDays(prev.checked, 7) <= now.checked ? 0 : 1);
