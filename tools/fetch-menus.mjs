// 期間限定メニューと宮崎店のお知らせを、公開ページから自動で集めて menus-auto.js を作る。
// GitHub Actions（.github/workflows/update-menus.yml）が毎日実行する。依存パッケージなし・APIキー不要。
//   node tools/fetch-menus.mjs            … 取得して書き出す
//   node tools/fetch-menus.mjs --dry-run  … 書き出さずに結果を表示する
// 方針
//   ・決まった書式の行だけを読む。迷うものは拾わない（まちがった商品を勧めるより、載らない方がよい）
//   ・情報源ごとに独立。1つ落ちても、その情報源は前回の結果を残して続ける
//   ・一度読んだ記事は tools/menu-cache.json に控え、同じページへ何度もアクセスしない
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'menus-auto.js');
const CACHE = path.join(ROOT, 'tools', 'menu-cache.json');
const UA = 'Mozilla/5.0 (compatible; lucky-food-navigator/1.0; +https://github.com/kohei-omura/lucky-food-navigator)';
const PARSER_VERSION = 3;        // 読み取り方を変えたら上げる（控えを捨てて読み直す）
const UNDATED_DAYS = 35;         // 終了日が書かれていない商品を、発売日から何日まで載せるか
const GONE_DAYS = 3;             // 公式ページから消えた商品を、最後に見た日から何日で外すか

const SB1 = 'スターバックスコーヒー イオンモール宮崎 South Mall 1階店', SB2 = 'スターバックス コーヒー イオンモール宮崎 North Mall 2階店';
// 記事の見出しの「先頭」に来るブランド名 → アプリの店名。no に当たる見出しは対象外（別業態・物販など）
export const BRANDS = [
  { re: /^(スターバックス|スタバ)/, shops: [SB1, SB2], no: /リザーブ|ロースタリー|限定店|空港|ご当地/ },
  { re: /^(サーティワン|31アイス)/, shops: ['サーティワンアイスクリーム'] },
  { re: /^(築地)?銀だこ/, shops: ['築地銀だこ'], no: /酒場|競馬場|球場|食べ放題|冷凍|たこ焼器/ },
  { re: /^(ケンタッキー|KFC)/, shops: ['ケンタッキーフライドチキン'], no: /食べ放題/ },
  { re: /^(ミスド|ミスタードーナツ)/, shops: ['ミスタードーナツ'] },
  { re: /^(マクドナルド|マック)/, shops: ['マクドナルド'], no: /ハッピーセット|朝マック限定店/ },
  { re: /^サブウェイ/, shops: ['サブウェイ'], kind: 'light' },
  { re: /^丸亀製麺/, shops: ['丸亀製麺'], staple: /^(かけ|ざる|ぶっかけ|釜揚げ|釜玉|きつね|明太釜玉|とろ玉|玉子あんかけ|明太玉子あんかけ|カレー)うどん$/ },
  { re: /^(コメダ|珈琲所コメダ)/, shops: ['コメダ珈琲店'], no: /おかげ庵|和喫茶/ },
  { re: /^タリーズ/, shops: ['タリーズコーヒー'] },
  { re: /^(ゴンチャ|Gong ?cha)/i, shops: ['ゴンチャ'] },
  { re: /^(ゴディバ|GODIVA)(?!.*(dessert|デザート|ベーカリー|カフェ|クレープ))/i, shops: ['ゴディバ'], no: /コンビニ|ローソン|ギフト/ },
  { re: /^ペッパーランチ/, shops: ['ペッパーランチ'], no: /ダイナー/ },
  { re: /^いきなり[!！]?ステーキ/, shops: ['いきなりステーキ'] },
  { re: /^ポポラマーマ/, shops: ['ポポラマーマ'] },
  { re: /^魁力屋/, shops: ['魁力屋'] },
  { re: /^(とんかつ)?濵?濱?浜?かつ/, shops: ['とんかつ 濱かつ'], need: /濱かつ|浜かつ|濵かつ/ },
  { re: /^紅虎/, shops: ['紅虎餃子房'] },
  { re: /^乃が美/, shops: ['乃が美 はなれ'] },
  { re: /^(カフェ)?イタリアン・?トマト/, shops: ['カフェ イタリアン・トマト'] },
  { re: /^シアトルズベスト/, shops: ['シアトルズベストコーヒー'] },
  { re: /^(LEMONADE by|レモニカ|レモネード)/i, shops: ['レモネード by レモニカ'], need: /レモニカ|Lemonica/i },
  { re: /^(ディッパーダン|Dipper)/i, shops: ['Dipper Dan'] },
];

// ── 文字の下ごしらえ ──
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', yen: '¥' };
export const decode = s => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#'
  ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e.toLowerCase()] ?? m));
export const lines = html => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
  .replace(/<br\s*\/?>|<\/(p|h\d|li|div|td|th|tr|dt|dd|ul|figcaption)>/gi, '\n').replace(/<[^>]+>/g, ''))
  .split('\n').map(x => x.replace(/[\s\u3000]+/g, ' ').trim()).filter(Boolean);
