// おすすめメニューの選定と、食べた記録のテスト
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadEngine } = require('./load-engine.js');

const NAMES = ['restaurants', 'lfnMenusOf', 'lfnPickMenu', 'lfnRankMenus', 'lfnFoodOf', 'lfnLogAll', 'lfnLogSave', 'lfnLogDelete',
  'lfnLogOfShop', 'lfnEsc', 'lfnMenuBox', 'lfnLogListHtml', 'lfnRecentShops', 'lfnVarietyPenalty',
  'calculateRestaurantScores', 'lfnApplyRotation', 'lfnDateKey', 'lfnNow', 'lfnHoursOn', 'lfnClosedNote', 'lfnHoursNote', 'lfnLogExport', 'lfnLogImport'];
const SHOP = '丸亀製麺';
const FIX = {
  checked: '2026-12-24',
  shops: {
    [SHOP]: {
      regular: [
        { name: '釜揚げうどん', kind: 'noodle', taste: ['warm', 'light'], src: '' },
        { name: '冷やしうどん', kind: 'noodle', taste: ['cold', 'light'], src: '' },
        { name: '天ぷら', kind: 'side', taste: ['rich'], src: '' },
      ],
      limited: [
        { name: '冬限定うどん', kind: 'noodle', taste: ['warm', 'meat'], from: '2026-12-01', to: '2027-01-10', toNote: '', src: 'https://example.com/a' },
        { name: '正月うどん', kind: 'noodle', taste: ['warm'], from: '2027-01-02', to: '2027-01-05', toNote: '', src: '' },
        { name: '終了日未定うどん', kind: 'noodle', taste: ['warm'], from: '2026-12-10', to: null, toNote: 'なくなり次第終了', src: '' },
        { name: '上旬終了うどん', kind: 'noodle', taste: ['warm'], from: '2026-12-01', to: null, hide: '2027-01-10', toNote: '1月上旬まで（予定）', src: '' },
      ],
    },
  },
};
const D = s => new Date(s + 'T12:30:00');
const fresh = () => loadEngine(NAMES, { menus: JSON.parse(JSON.stringify(FIX)) });
const shopOf = E => E.restaurants.find(s => s.name === SHOP);
const names = l => l.map(x => x.name);

test('期間限定: 販売期間の初日と最終日を含み、期間外は出さない', () => {
  const E = fresh(), s = shopOf(E);
  const active = d => names(E.lfnMenusOf(s, D(d)).limited);
  assert.ok(!active('2026-11-30').includes('冬限定うどん'));
  assert.ok(active('2026-12-01').includes('冬限定うどん'), '初日');
  assert.ok(active('2027-01-10').includes('冬限定うどん'), '最終日');
  assert.ok(!active('2027-01-11').includes('冬限定うどん'), '翌日には消える');
  assert.deepEqual(names(E.lfnMenusOf(s, D('2026-12-30')).upcoming), ['正月うどん'], '7日以内の開始は予告');
  assert.deepEqual(names(E.lfnMenusOf(s, D('2026-12-24')).upcoming), [], '先の予告は出さない');
});

test('期間限定: 終了日が未公表の商品は、確認日から21日で自動的に出さなくなる', () => {
  const E = fresh(), s = shopOf(E);
  const has = d => names(E.lfnMenusOf(s, D(d)).limited).includes('終了日未定うどん');
  assert.ok(has('2027-01-14'));
  assert.ok(!has('2027-01-15'));
  const early = d => names(E.lfnMenusOf(s, D(d)).limited).includes('上旬終了うどん');
  assert.ok(early('2027-01-10')); assert.ok(!early('2027-01-11'), '「上旬まで」は10日を過ぎたら出さない');
});

test('選定: 同じ日・同じ時刻なら同じ結果、全期間で期間外の商品を勧めない', () => {
  const E = fresh(), s = shopOf(E);
  assert.equal(E.lfnPickMenu(s, D('2026-12-24')).name, E.lfnPickMenu(s, D('2026-12-24')).name);
  const picked = new Set();
  for (let i = 0; i < 90; i++) {
    const d = new Date(2026, 11, 1 + i, 12, 30), key = E.lfnDateKey(d), m = E.lfnPickMenu(s, d);
    picked.add(m.name);
    if (m.from) assert.ok(m.from <= key && (!m.to || key <= m.to), `${key}: ${m.name}`);
  }
  assert.ok(picked.size >= 3, '日によって変わる: ' + [...picked]);
});

