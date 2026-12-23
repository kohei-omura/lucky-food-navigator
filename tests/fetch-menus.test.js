// 自動取得プログラム（tools/fetch-menus.mjs）の読み取り部分のテスト。通信はしない
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../tools/fetch-menus.mjs');
const page = (title, date, body) => `<html><title>${title}</title><nav>2020年1月1日 発売</nav><script>「偽商品」（100円）</script><p>${title}</p><p>${date}</p>${body}<p>関連記事</p><li>「別記事のラーメン」（500円）</li></html>`;

test('記事: 発売日・商品名・終了日を読み取る', async () => {
  const { parseArticle } = await load();
  const t = 'スターバックス、「抹茶 米粉ロールケーキ」など新作フード発売！';
  const a = parseArticle(page(t, '2026年12月26日 発売', '<li>・「抹茶 米粉ロールケーキ」（店内490円）</li><li>・「ホット アップルティー（HOT/ICED）」（店内500円）</li><li>・「ひつじのマグ」（2,500円）</li><li>・「福袋カード」（3000円）</li><p>販売期間： 2026年12月26日～2027年1月12日</p>'), t);
  assert.deepEqual(a.items, ['抹茶 米粉ロールケーキ', 'ホット アップルティー'], '食べ物だけ・関連記事は拾わない');
  assert.equal(a.from, '2026-12-26');
  assert.deepEqual(a.end, { to: '2027-01-12' });
});

test('記事: クーポンや応募の期限を販売終了日と読み違えない。見出しの期間を優先する', async () => {
  const { parseArticle } = await load();
  const t = 'マクドナルド「シャカシャカポテト ハッピーターン味」を発売';
  const b = '<p>「シャカシャカポテト ハッピーターン味」（170円）</p><p>「シャカシャカポテト ハッピーターン味」のクーポン 販売期間： 2026年12月28日～2027年1月3日まで</p>';
  assert.deepEqual(parseArticle(page(t, '2026年12月28日～2027年2月上旬 販売', b), t).end, { hide: '2027-02-10', toNote: '2月上旬まで（予定）' });
  assert.equal(parseArticle(page(t, '2026年12月28日 発売', b), t).end.hide, '2027-02-01', '終わりが不明なら発売から35日');
});

test('見出し: 値下げ・福袋・他地域限定・店舗の話は商品として扱わない', async () => {
  const { isNotNews, brandOf } = await load();
  for (const t of ['丸亀製麺「かけうどん」など全5種を最大60円値下げ！', '築地銀だこ×オキコパン、「たこ焼風焼きそばパン」を沖縄で発売', 'マクドナルドの福袋は「PLAZA」とコラボ！', 'サブウェイ「イオンモール伊達店」オープン']) assert.ok(isNotNews(t), t);
  for (const t of ['ケンタッキー、「レッドホットチキン」を発売。', 'サブウェイ、冬限定の“鴨”サンド2種を発売！　割引券5000円分入りの福袋も数量限定で用意']) assert.ok(!isNotNews(t), t);
  assert.equal(brandOf('ミスド「ポン・デ・ショコラ」発売').shops[0], 'ミスタードーナツ');
  assert.equal(brandOf('松屋が丸亀製麺とコラボ'), null, '見出しの先頭が別の会社なら対象外');
  assert.equal(brandOf('銀だこハイボール酒場、冬の新メニュー'), null, '別業態は対象外');
});

test('お知らせ一覧: 日付つきの見出しから商品名と開始日を読む', async () => {
  const { parseNewsList, readHeadline } = await load();
  const l = parseNewsList('<li><a href="/n/1/"><time>2026.12.16</time> お知らせ 期間限定！米国産「サーロインステーキ」を全店で販売</a></li><li><a href="/n/2/">2026.12.21 年末年始の営業時間について</a></li><li>2026.12.09 <a href="?id=3">五穀の季節限定メニューが12月中旬よりスタートします！</a></li>', 'https://example.com/news/');
  assert.equal(l.length, 3);
  assert.equal(l[0].src, 'https://example.com/n/1/');
  assert.deepEqual(readHeadline(l[0]).items, ['サーロインステーキ']);
  assert.equal(readHeadline(l[1]), null);
  assert.deepEqual(readHeadline({ date: '2026-11-18', title: '「あまおう(R)ミルクティー」を発売' }).items, ['あまおうミルクティー'], '商標記号は落とす');
  const c = readHeadline(l[2]); assert.deepEqual(c.items, []); assert.equal(c.from, '2026-12-09');
  assert.equal(readHeadline({ date: '2026-12-22', title: '『りんごと紅茶の「生」食パン』1月5日(火)より販売開始' }).from, '2027-01-05', '年をまたぐ');
});

test('モール公式: 埋め込みデータから店名・期間を読む', async () => {
  const { parseMallNews } = await load();
  const a = [{ x: 1 }, { title: 2, newsCategory: 3, body: 5, eventStartAt: 6, eventEndAt: 7, publicStartAt: 6, publicEndAt: 7, tenant: 8 }, '冬の限定メニューです！', { name: 4 }, '新商品', '<p>熱々の鉄板</p>', '2026-12-01T10:00:00', '2027-02-28T21:00:00', { name: 9 }, 'ビビン亭'];
  assert.deepEqual(parseMallNews(`<script type="application/json" id="__NUXT_DATA__">${JSON.stringify(a)}</script>`),
    { title: '冬の限定メニューです！', body: '熱々の鉄板', category: '新商品', from: '2026-12-01', to: '2027-02-28', shop: 'ビビン亭' });
  assert.equal(parseMallNews('<html></html>'), null);
});