export const normName = s => s.normalize('NFKC').toLowerCase().replace(/[\s・･「」『』“”"'’()\[\]【】～〜~\-ー－!！®™*＊&＆]/g, '');
const pad = n => String(n).padStart(2, '0');
export const addDays = (k, n) => { const d = new Date(k + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const jstToday = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);

// ── 商品名から種類と味を推定する（五行の相性・時間帯・季節の判定に使う） ──
const KIND_RULES = [
  ['drink', /ラテ|ティー(?!ラミス)|フラペチーノ|スープチーノ|コーヒー(?!ゼリー)|珈琲|ジュース|シェイク|ショコリキサー|オーレ|スムージー|エード|ソーダ|スカッシュ|ジェラッティー|ミロ|ココア|ドリンク|モカ$/],
  ['noodle', /ラーメン|らぁ?めん|うどん|そば(?!がら)|蕎麦|パスタ|スパゲ|つけ麺|坦々麺|担々麺|辛麺|冷麺|ワンタン麺|麺$/],
  ['don', /丼|どん$|重$|ライス$|炒飯|カレー(?!パン)/],
  ['teishoku', /定食|御膳|お膳|膳$/],
  ['sweet', /ケーキ|タルト|ドーナツ|ポン・デ|クレープ|パフェ|ノワール|ネージュ|ショコラ|プリン|モンブラン|アイス|サンデー|たい焼|大福|ティラミス|クッキー|マフィン|フレンチ|ブリュレ|ジェラート|オールドファッション|チュロ|ジャム/],
  ['light', /サンド|バーガー|パン|トースト|スコーン|ドッグ|ツイスター|マフィン|デニッシュ|ワッフル|グラクロ|グラコロ/],
  ['main', /ステーキ|ハンバーグ|グラタン|ドリア|鍋|しゃぶ|チゲ|ピッツァ|ピザ|餃子|たこ焼|セット$/],
  ['side', /ポテト|スープ|サラダ|からあげ|唐揚|チキン|ナゲット|ビスケット|パイ|天$|かき揚げ|フライ|ふらい/],
];
const TASTE_RULES = [
  ['spicy', /辛|麻辣|レッドホット|チゲ|キムチ|スパイス|カレー|ペッパー|ラー油|明太|ハバネロ|チリ/],
  ['fish', /海老|えび|エビ|シュリンプ|牡蠣|かき(?!揚|氷)|蟹|かに|カニ|サーモン|鮭|まぐろ|マグロ|鯛|ぶり(?!っ)|ブリ(?!ュレ|オッシュ)|明太|寿司|海鮮|あさり|帆立|ホタテ|うに|ふぐ|鰻/],
  ['meat', /牛|豚|肉|鶏|鴨|チキン|ビーフ|ポーク|ステーキ|ハンバーグ|ベーコン|カルビ|かしわ|チャーシュー|ソーセージ/],
  ['veg', /野菜|サラダ|トマト|カブ|ねぎ|ネギ|ごぼう|きのこ|アボカド|レタス/],
  ['sweet', /チョコ|ショコラ|苺|いちご|イチゴ|ストロベリー|あまおう|抹茶(?!塩)|あずき|小倉|おぐら|あん(?!かけ|ちょび)|キャラメル|はちみつ|ハニー|メープル|桃|りんご|アップル|バナナ|モンブラン|栗|マロン|プリン|ミルク|ティラミス|クッキー|ドーナツ|ポン・デ|ケーキ|タルト/],
  ['rich', /チーズ|クリーム|バター|濃厚|マヨ|とろ[～ー〜]|背脂|カルボ|グラタン|たまご|てりたま/],
  ['cold', /アイス(?!ランド)|フラペチーノ|シェイク|スムージー|冷(?!凍)|ジェラ|フローズン|サンデー|パフェ/],
  ['warm', /ホット(?!ドッグ|ケーキ)|ラテ|ラーメン|らぁ?めん|うどん(?!.*冷)|鍋|スープ|グラタン|シチュー|グラコロ|グラクロ|しゃぶ|麺|あんかけ/],
];
export function classify(name, fallback = 'main') {
  const k = KIND_RULES.find(([, re]) => re.test(name));
  let taste = TASTE_RULES.filter(([, re]) => re.test(name)).map(([t]) => t);
  if (taste.includes('cold')) taste = taste.filter(t => t !== 'warm');
  return { kind: k ? k[0] : fallback, taste };
}
// 食べ物・飲み物ではないもの、まとめ買い用のものは拾わない
const NOT_FOOD = /マグ|グラス|タンブラー|ボトル|カップ(?!ケーキ)|グッズ|ぬいぐるみ|ポーチ|バッグ|トート|カード|クリアファイル|シール|ステッカー|キーホルダー|チャーム|カレンダー|タオル|ブランケット|福袋|ギフト|チケット|クーポン|プリカ|パック|バレル|ボックス|BOX|詰め?合わせ|おせち|オードブル|食べ放題|飲み放題|ビール|ハイボール|サワー|ワイン|日本酒|焼酎|ホールビーン|ドリップバッグ|VIA|カプセル|玩具|おもちゃ|キャンペーン|フェア$|企画|アプリ|バーレル|弁当|サイド$|全品|お子さま|キッズ|福気袋|雪だるま|ハッピーアワー|割引|無料|サービス|祭$|(セット|全\d+種|シリーズ)$|^\d/;
export const isDish = n => isFood(n) && KIND_RULES.some(([, re]) => re.test(n));      // 記事・見出しから拾うときは「何の料理か」まで分かるものだけ
export const isFood = n => n.length >= 3 && n.length <= 45 && !NOT_FOOD.test(n) &&
  (KIND_RULES.some(([, re]) => re.test(n)) || TASTE_RULES.some(([, re]) => re.test(n)));      // 食べ物らしい語が1つも無いものは拾わない
// 商品名の飾りを落としてそろえる: 【期間限定】、（HOT/ICED）、（8個入り）、「並・大・得」など
const noMark = t => t.replace(/[(（]\s*(R|TM)\s*[)）]/g, '');       // 登録商標などの記号
export const cleanName = n => noMark(n).replace(/^【[^】]*】/, '').replace(/^[－\-]\s*(.+?監修)\s*[－\-]\s*/, '$1 ')
  .replace(/（(HOT|ICED?|ホット|アイス)[^）]*）|\((HOT|ICED?)[^)]*\)/gi, '').replace(/[（(][^）)]*(個|本|枚|杯|貫|切|サイズ|入り?|ピース)[^）)]*[）)]$/, '')
  .replace(/\s*\d+(個|本|枚|ピース)(入り?)?$/, '').replace(/\s+(並|大|得|特盛|レギュラー|ラージ)$/, '').replace(/^『|』$/g, '').replace(/[\s\u3000]+/g, ' ').trim();