test('選定: 冬は温かい品、夏は冷たい品が上に来やすい', () => {
  const E = fresh(), s = shopOf(E);
  let winter = 0, summer = 0;
  for (let i = 1; i <= 28; i++) {
    const rank = d => { const r = names(E.lfnRankMenus(s, d)); return r.indexOf('釜揚げうどん') < r.indexOf('冷やしうどん'); };
    if (rank(new Date(2027, 1, i, 12))) winter++;
    if (rank(new Date(2027, 7, i, 12))) summer++;
  }
  assert.ok(winter >= 20, '冬に温が上: ' + winter); assert.ok(summer <= 8, '夏に温が上: ' + summer);
});

test('選定: 最近食べたメニューは後ろへ回る', () => {
  const E = fresh(), s = shopOf(E), d = D('2026-12-24');
  const first = E.lfnPickMenu(s, d).name;
  E.lfnLogSave({ date: '2026-12-22', shop: SHOP, menus: [first], rating: 0, memo: '' });
  assert.notEqual(E.lfnPickMenu(s, d).name, first);
});

test('メニューデータが無い店・読み込めなかった場合も従来の表示で動く', () => {
  const E = loadEngine(NAMES, { menus: { checked: '', shops: {} } });
  const s = shopOf(E);
  assert.equal(E.lfnPickMenu(s, D('2026-12-24')), null);
  assert.equal(E.lfnFoodOf(s, D('2026-12-24')), '讃岐うどん');
  assert.equal(E.lfnMenuBox(s, D('2026-12-24')), '');
});

test('記録: 追加・編集・削除、同じ日の複数件、新しい日付順', () => {
  const E = fresh();
  const a = E.lfnLogSave({ date: '2026-12-20', shop: SHOP, menus: ['釜揚げうどん', '天ぷら'], rating: 4, memo: 'おいしい' });
  const b = E.lfnLogSave({ date: '2026-12-22', shop: '魁力屋', menus: [], rating: 0, memo: '' });
  E.lfnLogSave({ date: '2026-12-22', shop: SHOP, menus: ['天ぷら'], rating: 0, memo: '' });
  assert.equal(E.lfnLogAll().length, 3);
  assert.equal(E.lfnLogAll()[2].id, a);
  E.lfnLogSave({ id: a, date: '2026-12-21', shop: SHOP, menus: ['冷やしうどん'], rating: 5, memo: '' });
  assert.equal(E.lfnLogAll().length, 3, '編集で増えない');
  assert.deepEqual(E.lfnLogAll().find(x => x.id === a).menus, ['冷やしうどん']);
  assert.equal(E.lfnLogOfShop(SHOP).length, 2);
  E.lfnLogDelete(b);
  assert.equal(E.lfnLogAll().length, 2);
});

test('記録: 店名が空・日付が不正なら保存しない。壊れた保存データでも落ちない', () => {
  const E = fresh();
  assert.equal(E.lfnLogSave({ date: '2026-12-20', shop: ' ', menus: [] }), null);
  assert.equal(E.lfnLogSave({ date: '20261220', shop: SHOP, menus: [] }), null);
  E.__storage.setItem('lfn_log', '{"a":1}'); assert.deepEqual(E.lfnLogAll(), []);
  E.__storage.setItem('lfn_log', '[null,{"date":"2026-12-20"},{"id":"x","date":"2026-12-20","shop":"A"}]');
  assert.equal(E.lfnLogAll().length, 1); assert.deepEqual(E.lfnLogAll()[0].menus, []);
});

test('記録: 自由入力の文字はHTMLとして解釈されない', () => {
  const E = fresh();
  E.lfnLogSave({ date: '2026-12-20', shop: '<img src=x onerror=alert(1)>', menus: ['"><script>x</script>'], rating: 0, memo: '<b>太</b>' });
  const h = E.lfnLogListHtml();
  assert.ok(!/<img|<script|<b>/.test(h), h);
});