test('分類: 種類と味の推定', async () => {
  const { classify, isFood } = await load();
  assert.deepEqual(classify('四川風 麻辣麺'), { kind: 'noodle', taste: ['spicy', 'warm'] });
  assert.equal(classify('ティラミス ラテ').kind, 'drink'); assert.equal(classify('白桃ほうじ茶タルト').kind, 'sweet');
  assert.ok(!classify('クレームブリュレ ショコリキサー').taste.includes('fish'));
  assert.ok(!classify('ストロベリー フラペチーノ').taste.includes('warm'));
  for (const n of ['ひつじのマグ', 'とりの日パック', '2027年福袋', 'ポテトクッション クーポン']) assert.ok(!isFood(n), n);
});

test('menus-auto.js: 書き出した内容を読み戻せ、店名・日付の形式が正しい', async () => {
  const { render, readAuto } = await load();
  const auto = readAuto(), w = {};
  new Function('window', render(auto))(w); assert.deepEqual(w.LFN_MENU_AUTO, auto);
  const { loadEngine } = require('./load-engine.js'), names = loadEngine(['restaurants']).restaurants.map(r => r.name);
  assert.match(auto.checked, /^\d{4}-\d{2}-\d{2}$/);
  for (const [n, v] of Object.entries(auto.shops)) {
    assert.ok(names.includes(n), n);
    for (const x of v.limited) { assert.match(x.from, /^\d{4}-\d{2}-\d{2}$/); assert.ok(x.to || x.hide, x.name); assert.match(x.src, /^https:\/\//); assert.ok(!/[<>]/.test(x.name), x.name); }
    for (const x of v.news) assert.ok(x.title && /^https:\/\//.test(x.src));
  }
});

test('アプリ: 自動取得と手入力を合わせる（重複は手入力を優先、除外リストが効く）', () => {
  const { loadEngine } = require('./load-engine.js');
  const it = (name, from) => ({ name, kind: 'noodle', taste: ['warm'], from, to: '2027-01-31', toNote: '', src: 'https://example.com/' });
  const E = loadEngine(['restaurants', 'lfnMenusOf', 'lfnShopNews', 'lfnMenuBox', 'lfnMenuNote'], {
    menus: { checked: '2026-12-24', shops: { 丸亀製麺: { regular: [], limited: [it('冬の うどん', '2026-12-01')], exclude: ['対象外うどん'] } } },
    auto: { checked: '2026-12-24', shops: { 丸亀製麺: { limited: [it('冬のうどん', '2026-12-05'), it('新うどん', '2026-12-10'), it('対象外うどん', '2026-12-10')], news: [{ title: '<b>冬フェア</b>', from: '2026-12-01', to: null, src: 'https://example.com/n' }] } } } });
  const s = E.restaurants.find(r => r.name === '丸亀製麺'), d = new Date('2026-12-24T12:30:00');
  assert.deepEqual(E.lfnMenusOf(s, d).limited.map(x => x.name + x.from), ['冬の うどん2026-12-01', '新うどん2026-12-10']);
  assert.ok(E.lfnMenuBox(s, d).includes('&lt;b&gt;冬フェア'), 'お知らせの文字はHTMLとして解釈しない');
  assert.equal(E.lfnShopNews(s, new Date('2027-03-01T12:00:00')).length, 0, '60日たったお知らせは出さない');
  assert.ok(!/止まって/.test(E.lfnMenuNote(d))); assert.match(E.lfnMenuNote(new Date('2027-01-10T12:00:00')), /10日以上止まって/);
});

test('モール公式: 年末年始などの営業時間変更を日付ごとに読む', async () => {
  const { parseHoursNotice } = await load();
  const t = ['年末年始営業時間のご案内', '■専門店街', '12月31日(木) … 10:00～20:00', '1月1日(金) … 9:00～21:00', '■レストラン街', '12月31日(木) … 11:00～20:00', '1月1日(金) … 10:00～22:00', '■イオン宮崎店', '12月31日(木) … 9:00～20:00', '※12月30日(水)まで、1月2日(土)より通常営業となります。'].join('\n');
  assert.deepEqual(parseHoursNotice(t, '2026-12-01'), {
    '2026-12-31': { mall: [600, 1200], rest: [660, 1200] }, '2027-01-01': { mall: [540, 1260], rest: [600, 1320] } }, 'イオン（スーパー）の時間は混ぜない・年をまたぐ');
  assert.deepEqual(parseHoursNotice('■専門店街\n8月13日(木)～15日(土) 9:30～21:30', '2027-08-01'), { '2027-08-13': { mall: [570, 1290] }, '2027-08-14': { mall: [570, 1290] }, '2027-08-15': { mall: [570, 1290] } }, '期間の書き方');
  assert.deepEqual(parseHoursNotice('■専門店街\n通常どおり営業します', '2026-12-01'), {});
  assert.deepEqual(parseHoursNotice('■専門店街\n12月31日 25:00～99:00', '2026-12-01'), {}, 'ありえない時刻は採用しない');
});