// 見出しで分かる「新商品の発売」ではない記事
const NOT_NEWS_ALWAYS = /値下げ|値上げ|価格改定|円引き|割引(?!券)|半額|感謝祭|福袋(?!も)|ハッピーバッグ|実施店舗|営業|休業|\d+店舗限定|オープン|出店|OPEN|弁当|オードブル|食べてみた|体験してみた|販売終了|冷凍|募集|抽選|調査|受付|デリバリー|おうちで|通販|[%％]\s*OFF/i;
const NOT_NEWS_MAYBE = /お得(?!な)|割引券|クーポン|グッズ|イベント|アプリ|無料/;            // 商品の発売と一緒に書かれることもある
// 宮崎で売られない地域限定（九州限定は対象になり得るので残す）
const OTHER_AREA = /(沖縄|北海道|東北|関東|東海|北陸|関西|近畿|中国|四国|東京|大阪|京都|名古屋|横浜|福岡)[^、。「」]{0,12}(限定|で発売|で販売|で先行|店で|店舗)/;
export const isNotNews = t => NOT_NEWS_ALWAYS.test(t) || OTHER_AREA.test(t) || (NOT_NEWS_MAYBE.test(t) && !/[「『][^」』]+[」』][^、。]{0,14}(発売|登場)|種(類)?を[^、。]{0,12}(発売|販売)/.test(t));

// ── 日付 ──
const D = '(20\\d\\d)年(\\d{1,2})月(\\d{1,2})日';
const key = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
// 終わりの表記を {to} か {hide,toNote} にする
export function parseEnd(text, from) {
  const y0 = +from.slice(0, 4), m0 = +from.slice(5, 7);
  let m = text.match(/(?:(20\d\d)年)?(\d{1,2})月(\d{1,2})日(?:\([^)]*\)|（[^）]*）)?(?:まで|迄)/) || text.match(/[～〜]\s*(?:(20\d\d)年)?(\d{1,2})月(\d{1,2})日/);
  if (m) { const to = key(m[1] || (+m[2] < m0 ? y0 + 1 : y0), m[2], m[3]); if (to >= from) return { to }; }
  m = text.match(/(?:(20\d\d)年)?(\d{1,2})月(上旬|初旬|中旬|下旬|末)(?:頃|ごろ)?(?:まで|迄|の?(?:販売)?終了|（?予定)/) || text.match(/[～〜]\s*(?:(20\d\d)年)?(\d{1,2})月(上旬|初旬|中旬|下旬|末)/);
  if (m) {
    const y = +(m[1] || (+m[2] < m0 ? y0 + 1 : y0)), last = new Date(Date.UTC(y, +m[2], 0)).getUTCDate();
    return { hide: key(y, m[2], { 上旬: 10, 初旬: 10, 中旬: 20, 下旬: last, 末: last }[m[3]]), toNote: `${+m[2]}月${m[3]}まで（予定）` };
  }
  return { hide: addDays(from, UNDATED_DAYS), toNote: /なくなり次第|無くなり次第|数量限定/.test(text) ? 'なくなり次第終了' : '終了日未公表' };
}