test('記録: 実際に行った店は、翌日以降のランキングと被り回避で後ろへ回る', () => {
  const E = fresh();
  const d = D('2026-12-24');
  const open = E.calculateRestaurantScores(d, null).filter(x => x.isOpen);
  const top = E.lfnApplyRotation(open, d)[0].name;
  E.lfnLogSave({ date: '2026-12-23', shop: top, menus: [], rating: 0, memo: '' });
  assert.ok(E.lfnVarietyPenalty(d)[top] > 0);
  assert.notEqual(E.lfnApplyRotation(open, d)[0].name, top);
  // 当日の記録では、その日の順位を変えない（占い直しても並びが動かない）
  E.__storage.clear();
  E.lfnLogSave({ date: '2026-12-24', shop: top, menus: [], rating: 0, memo: '' });
  assert.equal(E.lfnApplyRotation(open, d)[0].name, top);
});

const HOURS = { checked: '2026-12-24', shops: {}, hours: { '2026-12-31': { mall: [600, 1200], rest: [660, 1200] }, '2027-01-01': { mall: [540, 1260], rest: [600, 1320] } }, hoursSrc: 'https://miyazaki.aeonmall.jp/news/mallnews/x' };
test('特別営業時間: 大晦日は20時閉店、元日は1時間早く開く。通常日は変わらない', () => {
  const E = loadEngine(NAMES, { menus: FIX, auto: HOURS });
  const open = t => E.calculateRestaurantScores(new Date(t), null).filter(x => x.isOpen).length;
  assert.equal(open('2026-12-31T20:30:00'), 0, '大晦日20:30は全店閉店');
  assert.ok(open('2026-12-30T20:30:00') > 0, '前日の同じ時刻は営業中');
  assert.equal(open('2026-12-31T19:20:00'), 38); assert.equal(open('2026-12-31T19:31:00'), 0, '閉店30分前から対象外');
  assert.ok(open('2027-01-01T09:30:00') > 0, '元日は9時から'); assert.equal(open('2027-01-02T09:30:00'), 0);
  const by = (n, t) => { const h = E.lfnHoursOn(E.restaurants.find(r => r.name === n), new Date(t)); return [h.open, h.close]; };
  assert.deepEqual(by('コメダ珈琲店', '2026-12-31T12:00:00'), [10, 20]); assert.deepEqual(by('コメダ珈琲店', '2027-01-01T12:00:00'), [9, 22]);
  assert.deepEqual(by('とんかつ 濱かつ', '2027-01-01T12:00:00'), [10, 22]); assert.deepEqual(by('丸亀製麺', '2027-01-01T12:00:00'), [9, 21]);
  assert.match(E.lfnClosedNote(new Date('2026-12-31T20:10:00')), /終了しました（〜20:00）/);
  assert.match(E.lfnHoursNote(new Date('2026-12-31T12:00:00')), /12\/31/); assert.equal(E.lfnHoursNote(new Date('2026-12-20T12:00:00')), '');
  assert.match(E.lfnHoursNote(new Date('2026-12-29T12:00:00')), /12\/31/, '3日前から予告する');
});

test('バックアップ: 書き出して別の端末で読み込むと同じ記録になる。重複せず、壊れたデータは断る', () => {
  const A = fresh(), B = fresh();
  A.lfnLogSave({ date: '2026-12-20', shop: SHOP, menus: ['釜揚げうどん'], rating: 4, memo: '<b>' }); A.lfnLogSave({ date: '2026-12-21', shop: '魁力屋', menus: [], rating: 0, memo: '' });
  B.lfnLogSave({ date: '2026-12-22', shop: 'ビスヌ', menus: [], rating: 0, memo: '' });
  const text = A.lfnLogExport();
  assert.deepEqual(B.lfnLogImport(text), { added: 2, same: 0 }); assert.equal(B.lfnLogAll().length, 3);
  assert.deepEqual(B.lfnLogImport(text), { added: 0, same: 2 }, '2回読み込んでも増えない');
  assert.deepEqual(B.lfnLogOfShop(SHOP)[0], A.lfnLogOfShop(SHOP)[0]);
  for (const bad of ['', 'こんにちは', '{}', '[]', '{"app":"other","log":[]}']) assert.ok(B.lfnLogImport(bad).error, bad);
  assert.deepEqual(B.lfnLogImport(JSON.stringify({ app: 'lucky-food-navigator', log: [{ id: 'z', date: 'x', shop: 'A' }, null, { id: 'y1', date: '2026-12-01', shop: 'A', menus: 'x', rating: 99 }] })), { added: 1, same: 0 });
  assert.equal(B.lfnLogAll().find(x => x.id === 'y1').rating, 5);
});