// ── グルメ Watch の記事1本 → { from, items } または null ──
// 書式が決まっている: 冒頭に「2026年12月26日 発売」、本文に「・「商品名」（店内490円）」
export function titleItems(title) {
  if (!/発売|登場|販売|復活/.test(title)) return [];
  const outer = [...title.matchAll(/『([^『』]{3,45})』/g)].map(m => m[1]).filter(n => /「/.test(n));      // 『りんごと紅茶の「生」食パン』
  if (outer.length) return outer;
  return [...title.matchAll(/[「『]([^「」『』]{3,45})[」』](?!の[^、。]{0,12}(限定店|コラボグッズ))/g)].map(m => m[1])
    .flatMap(n => /^(.+[^\s/])\s*\/\s*(\S+)$/.test(n) && !/（/.test(n) ? n.replace(/^(.*?)(\S+)\/(\S+)$/, '$1$2\n$1$3').split('\n') : [n]).map(n => n.trim());   // 「ほうじ茶 フラペチーノ/ラテ」→ 2品
}
// 冒頭の「2026年12月28日～2027年2月上旬 販売」に終わりが書いてあれば、本文より優先する
function headEnd(line, from) { const e = parseEnd(line, from); return e.to || /まで/.test(e.toNote) ? e : null; }
export function parseArticle(html, title = '') {
  if (isNotNews(title)) return null;
  const all = lines(html);
  const iD = all.findIndex(x => new RegExp('^' + D + '(\\d{1,2}時)?(\\s*(発売|実施|開始|販売)|[～〜])').test(x));
  if (iD < 0) return null;
  const m = all[iD].match(new RegExp(D)), from = key(m[1], m[2], m[3]);
  const iEnd = all.findIndex((x, i) => i > iD && /^(関連記事|関連リンク)/.test(x));
  const body = all.slice(iD, iEnd < 0 ? iD + 90 : iEnd), text = body.join('\n');
  if (!/期間限定|数量限定|季節限定|限定|なくなり次第|無くなり次第|まで|新作|冬|春|夏|秋|発売/.test(text)) return null;
  // 「〇〇店限定」など、全国販売ではないもの
  const where = body.find(x => /^(販売|実施|取扱|対象)店舗/.test(x)) || '';
  if (where && !/全国|全店|日本国内|一部店舗を除く|の?店舗(（|\(|$)|各店/.test(where)) return null;
  const items = [];
  // 見出しの「商品名」…発売/登場。本文でも同じ名前が出てくるものだけ
  for (const n of titleItems(title)) if (body.filter(x => x.includes(n)).length >= 2) add(n);
  function add(raw, priced) { const n = cleanName(raw); if ((priced ? isFood : isDish)(n) && !items.some(x => normName(x) === normName(n))) items.push(n); }
  for (const l of body) {
    // 「商品名」の直後が（…円…）で始まる行だけを商品とみなす
    const r = l.match(/^[・●■◆※]?\s*「([^」]{3,60})」\s*[（(：:]?[^「」]{0,28}?[\d,]{2,6}円/);
    if (!r) continue;
    const yen = +l.match(/([\d,]{2,6})円/)[1].replace(/,/g, '');
    if (yen >= 100 && yen <= 4000) add(r[1], true);
  }
  return items.length ? { from, items: items.slice(0, 8), end: headEnd(body[0], from) || parseEnd(body.filter(x => (/^(販売|発売|提供|実施)?期間|^[※・]?.{0,12}(販売|発売|提供).{0,30}(まで|終了|期間)|期間限定で|数量限定で|^※.{0,20}なくなり次第/.test(x) && !/キャンペーン|クーポン|応募|引換|プレゼント|特典|割引|値引/.test(x))).join('\n'), from) } : null;
}
export function brandOf(title) {
  const t = title.normalize('NFKC').trim();
  return BRANDS.find(b => b.re.test(t) && (!b.need || b.need.test(t)) && !(b.no && b.no.test(t))) || null;
}

// ── モール公式ショップニュース1件（ページに埋め込まれた公開データを読む） ──
export function parseMallNews(html) {
  const m = html.match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  const a = JSON.parse(m[1]), at = i => (typeof i === 'number' && i >= 0 ? a[i] : undefined);
  const o = a.find(x => x && typeof x === 'object' && !Array.isArray(x) && 'eventStartAt' in x && 'tenant' in x && 'body' in x);
  if (!o) return null;
  const ten = at(o.tenant), cat = at(o.newsCategory), day = v => (typeof at(v) === 'string' ? at(v).slice(0, 10) : null);
  const str = v => (typeof at(v) === 'string' ? at(v) : '');
  return { title: decode(str(o.title)).replace(/\s+/g, ' ').trim(), body: lines(str(o.body)).join('\n'), category: cat ? str(cat.name) : '',
    from: day(o.eventStartAt) || day(o.publicStartAt), to: day(o.eventEndAt) || day(o.publicEndAt), shop: ten ? str(ten.name) || str(ten.tenantName) : '' };
}

// ── モールの営業時間変更のお知らせ（年末年始・お盆など） → { 日付: { mall:[開,閉], rest:[開,閉] } }（0時からの分） ──
export function parseHoursNotice(text, from) {
  const out = {}, y0 = +from.slice(0, 4), m0 = +from.slice(5, 7);
  let sec = null;
  for (const l of text.split('\n').map(x => x.normalize('NFKC').replace(/[〜∼]/g, '~').trim())) {
    if (/^[■◆●□【]/.test(l)) sec = /専門店/.test(l) ? 'mall' : /レストラン/.test(l) ? 'rest' : null;      // イオン（スーパー）・映画館などは対象外
    const m = sec && l.match(/(\d{1,2})月(\d{1,2})日(?:\([^)]*\))?(?:\s*[~-]\s*(?:(\d{1,2})月)?(\d{1,2})日(?:\([^)]*\))?)?[^\d]*(\d{1,2}):(\d{2})\s*[~-]\s*(\d{1,2}):(\d{2})/);
    if (!m) continue;
    const open = +m[5] * 60 + +m[6], close = +m[7] * 60 + +m[8];
    if (open < 360 || open > 780 || close < 840 || close > 1440 || +m[6] > 59 || +m[8] > 59) continue;           // ありえない時刻は採用しない
    const year = mo => (+mo < m0 - 1 ? y0 + 1 : y0), first = key(year(m[1]), m[1], m[2]), last = m[4] ? key(year(m[3] || m[1]), m[3] || m[1], m[4]) : first;
    for (let d = first, i = 0; d <= last && i < 21; d = addDays(d, 1), i++) (out[d] ||= {})[sec] = [open, close];
  }
  return out;
}

// ── 公式の「期間限定」ページ。載っている間だけ表示する ──
export const PAGES = [
  { shop: 'ゴディバ', url: 'https://www.godiva.co.jp/drink/', parse: h => {
      const sec = (h.replace(/<!--[\s\S]*?-->/g, '').match(/id="chocolixir_limited"[\s\S]*?<\/ul>/) || [''])[0];
      return sec.split(/<li\b/).slice(1).map(li => ({ name: decode(((li.match(/<h2>([\s\S]*?)<\/h2>/) || [])[1] || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(),
        from: (li.match(/(20\d\d)\/(\d{1,2})\/(\d{1,2})より発売/) || []).slice(1) })).map(x => ({ name: x.name, from: x.from.length ? key(...x.from) : null })); } },
  { shop: 'ポポラマーマ', url: 'https://www.popolamama.com/info/category/menu_seasonal', parse: h => {
      const end = (lines(h).join('\n').match(/販売期間[：:]\s*(20\d\d年\d{1,2}月\d{1,2}日まで)/) || [])[1] || '';
      return [...h.matchAll(/<h[2-5][^>]*>([\s\S]*?)<\/h[2-5]>/g)].map(m => lines(m[1]).join(' ')).filter(n => n && !/季節限定|メニュー|お知らせ|ニュース/.test(n)).map(name => ({ name, from: null, end })); } },
  { shop: '魁力屋', url: 'https://www.kairikiya.co.jp/menu/menu_limited', parse: h => [...h.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<a[^>]*href="[^"]*\/menu\/\d+"[^>]*>([\s\S]*?)<\/a>/g)]
      .map(m => lines(m[1]).find(x => /ラーメン|らぁ?めん|つけ|麺|焼|飯/.test(x) && !/円/.test(x))).filter(Boolean).map(name => ({ name, from: null })) },
];

// ── 公式の「お知らせ」一覧（日付＋見出しのリンク）。見出しに商品名があれば限定メニュー、無ければお知らせとして載せる ──
export const NEWS_LISTS = [
  { shop: '五穀', url: 'https://www.pierthirty.co.jp/brand.php?brand=5&page=news' },
  { shop: 'しゃぶしゃぶ 美山', url: 'https://www.pierthirty.co.jp/brand.php?brand=8&page=news' },
  { shop: '天ぷら一代', url: 'https://www.pierthirty.co.jp/brand.php?brand=10&page=news' },
  { shop: 'いきなりステーキ', url: 'https://ikinaristeak.com/news/' },
  { shop: 'とんかつ 濱かつ', url: 'https://www.hamakatsu.jp/news/' },
  { shop: '乃が美 はなれ', url: 'https://nogaminopan.com/info/' },
  { shop: 'ゴンチャ', url: 'https://prtimes.jp/companyrdf.php?company_id=48503' },
  { shop: 'Dipper Dan', url: 'https://www.dipperdan.jp/' },
  { shop: 'シアトルズベストコーヒー', url: 'https://www.jrff.co.jp/seabest/news/' },
  { shop: '元祖 辛麺屋桝元', url: 'https://www.karamenya-masumoto.com/news/' },
];
export function parseNewsList(html, base) {
  const out = [], add = (date, title, href) => {
    title = title.replace(/^[\s|]*(NEWS|News|お知らせ|フェア情報|キャンペーン情報|商品情報|イベント情報|その他|トピック|フェア)[\s|]+/i, '').trim();
    let src; try { src = new URL(href, base).href; } catch { return; }
    if (title.length >= 8 && !out.some(x => x.src === src)) out.push({ date, title: title.slice(0, 160), src });
  };
  if (/<rdf:RDF|<rss/.test(html.slice(0, 500))) {
    for (const it of html.split(/<item\b/).slice(1)) { const g = t => decode(((it.match(new RegExp('<' + t + '>([\\s\\S]*?)</' + t + '>')) || [])[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '')); const d = g('dc:date').slice(0, 10); if (d) add(d, g('title').replace(/[\s\u3000]+/g, ' '), g('link')); }
    return out;
  }
  const h = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)[\s\S]*?<\/\1>/gi, '');
  let end = 0;
  for (const m of h.matchAll(/<a\b[^>]*href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const flat = t => decode(t.replace(/<[^>]+>/g, ' ')).replace(/[\s\u3000]+/g, ' ').trim(), t = flat(m[2]);
    const near = flat(h.slice(Math.max(end, m.index - 300), m.index)), re = /(20\d\d)[.年/-]\s*(\d{1,2})[.月/-]\s*(\d{1,2})日?～?\.?/;
    end = m.index + m[0].length;
    const d = t.match(re) || near.match(re) || m[1].match(/(20\d\d)[-/](\d{1,2})-?(\d{2})(?!\d)/);
    if (d) add(key(d[1], d[2], d[3]), t.replace(/^.{0,14}?(20\d\d)[.年/-]\s*\d{1,2}[.月/-]\s*\d{1,2}日?/, ''), m[1]);
  }
  return out;
}
const NEWS_OK = /限定|新発売|新登場|発売|販売開始|登場|スタート|フェア|コラボ|復活|季節/;
// 見出し1件 → { items, from, end, title } または null
export function readHeadline(x) {
  if (!NEWS_OK.test(x.title) || isNotNews(x.title) || /[都道府県市]\S{0,6}(店|地区)|\S+店[】：:]|オンライン|テイクアウトサービス|ギフト/.test(x.title)) return null;
  const y = +x.date.slice(0, 4), mo = +x.date.slice(5, 7), m = x.title.match(/(?:(20\d\d)[.年])?(\d{1,2})[月.](\d{1,2})日?(?:[(（][^)）]*[)）]|[㈪-㈰])?\s*(?:[～〜~]|より|から|発売|に)/);
  let from = m ? key(m[1] || (+m[2] < mo - 6 ? y + 1 : y), m[2], m[3]) : x.date;
  if (Math.abs(Date.parse(from) - Date.parse(x.date)) > 70 * 86400000) from = x.date;      // 読み違いよけ
  const items = titleItems(x.title.replace(/[“”]/g, '')).map(cleanName).filter(isDish);
  return { items, from, end: parseEnd(x.title, from), title: x.title };
}

// ── 通信: 同じサイトへは1秒以上あけて1件ずつ ──
const last = {};
async function get(url) {
  const host = new URL(url).host, wait = (last[host] || 0) + 1000 - Date.now();
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  for (let i = 0; ; i++) {
    last[host] = Date.now();
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'ja' }, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    } catch (e) { if (i >= 1) throw new Error(url + ' : ' + e.message); await new Promise(r => setTimeout(r, 3000)); }
  }
}

function shopNames() {
  const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  return [...src.matchAll(/^\s*\{ name:'([^']+)', floor:/gm)].map(m => m[1]);
}
const mallShop = (name, shops) => { const n = normName(name).replace('ティーカフェ', 'コヒ'); return shops.find(s => normName(s) === n) || null; };

export async function collect({ today = jstToday(), cache, log = console.log }) {
  const shops = shopNames(), out = {}, status = {};
  const put = (shop, f, x) => { const o = out[shop] = out[shop] || { limited: [], news: [] }; if (f === 'news' || !o.limited.some(y => normName(y.name) === normName(x.name))) o[f].push(x); };
  const alive = x => today <= (x.to || x.hide || '9999');
  const source = async (name, fn) => { try { status[name] = { ok: true, ...(await fn()) }; } catch (e) { status[name] = { ok: false, error: e.message }; } log(name, JSON.stringify(status[name])); };

  // 1. モール公式（宮崎店のお知らせ）。新しい記事だけ読む
  const mall = source('モール公式', async () => {
    const ids = [...new Set([...(await get('https://miyazaki.aeonmall.jp/sitemap.xml')).matchAll(/https:\/\/miyazaki\.aeonmall\.jp\/news\/shopnews\/[0-9a-f-]{36}/g)].map(m => m[0]))];
    if (ids.length < 5) throw new Error('一覧が取れない');
    let read = 0, failed = 0;
    for (const u of ids) if (!(u in cache.mall)) { try { const x = parseMallNews(await get(u)); cache.mall[u] = x && mallShop(x.shop, shops) ? { title: x.title, category: x.category, from: x.from, to: x.to, shop: x.shop } : null; read++; } catch (e) { failed++; } }
    for (const u of Object.keys(cache.mall)) if (!ids.includes(u)) delete cache.mall[u];
    return { 掲載: ids.length, 新規: read, 失敗: failed };
  });
  // 1b. モールからのお知らせのうち、営業時間・休館に関するもの
  const hoursSrc = source('モール営業時間', async () => {
    const ids = [...new Set([...(await get('https://miyazaki.aeonmall.jp/sitemap.xml')).matchAll(/https:\/\/miyazaki\.aeonmall\.jp\/news\/mallnews\/[0-9a-f-]{36}/g)].map(m => m[0]))];
    let read = 0;
    for (const u of ids) if (!(u in cache.hours)) {
      const x = parseMallNews(await get(u)); read++;
      cache.hours[u] = x && /営業時間|休館|休業/.test(x.title) ? { title: x.title, from: x.from, hours: parseHoursNotice(x.title + '\n' + x.body, x.from || today) } : null;
    }
    // 「随時更新」されることがあるので、これから先の日を含むお知らせは毎回読み直す
    for (const [u, x] of Object.entries(cache.hours)) {
      if (!ids.includes(u)) { if (!x || !Object.keys(x.hours).some(d => d >= today)) delete cache.hours[u]; continue; }
      if (read < ids.length && x && Object.keys(x.hours).some(d => d >= today)) { const y = parseMallNews(await get(u)), h = y && parseHoursNotice(y.title + '\n' + y.body, y.from || today); if (h && Object.keys(h).length) x.hours = h; }
    }
    return { お知らせ: ids.length, 新規: read };
  });
  // 2. グルメ Watch（全国チェーンの新商品）。今月と前月の一覧から、店名で始まる見出しだけ読む
  const news = source('グルメWatch', async () => {
    const [y, m] = today.split('-').map(Number), months = [[y, m], m === 1 ? [y - 1, 12] : [y, m - 1]];
    const found = {}; let read = 0, failed = 0;
    for (const [yy, mm] of months) {
      const html = await get(`https://gourmet.watch.impress.co.jp/backno/top/index${yy}${pad(mm)}.html`);
      for (const a of html.matchAll(/<a href="(https:\/\/gourmet\.watch\.impress\.co\.jp\/docs\/news\/\d+\.html)"[^>]*>([^<]{6,160})<\/a>/g)) { const t = decode(a[2]); if (brandOf(t)) found[a[1]] = t; }
    }
    if (!Object.keys(found).length) throw new Error('一覧が取れない');
    for (const [u, title] of Object.entries(found)) if (!(u in cache.news)) { try { cache.news[u] = { title, art: parseArticle(await get(u), title) }; read++; } catch (e) { failed++; } }
    for (const [u, x] of Object.entries(cache.news)) { const e = x.art && (x.art.end.to || x.art.end.hide); if (!found[u] && (!e || e < today)) delete cache.news[u]; }
    return { 対象記事: Object.keys(found).length, 新規: read, 失敗: failed };
  });
  // 3. 公式の限定メニューページ
  const pages = PAGES.map(p => source('公式:' + p.shop, async () => {
    const items = p.parse(await get(p.url)).filter(x => x.name && isFood(cleanName(x.name)));
    if (!items.length) throw new Error('商品が読み取れない（ページの作りが変わった可能性）');
    const old = cache.pages[p.shop] || {}, now = {};
    for (const x of items) { const k = normName(cleanName(x.name)); now[k] = { name: cleanName(x.name), from: x.from || old[k]?.from || today, seen: today, end: x.end || '' }; }
    for (const [k, x] of Object.entries(old)) if (!now[k] && addDays(x.seen, GONE_DAYS) >= today) now[k] = x;
    cache.pages[p.shop] = now;
    return { 商品: items.length };
  }));
  const lists = NEWS_LISTS.map(p => source('お知らせ:' + p.shop, async () => {
    const l = parseNewsList(await get(p.url), p.url);
    if (!l.length) throw new Error('お知らせが読み取れない（ページの作りが変わった可能性）');
    cache.lists[p.shop] = l.filter(x => x.date <= today && x.date >= addDays(today, -120));
    return { 件数: l.length };
  }));
  await Promise.all([mall, hoursSrc, news, ...pages, ...lists]);

  // ── 控えから今日の一覧を組み立てる（取得に失敗した情報源も、前回までの控えで続ける） ──
  for (const p of PAGES) for (const x of Object.values(cache.pages[p.shop] || {})) {
    const e = x.end ? parseEnd(x.end, x.from) : { hide: addDays(x.seen, GONE_DAYS), toNote: '公式ページに掲載中' };
    const it = { name: x.name, ...classify(x.name), from: x.from, to: e.to || null, ...(e.hide ? { hide: e.hide } : {}), toNote: e.toNote || '', src: p.url };
    if (alive(it)) put(p.shop, 'limited', it);
  }
  for (const [u, x] of Object.entries(cache.news)) {
    const b = brandOf(x.title); if (!b || !x.art) continue;
    for (const name of x.art.items) if (!(b.staple && b.staple.test(name))) for (const shop of b.shops) {
      const it = { name, ...classify(name, b.kind), from: x.art.from, to: x.art.end.to || null, ...(x.art.end.hide ? { hide: x.art.end.hide } : {}), toNote: x.art.end.toNote || '', src: u };
      if (alive(it)) put(shop, 'limited', it);
    }
  }
  for (const p of NEWS_LISTS) for (const x of cache.lists[p.shop] || []) {
    const h = readHeadline(x); if (!h) continue;
    for (const name of h.items) { const it = { name, ...classify(name), from: h.from, to: h.end.to || null, ...(h.end.hide ? { hide: h.end.hide } : {}), toNote: h.end.toNote || '', src: x.src }; if (alive(it)) put(p.shop, 'limited', it); }
    if (!h.items.length && today <= (h.end.to || addDays(x.date, 60))) put(p.shop, 'news', { title: noMark(x.title).slice(0, 60), from: x.date, to: h.end.to || null, src: x.src });
  }
  for (const [u, x] of Object.entries(cache.mall)) {
    const shop = x && x.shop && mallShop(x.shop, shops);
    if (!shop || !x.title || !x.from || (x.to || addDays(x.from, 30)) < today || addDays(x.from, 100) < today || /求人|募集|アルバイト|スタッフ/.test(x.title + x.category)) continue;
    put(shop, 'news', { title: noMark(x.title).slice(0, 60), from: x.from, to: x.to, src: u });
  }
  for (const o of Object.values(out)) { o.limited.sort((a, b) => a.from < b.from ? 1 : a.from > b.from ? -1 : a.name < b.name ? -1 : 1); o.news.sort((a, b) => a.from < b.from ? 1 : -1); o.news = o.news.slice(0, 3); }
  const ordered = {}; for (const s of shops) if (out[s] && (out[s].limited.length || out[s].news.length)) ordered[s] = out[s];
  const hours = {}; let src = '';
  for (const [u, x] of Object.entries(cache.hours)) for (const [d, h] of Object.entries(x ? x.hours : {})) if (d >= today) { hours[d] = { ...hours[d], ...h }; src = u; }
  return { shops: ordered, status, hours: Object.fromEntries(Object.entries(hours).sort()), hoursSrc: src };
}

export function render(data) {
  return '// 自動生成（tools/fetch-menus.mjs が毎日更新）。手で直しても次の更新で上書きされる。手で足すときは menus.js へ\n' +
    'window.LFN_MENU_AUTO = {\n  checked: ' + JSON.stringify(data.checked) + ',\n  // 営業時間が変わる日（モール公式のお知らせより）。mall=専門店街・フードコート / rest=レストラン街、0時からの分\n  hours: ' + JSON.stringify(data.hours || {}) + ',\n  hoursSrc: ' + JSON.stringify(data.hoursSrc || '') + ',\n  shops: {\n' + Object.entries(data.shops).map(([n, v]) =>
      `    ${JSON.stringify(n)}: {\n      limited: [${v.limited.map(x => '\n        ' + JSON.stringify(x)).join(',')}${v.limited.length ? '\n      ' : ''}],\n      news: [${v.news.map(x => '\n        ' + JSON.stringify(x)).join(',')}${v.news.length ? '\n      ' : ''}]\n    }`).join(',\n') + '\n  }\n};\n';
}
export function readAuto(file = OUT) {
  try { const w = {}; new Function('window', fs.readFileSync(file, 'utf8'))(w); return w.LFN_MENU_AUTO || { checked: '', shops: {} }; } catch { return { checked: '', shops: {} }; }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dry = process.argv.includes('--dry-run'), today = jstToday();
  let cache = {}; try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch {}
  if (cache.version !== PARSER_VERSION) cache = { version: PARSER_VERSION, pages: cache.pages || {} };
  cache.mall ||= {}; cache.news ||= {}; cache.pages ||= {}; cache.lists ||= {}; cache.hours ||= {};
  const { shops, status, hours, hoursSrc } = await collect({ today, cache });
  const failed = Object.entries(status).filter(([, s]) => !s.ok);
  // 主要な情報源が全部だめなときは、前回の内容を残して失敗で終える（Actions からメールで気づける）
  if (!status['モール公式'].ok && !status['グルメWatch'].ok) { console.error('主要な情報源をどれも取得できませんでした。前回の内容を残します。'); process.exit(1); }
  const prev = readAuto(), changed = JSON.stringify([prev.shops, prev.hours]) !== JSON.stringify([shops, hours]);
  console.log(`限定 ${Object.values(shops).reduce((n, v) => n + v.limited.length, 0)}品 / お知らせ ${Object.values(shops).reduce((n, v) => n + v.news.length, 0)}件 / 内容の変化 ${changed ? 'あり' : 'なし'}`);
  if (dry) console.log(render({ checked: today, shops, hours, hoursSrc }));
  else { fs.writeFileSync(OUT, render({ checked: today, shops, hours, hoursSrc })); fs.writeFileSync(CACHE, JSON.stringify(cache, null, 1) + '\n'); }
  for (const [n, s] of failed) console.log(`::warning title=${n}::${s.error}`);
}
