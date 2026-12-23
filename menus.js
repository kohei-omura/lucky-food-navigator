// お店ごとのメニューデータ（公式サイト・公式リリース等で実在を確認した商品だけを載せる）
// checked : 内容を確認した日。30日たつと画面に「古い可能性」の注意が出る
// limited : 期間限定。from〜to（両日を含む）の間だけ表示される。終了日が未公表なら to は null
// hide    : 「1月上旬終了予定」のように終了日が確定していないとき、表示をやめる目安日
// exclude : 自動取得（menus-auto.js）で見つかっても載せない商品（宮崎店が対象外・不明など）
// 新しい期間限定は tools/fetch-menus.mjs が毎日自動で menus-auto.js に集める。ここは定番と、手で補う分
// skip    : 期間中でも販売しない日　　warn : 店ごとの注意書き
// kind    : main / noodle / don / teishoku / light / sweet / drink / side
// taste   : spicy meat fish veg warm cold sweet light rich（五行の相性・季節の判定に使う）
// 直したら TZ=Asia/Tokyo node --test tests/*.test.js で形式を検査できる
window.LFN_MENU_DATA = {
  checked: '2026-12-24',
  shops: {
    "スターバックスコーヒー イオンモール宮崎 South Mall 1階店": {
      regular: [
        {"name":"ブリュード コーヒー","kind":"drink","taste":["warm","light"],"src":"https://product.starbucks.co.jp/beverage/drip/4524785000018/"},
        {"name":"スターバックス ラテ","kind":"drink","taste":["warm","light"],"src":"https://product.starbucks.co.jp/beverage/espresso/4524785000223/"},
        {"name":"キャラメル フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"src":"https://product.starbucks.co.jp/beverage/frappuccino/4524785165816/"},
        {"name":"抹茶 クリーム フラペチーノ®","kind":"drink","taste":["sweet","cold"],"src":"https://product.starbucks.co.jp/beverage/frappuccino/4524785165892/"},
        {"name":"キャラメル マキアート","kind":"drink","taste":["sweet","warm"],"src":"https://product.starbucks.co.jp/beverage/espresso/4524785019232/"}
      ],
      limited: [
        {"name":"ストロベリー ルージュ フラペチーノ®","kind":"drink","taste":["sweet","cold"],"from":"2026-12-04","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1130/"},
        {"name":"抹茶 ティラミス フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-20","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1116/"},
        {"name":"ティラミス ラテ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-11-20","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1117/"},
        {"name":"ポテト スープチーノ®","kind":"side","taste":["warm","light"],"from":"2026-11-13","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1109/"},
        {"name":"深煎り焙煎 ほうじ茶 フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"深煎り焙煎 ほうじ茶 ラテ","kind":"drink","taste":["sweet","warm"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"濃いくち 抹茶 クリーミー フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"濃いくち 抹茶 クリーミー ラテ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"白桃ほうじ茶タルト","kind":"sweet","taste":["sweet"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"抹茶 米粉ロールケーキ","kind":"sweet","taste":["sweet"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"抹茶ホワイトチョコレートパウンドケーキ","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"北海道産あずきのあんバター ほうじ茶スコーンサンド","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"トマトモッツァレラ＆バジルチキン スターバックス バゲットサンド","kind":"light","taste":["meat","veg"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"ジョイフルメドレー アプリコット ムース ティー ラテ","kind":"drink","taste":["sweet","warm"],"from":"2026-10-28","to":null,"toNote":"なくなり次第終了","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1021/"},
        {"name":"ジョイフルメドレー ティージェリー フラペチーノ®","kind":"drink","taste":["sweet","cold"],"from":"2026-10-28","to":null,"toNote":"なくなり次第終了","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1021/"},
        {"name":"ジョイフルメドレー フルーツ シェイクン ティー","kind":"drink","taste":["sweet","cold","light"],"from":"2026-10-28","to":null,"toNote":"なくなり次第終了","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1021/"}
      ]
    },
    "スターバックス コーヒー イオンモール宮崎 North Mall 2階店": {
      regular: [
        {"name":"ブリュード コーヒー","kind":"drink","taste":["warm","light"],"src":"https://product.starbucks.co.jp/beverage/drip/4524785000018/"},
        {"name":"スターバックス ラテ","kind":"drink","taste":["warm","light"],"src":"https://product.starbucks.co.jp/beverage/espresso/4524785000223/"},
        {"name":"キャラメル フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"src":"https://product.starbucks.co.jp/beverage/frappuccino/4524785165816/"},
        {"name":"抹茶 クリーム フラペチーノ®","kind":"drink","taste":["sweet","cold"],"src":"https://product.starbucks.co.jp/beverage/frappuccino/4524785165892/"},
        {"name":"キャラメル マキアート","kind":"drink","taste":["sweet","warm"],"src":"https://product.starbucks.co.jp/beverage/espresso/4524785019232/"}
      ],
      limited: [
        {"name":"ストロベリー ルージュ フラペチーノ®","kind":"drink","taste":["sweet","cold"],"from":"2026-12-04","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1130/"},
        {"name":"抹茶 ティラミス フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-20","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1116/"},
        {"name":"ティラミス ラテ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-11-20","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1117/"},
        {"name":"ポテト スープチーノ®","kind":"side","taste":["warm","light"],"from":"2026-11-13","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1109/"},
        {"name":"深煎り焙煎 ほうじ茶 フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"深煎り焙煎 ほうじ茶 ラテ","kind":"drink","taste":["sweet","warm"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"濃いくち 抹茶 クリーミー フラペチーノ®","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"濃いくち 抹茶 クリーミー ラテ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://stories.starbucks.co.jp/press/2026/pr-2026-1218/"},
        {"name":"白桃ほうじ茶タルト","kind":"sweet","taste":["sweet"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"抹茶 米粉ロールケーキ","kind":"sweet","taste":["sweet"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"抹茶ホワイトチョコレートパウンドケーキ","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"北海道産あずきのあんバター ほうじ茶スコーンサンド","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"},
        {"name":"トマトモッツァレラ＆バジルチキン スターバックス バゲットサンド","kind":"light","taste":["meat","veg"],"from":"2026-12-26","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2166424.html"}
      ]
    },
    "レモネード by レモニカ": {
      regular: [
        {"name":"ソーダレモネード","kind":"drink","taste":["cold","light","sweet"],"src":"https://lemonade-by-lemonica.com/menulineup.html"},
        {"name":"ホットレモネード","kind":"drink","taste":["warm","sweet","light"],"src":"https://lemonade-by-lemonica.com/menulineup.html"},
        {"name":"ホワイトレモネッタ","kind":"drink","taste":["cold","sweet"],"src":"https://lemonade-by-lemonica.com/menulineup.html"},
        {"name":"フローズンレモネード","kind":"drink","taste":["cold","sweet"],"src":"https://lemonade-by-lemonica.com/menulineup.html"},
        {"name":"生しぼりレモネード","kind":"drink","taste":["cold","light"],"src":"https://lemonade-by-lemonica.com/menulineup.html"},
        {"name":"No.9 レモネード(ノンシュガー)","kind":"drink","taste":["cold","light"],"src":"https://lemonade-by-lemonica.com/menulineup.html"},
        {"name":"ホットティーレモネード “カモミールジンジャー”","kind":"drink","taste":["warm","light"],"src":"https://lemonade-by-lemonica.com/menulineup.html"}
      ],
      limited: [

      ]
    },
    "ゴディバ": {
      regular: [
        {"name":"エクアドル カカオ33％ ミルクチョコレート ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.godiva.co.jp/news/news20260407_1.html"},
        {"name":"エクアドル カカオ71％ ダークチョコレート ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.godiva.co.jp/news/news20260407_1.html"},
        {"name":"エクアドル カカオ42％ ミルクチョコレート ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.godiva.co.jp/news/news20260407_1.html"},
        {"name":"エルサルバドル カカオ99％ ダークチョコレート ショコリキサー","kind":"drink","taste":["cold","rich"],"src":"https://www.godiva.co.jp/news/news20260407_1.html"},
        {"name":"カカオ27％ ホワイトチョコレート ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.godiva.co.jp/drink/"},
        {"name":"石臼挽き 宇治抹茶 ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.godiva.co.jp/drink/"}
      ],
      limited: [
        {"name":"ティラミス ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-27","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"},
        {"name":"ロイヤルミルクティー ホットショコリキサー","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-11-27","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"},
        {"name":"ミルクチョコレート マカダミア＆ヘーゼルナッツ ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-13","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"},
        {"name":"ブルーベリー 抹茶 ショコリキサー","kind":"drink","taste":["sweet","cold"],"from":"2026-11-01","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"},
        {"name":"クレームブリュレ ショコリキサー","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-10-16","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"},
        {"name":"ホットショコリキサー スパイスチャイ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-10-16","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"},
        {"name":"ホットショコリキサー 宇治抹茶","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-10-02","to":null,"toNote":"数量限定","src":"https://www.godiva.co.jp/drink/"}
      ]
    },
    "カフェ イタリアン・トマト": {
      regular: [
        {"name":"ボローニャ風ミートソース","kind":"noodle","taste":["meat","warm"],"src":"https://map.yahoo.co.jp/v3/place/dJnHVj6o05c/menu"},
        {"name":"たらこと小柱の和風","kind":"noodle","taste":["fish","warm"],"src":"https://map.yahoo.co.jp/v3/place/dJnHVj6o05c/menu"},
        {"name":"いちごのショートケーキ","kind":"sweet","taste":["sweet"],"src":"https://map.yahoo.co.jp/v3/place/dJnHVj6o05c/menu"},
        {"name":"3種のチーズスフレ","kind":"sweet","taste":["sweet","rich"],"src":"https://map.yahoo.co.jp/v3/place/dJnHVj6o05c/menu"},
        {"name":"若鶏のクリームドリア","kind":"main","taste":["meat","warm","rich"],"src":"https://map.yahoo.co.jp/v3/place/dJnHVj6o05c/menu"}
      ],
      limited: [

      ],
      warn: "公式サイトを確認できず、地図サイトの投稿をもとにしています。期間限定は載せていません。いまの内容は店頭でご確認ください。"
    },
    "くだものかふぇ": {
      regular: [
        {"name":"くだものかふぇミックスジュース","kind":"drink","taste":["sweet","cold","light"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"バナナジュース","kind":"drink","taste":["sweet","cold"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"オレンジジュース","kind":"drink","taste":["sweet","cold","light"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"パイナップルジュース","kind":"drink","taste":["sweet","cold","light"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"りんごジュース","kind":"drink","taste":["sweet","cold","light"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"ビーツミックススムージー","kind":"drink","taste":["veg","cold","light"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"バニラソフト","kind":"sweet","taste":["sweet","cold"],"src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"}
      ],
      limited: [
        {"name":"いちごジュース","kind":"drink","taste":["sweet","cold"],"from":"2026-12-01","to":null,"hide":"2027-05-31","toNote":"5月末まで（予定）","src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"美娘（みこ）ジュース","kind":"drink","taste":["sweet","cold","light"],"from":"2026-12-01","to":null,"hide":"2027-01-31","toNote":"1月末まで（予定）","src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"みかん＆いちごジュース","kind":"drink","taste":["sweet","cold"],"from":"2026-12-01","to":null,"hide":"2027-01-31","toNote":"1月末まで（予定）","src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"レモン＆みかんジュース","kind":"drink","taste":["sweet","cold","light"],"from":"2026-12-01","to":null,"hide":"2027-01-31","toNote":"1月末まで（予定）","src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"あまおうみるくスムージー","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-01","to":null,"hide":"2027-02-28","toNote":"2月末まで（予定）","src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"},
        {"name":"シトラスジンジャーエール","kind":"drink","taste":["cold","light"],"from":"2026-09-01","to":null,"hide":"2027-04-30","toNote":"4月末まで（予定）","src":"https://sites.google.com/kudamonocafe.com/info/%E4%BB%8A%E6%9C%88%E3%81%AE%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0"}
      ]
    },
    "コメダ珈琲店": {
      regular: [
        {"name":"シロノワール","kind":"sweet","taste":["sweet","warm","cold","rich"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-3"},
        {"name":"コメダブレンド","kind":"drink","taste":["warm","light"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-2"},
        {"name":"みそカツパン","kind":"light","taste":["meat","warm","rich"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-4"},
        {"name":"ミックスサンド","kind":"light","taste":["meat","veg","light"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-4"},
        {"name":"ジェリコ 元祖","kind":"drink","taste":["sweet","cold"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-2"},
        {"name":"小倉トースト","kind":"light","taste":["sweet","warm"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-4"},
        {"name":"「喫茶店の王道」ナポリタン","kind":"noodle","taste":["meat","warm"],"src":"https://www.komeda.co.jp/menu/category.html?cat=1-4"}
      ],
      limited: [
        {"name":"おぐらノワール","kind":"sweet","taste":["sweet","warm","cold","rich"],"from":"2026-12-03","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1496599/"},
        {"name":"おぐらネージュ","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-03","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1496599/"},
        {"name":"おぐらバターアイスオーレ","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-12-03","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1496599/"},
        {"name":"おぐらバターオーレ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-12-03","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1496599/"},
        {"name":"おぐらミニバーガー（バナナホイップ＆ミルク）","kind":"sweet","taste":["sweet"],"from":"2026-12-03","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1496599/"},
        {"name":"おぐらホイップサンド","kind":"sweet","taste":["sweet","light"],"from":"2026-12-03","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1496599/"},
        {"name":"グラクロ","kind":"light","taste":["meat","warm","rich"],"from":"2026-11-25","to":null,"hide":"2027-01-10","toNote":"1月初旬まで（予定）","src":"https://gourmet.watch.impress.co.jp/docs/news/2157107.html"},
        {"name":"グラクロ～和牛ボロネーゼ～","kind":"light","taste":["meat","warm","rich"],"from":"2026-11-25","to":null,"hide":"2027-01-10","toNote":"1月初旬まで（予定）","src":"https://gourmet.watch.impress.co.jp/docs/news/2157107.html"}
      ]
    },
    "タリーズコーヒー": {
      regular: [
        {"name":"本日のコーヒー","kind":"drink","taste":["warm","light"],"src":"https://www.tullys.co.jp/menu/drink/coffee/todays.html"},
        {"name":"カフェラテ","kind":"drink","taste":["warm","light"],"src":"https://www.tullys.co.jp/menu/drink/coffee/cafe_latte.html"},
        {"name":"ハニーミルクラテ","kind":"drink","taste":["sweet","warm"],"src":"https://www.tullys.co.jp/menu/drink/coffee/honey_m.html"},
        {"name":"ロイヤルミルクティー","kind":"drink","taste":["sweet","warm"],"src":"https://www.tullys.co.jp/menu/drink/tea/royal_milktea.html"},
        {"name":"ボールパークドッグ オリジナル","kind":"light","taste":["meat","warm"],"src":"https://www.tullys.co.jp/menu/food/hotmeal/park_dog.html"},
        {"name":"たっぷりタマゴサンド","kind":"light","taste":["light"],"src":"https://www.tullys.co.jp/menu/food/sandwich/egg_salad_s24.html"},
        {"name":"T's ベイクドチーズケーキ","kind":"sweet","taste":["sweet","rich"],"src":"https://www.tullys.co.jp/menu/sweets/ts_baked_cheesecake.html"}
      ],
      limited: [
        {"name":"シナモンチュロスソイラテ","kind":"drink","taste":["sweet","warm"],"from":"2026-12-02","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/11/2026_light_up_holiday_drink.html"},
        {"name":"&TEA ティラミスロイヤルミルクティー","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-12-02","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/11/2026_light_up_holiday_drink.html"},
        {"name":"ミルクレープ いちごとカスタード","kind":"sweet","taste":["sweet"],"from":"2026-12-02","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/11/2026_light_up_holiday_drink.html"},
        {"name":"タリーズドバイチョコレートラテ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/10/2026_holiday_drink.html"},
        {"name":"アイリッシュラテ","kind":"drink","taste":["sweet","warm"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/10/2026_holiday_drink.html"},
        {"name":"&TEA カベルネ＆フルーツティー","kind":"drink","taste":["sweet","warm","light"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/10/2026_holiday_drink.html"},
        {"name":"ピスタチオツリー","kind":"sweet","taste":["sweet","rich"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/10/2026_holiday_drink.html"},
        {"name":"ピスタチオのリースドーナツ","kind":"sweet","taste":["sweet"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/10/2026_holiday_drink.html"},
        {"name":"ジャージー牛乳仕立てのクリームスープパスタ ～あさりとベーコン～","kind":"noodle","taste":["fish","meat","warm","rich"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.tullys.co.jp/company/pressrelease/2026/11/2026_soup_pasta.html"},
        {"name":"熟成抹茶 くちどけ和三盆の宇治抹茶ラテ","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-12-26","to":null,"hide":"2027-01-07","toNote":"年末年始限定","src":"https://www.tullys.co.jp/company/pressrelease/2026/12/2026_newyear_matcha.html"},
        {"name":"熟成抹茶の宇治抹茶ラテ","kind":"drink","taste":["sweet","warm"],"from":"2026-12-26","to":null,"hide":"2027-01-07","toNote":"年末年始限定","src":"https://www.tullys.co.jp/company/pressrelease/2026/12/2026_newyear_matcha.html"},
        {"name":"タリーズ宇治抹茶スコーン ～北海道かのこ豆とアーモンドナッツ～","kind":"sweet","taste":["sweet"],"from":"2026-12-26","to":null,"hide":"2027-01-07","toNote":"年末年始限定","src":"https://www.tullys.co.jp/company/pressrelease/2026/12/2026_newyear_matcha.html"},
        {"name":"&TEA 信州りんごのアップルジンジャーティー","kind":"drink","taste":["sweet","warm","light"],"from":"2026-12-26","to":null,"hide":"2027-01-07","toNote":"年末年始限定","src":"https://www.tullys.co.jp/company/pressrelease/2026/12/2026_newyear_matcha.html"}
      ]
    },
    "ゴンチャ": {
      regular: [
        {"name":"ブラック ミルクティー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.gongcha.co.jp/menu/category/milktea/"},
        {"name":"阿里山ウーロンティー","kind":"drink","taste":["light","cold"],"src":"https://www.gongcha.co.jp/menu/category/straighttea/"},
        {"name":"烏龍 ミルクティー","kind":"drink","taste":["sweet","cold"],"src":"https://www.gongcha.co.jp/menu/category/milktea/"},
        {"name":"抹茶 ミルクティー","kind":"drink","taste":["sweet","cold","rich"],"src":"https://www.gongcha.co.jp/menu/category/milktea/"},
        {"name":"焙じ茶 ミルクティー","kind":"drink","taste":["sweet","warm"],"src":"https://www.gongcha.co.jp/menu/category/milktea/"},
        {"name":"アールグレイ ミルクティー","kind":"drink","taste":["sweet","cold"],"src":"https://www.gongcha.co.jp/menu/category/milktea/"}
      ],
      limited: [
        {"name":"もっちり抹茶 ミルクティー","kind":"drink","taste":["sweet","warm","cold","rich"],"from":"2026-12-28","to":null,"toNote":"終了日未公表","src":"https://prtimes.jp/main/html/rd/p/000000468.000048503.html"},
        {"name":"あまおうホリデー ミルクティー","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-26","to":null,"toNote":"終了日未公表","src":"https://www.walkerplus.com/article/1457940/"},
        {"name":"あまおうホリデー ティーエード","kind":"drink","taste":["sweet","cold","light"],"from":"2026-11-26","to":null,"toNote":"終了日未公表","src":"https://www.walkerplus.com/article/1457940/"},
        {"name":"あまおうホリデー ジェラッティー","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-11-26","to":null,"toNote":"終了日未公表","src":"https://www.walkerplus.com/article/1457940/"},
        {"name":"あまおう和紅茶 ミルクティー","kind":"drink","taste":["sweet","warm"],"from":"2026-11-24","to":null,"toNote":"終了日未公表","src":"https://www.walkerplus.com/article/1457940/"}
      ]
    },
    "乃が美 はなれ": {
      regular: [
        {"name":"創業乃が美（ハーフ 1斤）","kind":"light","taste":["sweet","light"],"src":"https://nogaminopan.com/item_category/category_bread/"},
        {"name":"創業乃が美（レギュラー（2斤））","kind":"light","taste":["sweet","light"],"src":"https://nogaminopan.com/item_category/category_bread/"},
        {"name":"黒山乃が美（ハーフ（1斤））","kind":"light","taste":["sweet","rich"],"src":"https://nogaminopan.com/item_category/category_bread/"},
        {"name":"ストロベリージャム","kind":"side","taste":["sweet"],"src":"https://nogaminopan.com/item_category/category_jam/"}
      ],
      limited: [
        {"name":"りんごと紅茶の「生」食パン","kind":"sweet","taste":["sweet"],"from":"2026-12-01","to":null,"toNote":"なくなり次第終了","src":"https://nogaminopan.com/info/applebread/"},
        {"name":"長野県産 りんごジャム","kind":"side","taste":["sweet"],"from":"2026-12-01","to":null,"toNote":"なくなり次第終了","src":"https://nogaminopan.com/info/notice/applejam_20261201/"},
        {"name":"復刻版 ウルトラ・リッチハニーパン","kind":"sweet","taste":["sweet","rich"],"from":"2026-11-15","to":null,"toNote":"なくなり次第終了","src":"https://nogaminopan.com/info/20261115ultraman/"},
        {"name":"ミルフィーユ「生」食パン（メープル）","kind":"sweet","taste":["sweet","rich"],"from":"2026-10-01","to":null,"toNote":"終了日未公表","src":"https://nogaminopan.com/info/mirufiyume-puruhukkatu/"},
        {"name":"パンプキン「生」食パン","kind":"sweet","taste":["sweet"],"from":"2026-10-15","to":null,"toNote":"終了日未公表","src":"https://nogaminopan.com/info/panpukin/"},
        {"name":"きな粉とあんこの「生」食パン","kind":"sweet","taste":["sweet"],"from":"2027-01-05","to":null,"toNote":"終了日未公表","src":"https://nogaminopan.com/info/kinakotoannko/"}
      ]
    },
    "シアトルズベストコーヒー": {
      regular: [
        {"name":"SBCラテ","kind":"drink","taste":["warm","light"],"src":"https://www.jrff.co.jp/seabest/drink-menu/"},
        {"name":"SBCドリップコーヒー","kind":"drink","taste":["warm","light"],"src":"https://www.jrff.co.jp/seabest/drink-menu/"},
        {"name":"SBCモカ","kind":"drink","taste":["sweet","warm"],"src":"https://www.jrff.co.jp/seabest/drink-menu/"},
        {"name":"コーヒーゼリー","kind":"drink","taste":["sweet","cold"],"src":"https://www.jrff.co.jp/seabest/drink-menu/"},
        {"name":"帆立の明太クリームパスタ","kind":"noodle","taste":["fish","warm","rich"],"src":"https://www.jrff.co.jp/seabest/food-menu/"},
        {"name":"ロコモコ","kind":"don","taste":["meat","warm","rich"],"src":"https://www.jrff.co.jp/seabest/food-menu/"},
        {"name":"SBCモンブランタルト","kind":"sweet","taste":["sweet","rich"],"src":"https://www.jrff.co.jp/seabest/food-menu/"}
      ],
      limited: [
        {"name":"Bush de Noel JAVA KULA™","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-10-29","to":null,"hide":"2026-12-31","toNote":"12月下旬まで（予定）","src":"https://www.jrff.co.jp/seabest/news/2026-10-29/"},
        {"name":"Bush de Noel Latte","kind":"drink","taste":["sweet","warm","rich"],"from":"2026-10-29","to":null,"hide":"2026-12-31","toNote":"12月下旬まで（予定）","src":"https://www.jrff.co.jp/seabest/news/2026-10-29/"}
      ]
    },
    "天ぷら一代": {
      regular: [
        {"name":"一代定食","kind":"teishoku","taste":["fish","veg","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"一代天丼","kind":"don","taste":["fish","veg","warm","sweet"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"海老天定食","kind":"teishoku","taste":["fish","veg","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"特上定食","kind":"teishoku","taste":["fish","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"肉天定食","kind":"teishoku","taste":["meat","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"鰻天重","kind":"don","taste":["fish","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"一代御膳","kind":"teishoku","taste":["fish","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"ヘルシー天丼","kind":"don","taste":["veg","meat","warm","light"],"src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"}
      ],
      limited: [
        {"name":"旬菜定食","kind":"teishoku","taste":["fish","veg","meat","warm"],"from":"2026-12-10","to":"2027-02-28","toNote":"","src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"},
        {"name":"冬のご馳走天丼","kind":"don","taste":["fish","veg","meat","warm","rich"],"from":"2026-12-10","to":"2027-02-28","toNote":"","src":"https://www.pierthirty.co.jp/brand.php?brand=10&shop=289"}
      ]
    },
    "ポポラマーマ": {
      regular: [
        {"name":"ヨード卵・光と吊るしベーコンのレッドカルボナーラ","kind":"noodle","taste":["spicy","meat","warm","rich"],"src":"https://www.popolamama.com/info/news/31365.html"},
        {"name":"ヨード卵・光と吊るしベーコンのカルボナーラ","kind":"noodle","taste":["meat","warm","rich"],"src":"https://www.popolamama.com/info/category/menu_pasta"},
        {"name":"本格ボロネーゼ","kind":"noodle","taste":["meat","warm","rich"],"src":"https://www.popolamama.com/info/category/menu_pasta"},
        {"name":"ボンゴレ・ビアンコ","kind":"noodle","taste":["fish","warm","light"],"src":"https://www.popolamama.com/info/category/menu_pasta"},
        {"name":"たらこ","kind":"noodle","taste":["fish","warm"],"src":"https://www.popolamama.com/info/category/menu_pasta"},
        {"name":"ほうれん草と吊るしベーコンのしょうゆ","kind":"noodle","taste":["meat","veg","warm"],"src":"https://www.popolamama.com/info/category/menu_pasta"},
        {"name":"トマトとニンニク","kind":"noodle","taste":["veg","warm"],"src":"https://www.popolamama.com/info/category/menu_pasta"},
        {"name":"ソーセージのナポリタン","kind":"noodle","taste":["meat","warm"],"src":"https://www.popolamama.com/info/category/menu_pasta"}
      ],
      limited: [
        {"name":"広島県産牡蠣とカブの出汁豆乳仕立て","kind":"noodle","taste":["fish","veg","warm","rich"],"from":"2026-12-16","to":"2027-02-28","toNote":"","src":"https://www.popolamama.com/info/category/menu_seasonal"},
        {"name":"広島県産牡蠣とカブのバターしょう油","kind":"noodle","taste":["fish","veg","warm","rich"],"from":"2026-12-16","to":"2027-02-28","toNote":"","src":"https://www.popolamama.com/info/category/menu_seasonal"},
        {"name":"天恵美豚とカブのみぞれスープパスタ","kind":"noodle","taste":["meat","veg","warm","light"],"from":"2026-12-16","to":"2027-02-28","toNote":"","src":"https://www.popolamama.com/info/category/menu_seasonal"},
        {"name":"天恵美豚とカブ・長ネギのおろしポン酢","kind":"noodle","taste":["meat","veg","warm","light"],"from":"2026-12-16","to":"2027-02-28","toNote":"","src":"https://www.popolamama.com/info/category/menu_seasonal"}
      ],
      exclude: ["うにのビスマルクピッツァ"]
    },
    "紅虎餃子房": {
      regular: [
        {"name":"鉄鍋棒餃子","kind":"side","taste":["meat","warm"],"src":"https://kiwa-group.co.jp/benitora_miyazaki/"},
        {"name":"黒胡麻担々麺","kind":"noodle","taste":["spicy","meat","warm","rich"],"src":"https://kiwa-group.co.jp/benitora_brand/"},
        {"name":"黒酢の真っ黒スブタ","kind":"main","taste":["meat","warm","rich","sweet"],"src":"https://kiwa-group.co.jp/benitora_brand/"},
        {"name":"麻婆豆腐","kind":"main","taste":["spicy","meat","warm"],"src":"https://kiwa-group.co.jp/benitora_miyazaki/"},
        {"name":"大餃子","kind":"side","taste":["meat","warm"],"src":"https://kiwa-group.co.jp/benitora_miyazaki/"}
      ],
      limited: [
        {"name":"趙天佑のかに玉とチャーシュー炒飯コンボ","kind":"main","taste":["fish","meat","warm","rich"],"from":"2026-11-21","to":"2026-12-25","toNote":"","src":"https://kiwa-group.co.jp/20261109-2/"},
        {"name":"五目広東麺+五目半炒飯","kind":"noodle","taste":["meat","veg","warm"],"from":"2026-11-21","to":"2026-12-25","toNote":"","src":"https://kiwa-group.co.jp/20261109-2/"},
        {"name":"点心セット エビ焼売/エビ蒸し餃子/ミニ杏仁豆腐","kind":"light","taste":["fish","warm","sweet"],"from":"2026-11-21","to":"2026-12-25","toNote":"","src":"https://kiwa-group.co.jp/20261109-2/"}
      ]
    },
    "築地食堂源ちゃん 銀座惣菜店": {
      regular: [
        {"name":"旨味源ちゃん丼","kind":"don","taste":["fish","cold"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"特選源ちゃん丼","kind":"don","taste":["fish","cold","rich"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"お刺身と天ぷら定食","kind":"teishoku","taste":["fish","veg","warm"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"鰹タタキのっけ盛り定食","kind":"teishoku","taste":["fish"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"アジフライとチキン南蛮定食","kind":"teishoku","taste":["fish","meat","warm","rich"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"小田原早瀬の焼きトロさば定食","kind":"teishoku","taste":["fish","warm"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"サーモンねぎとろ丼","kind":"don","taste":["fish","cold"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"},
        {"name":"たっぷりイクラ入りローストビーフ丼","kind":"don","taste":["meat","fish","rich"],"src":"https://genchan.jp/wp-content/uploads/2026/07/%E2%96%AA%EF%B8%8F2026-0402-%E6%BA%90%E3%81%A1%E3%82%83%E3%82%93%E3%80%90%E8%8B%AB%E5%B0%8F%E7%89%A7%E2%86%92%E4%BD%90%E8%B3%80NewSC%E5%BA%97%E8%B1%8A%E5%B7%9D%E9%99%A4%E3%81%8F%E3%80%91A0%E3%83%91%E3%83%8D%E3%83%AB.pdf"}
      ],
      limited: [

      ]
    },
    "いきなりステーキ": {
      regular: [
        {"name":"ワイルドステーキ","kind":"main","taste":["meat","warm","rich"],"src":"https://ikinaristeak.com/menu/"},
        {"name":"ワイルドハンバーグ","kind":"main","taste":["meat","warm"],"src":"https://ikinaristeak.com/menu/"},
        {"name":"赤身！肩ロースステーキ","kind":"main","taste":["meat","warm"],"src":"https://ikinaristeak.com/menu/"},
        {"name":"リブロースステーキ","kind":"main","taste":["meat","warm","rich"],"src":"https://ikinaristeak.com/menu/"},
        {"name":"ワイルドコンボ","kind":"main","taste":["meat","warm","rich"],"src":"https://ikinaristeak.com/menu/"},
        {"name":"特選ヒレステーキ","kind":"main","taste":["meat","warm","light"],"src":"https://ikinaristeak.com/menu/"}
      ],
      limited: [
        {"name":"米国産サーロインステーキ","kind":"main","taste":["meat","warm","rich"],"from":"2026-12-22","to":"2027-01-31","toNote":"","src":"https://ikinaristeak.com/news/261222/"}
      ]
    },
    "寿しまどか": {
      regular: [
        {"name":"まぐろ三昧","kind":"main","taste":["fish","cold","rich"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"},
        {"name":"まぐろ尽くし五貫盛","kind":"main","taste":["fish","cold"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"},
        {"name":"海鮮五貫盛","kind":"main","taste":["fish","cold"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"},
        {"name":"地魚三昧","kind":"main","taste":["fish","cold"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"},
        {"name":"えび三昧","kind":"main","taste":["fish","cold","sweet"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"},
        {"name":"サーモン三昧","kind":"main","taste":["fish","cold","rich"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"},
        {"name":"活〆カンパチ","kind":"main","taste":["fish","cold"],"src":"https://www.kousei-grp.co.jp/madoka/menuitiran/kagoshima/"}
      ],
      limited: [
        {"name":"冬彩盛","kind":"main","taste":["fish","cold","rich"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"活〆寒ぶり","kind":"main","taste":["fish","cold","rich"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"活〆寒ぶり大トロ","kind":"main","taste":["fish","cold","rich"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"活〆寒ぶりおろしポン酢","kind":"main","taste":["fish","cold","light"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"炙りのどぐろ","kind":"main","taste":["fish","rich"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"薩州サーモン","kind":"main","taste":["fish","cold","rich"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"薩州サーモン食べ比べ","kind":"main","taste":["fish","cold"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"生本ずわい蟹","kind":"main","taste":["fish","cold","sweet"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"真ふぐ","kind":"main","taste":["fish","cold","light"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"真ふぐ松前軍艦","kind":"main","taste":["fish","cold"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"ピュア・ショコラケーキ","kind":"sweet","taste":["sweet","cold","rich"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"},
        {"name":"豆乳あさりうどん(辛みそ付き)","kind":"noodle","taste":["fish","warm","spicy"],"from":"2026-12-01","to":null,"toNote":"終了日未公表","src":"https://www.kousei-grp.co.jp/madoka/fair/18254/"}
      ]
    },
    "しゃぶしゃぶ 美山": {
      regular: [
        {"name":"六穀豚食べ放題コース","kind":"main","taste":["meat","veg","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"牛肉・六穀豚食べ放題コース","kind":"main","taste":["meat","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"霧峰牛食べ放題コース","kind":"main","taste":["meat","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"黒毛和牛食べ放題コース","kind":"main","taste":["meat","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"牛たん食べ放題コース","kind":"main","taste":["meat","veg","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"豚肩ロースしゃぶしゃぶセット","kind":"main","taste":["meat","veg","warm","light"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"宮崎県産霧峰牛本格すき焼きセット","kind":"main","taste":["meat","veg","warm","sweet","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"},
        {"name":"博多風牛もつ鍋セット","kind":"main","taste":["meat","veg","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=8&shop=303"}
      ],
      limited: [
        {"name":"牡蠣と豚肩ロースセット","kind":"main","taste":["fish","meat","warm"],"from":"2026-12-10","to":null,"hide":"2027-02-28","toNote":"2月下旬まで（予定）","src":"https://www.pierthirty.co.jp/brand.php?brand=8&page=news&id=325"},
        {"name":"牡蠣と六穀豚セット","kind":"main","taste":["fish","meat","warm"],"from":"2026-12-10","to":null,"hide":"2027-02-28","toNote":"2月下旬まで（予定）","src":"https://www.pierthirty.co.jp/brand.php?brand=8&page=news&id=325"},
        {"name":"牡蠣と霧峰牛セット","kind":"main","taste":["fish","meat","warm"],"from":"2026-12-10","to":null,"hide":"2027-02-28","toNote":"2月下旬まで（予定）","src":"https://www.pierthirty.co.jp/brand.php?brand=8&page=news&id=325"}
      ]
    },
    "くいしんぼう": {
      regular: [
        {"name":"和風チキン南蛮定食","kind":"teishoku","taste":["meat","warm","sweet","rich"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"くいしんぼう御膳","kind":"teishoku","taste":["meat","warm"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"オム南バーグ","kind":"main","taste":["meat","warm","rich"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"肉三昧定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"牛カツ膳","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"海鮮丼セット","kind":"don","taste":["fish","cold"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"カツカレー","kind":"main","taste":["meat","spicy","warm","rich"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"},
        {"name":"和風おろしハンバーグ","kind":"main","taste":["meat","warm","light"],"src":"https://map.yahoo.co.jp/v3/place/lKe6DkBmb8g/menu"}
      ],
      limited: [

      ],
      warn: "公式メニューを確認できず、地図サイトの投稿をもとにしています。いまの内容は店頭でご確認ください。"
    },
    "山本のハンバーグ": {
      regular: [
        {"name":"山本のハンバーグ","kind":"main","taste":["meat","warm","rich"],"src":"https://yamahan.tokyo/menu"},
        {"name":"自家製ハンバーグ","kind":"main","taste":["meat","warm"],"src":"https://yamahan.tokyo/menu"},
        {"name":"ダブルハンバーグ","kind":"main","taste":["meat","warm","rich"],"src":"https://yamahan.tokyo/menu"},
        {"name":"鬼おろしポン酢ハンバーグ","kind":"main","taste":["meat","veg","warm","light"],"src":"https://yamahan.tokyo/menu"},
        {"name":"明太マヨハンバーグ","kind":"main","taste":["meat","fish","warm","rich"],"src":"https://yamahan.tokyo/menu"},
        {"name":"ガーリックハンバーグ","kind":"main","taste":["meat","warm"],"src":"https://yamahan.tokyo/menu"},
        {"name":"からしマヨチーズハンバーグ","kind":"main","taste":["meat","spicy","warm","rich"],"src":"https://yamahan.tokyo/menu"},
        {"name":"キムチーズハンバーグ","kind":"main","taste":["meat","spicy","warm","rich"],"src":"https://yamahan.tokyo/menu"}
      ],
      limited: [

      ]
    },
    "ビスヌ": {
      regular: [
        {"name":"バターチキンカリー","kind":"main","taste":["meat","warm","rich"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"チーズナン","kind":"side","taste":["warm","rich"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"ほうれん草カリー","kind":"main","taste":["veg","warm"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"キーマエッグカリー","kind":"main","taste":["meat","warm"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"ガーリックナン","kind":"side","taste":["warm"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"チキンティッカ","kind":"side","taste":["meat","warm"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"ビリヤニ＆タンドリーチキンセット","kind":"teishoku","taste":["spicy","meat","warm"],"src":"https://www.bishnu.co.jp/menu/"},
        {"name":"タンドリーシュリンプ","kind":"side","taste":["fish","warm"],"src":"https://www.bishnu.co.jp/menu/"}
      ],
      limited: [
        {"name":"濃厚プレミアムバターチキンカレーセット","kind":"teishoku","taste":["meat","warm","rich"],"from":"2026-12-01","to":"2026-12-31","toNote":"","src":"https://www.bishnu.co.jp/news/%f0%9f%8e%84-12%e6%9c%88%e9%99%90%e5%ae%9a%ef%bc%81%e5%86%ac%e3%81%ae%e8%b4%85%e6%b2%a2%e3%83%a1%e3%83%8b%e3%83%a5%e3%83%bc%e7%99%bb%e5%a0%b4%ef%bc%81/"}
      ]
    },
    "とんかつ 濱かつ": {
      regular: [
        {"name":"ロースかつ御膳","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.hamakatsu.jp/menu/standard/"},
        {"name":"ヒレかつ御膳（3枚）","kind":"teishoku","taste":["meat","warm"],"src":"https://www.hamakatsu.jp/menu/standard/"},
        {"name":"濵かつ三種御膳","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.hamakatsu.jp/menu/standard/"},
        {"name":"ロースとヒレかつ御膳","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.hamakatsu.jp/menu/standard/"},
        {"name":"おろしロースかつ御膳","kind":"teishoku","taste":["meat","warm","light"],"src":"https://www.hamakatsu.jp/menu/eraberu/"},
        {"name":"5種のチーズロースかつ御膳","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.hamakatsu.jp/menu/eraberu/"},
        {"name":"食べるミルクセーキ プレーン","kind":"sweet","taste":["cold","sweet"],"src":"https://www.hamakatsu.jp/menu/sweets/"}
      ],
      limited: [
        {"name":"牡蠣ふらい御膳","kind":"teishoku","taste":["fish","warm","rich"],"from":"2026-11-19","to":null,"toNote":"終了日未公表","src":"https://www.hamakatsu.jp/news/2026/1112_1/"},
        {"name":"牡蠣ふらいとロース御膳","kind":"teishoku","taste":["fish","meat","warm","rich"],"from":"2026-11-19","to":null,"toNote":"終了日未公表","src":"https://www.hamakatsu.jp/news/2026/1112_1/"},
        {"name":"牡蠣ふらいとヒレ御膳","kind":"teishoku","taste":["fish","meat","warm","rich"],"from":"2026-11-19","to":null,"toNote":"終了日未公表","src":"https://www.hamakatsu.jp/news/2026/1112_1/"},
        {"name":"牡蠣ふらいと盛り合わせ御膳","kind":"teishoku","taste":["fish","meat","warm","rich"],"from":"2026-11-19","to":null,"toNote":"終了日未公表","src":"https://www.hamakatsu.jp/news/2026/1112_1/"}
      ],
      exclude: ["チゲ御膳と牡蠣ふらい","牡蠣ふらい"]
    },
    "元祖 辛麺屋桝元": {
      regular: [
        {"name":"元祖辛麺","kind":"noodle","taste":["spicy","meat","warm"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"トマト辛麺","kind":"noodle","taste":["spicy","veg","warm"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"白い辛麺","kind":"noodle","taste":["warm","light"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"カレー辛麺","kind":"noodle","taste":["spicy","warm","rich"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"みそ辛麺","kind":"noodle","taste":["spicy","warm","rich"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"トロトロなんこつ","kind":"side","taste":["meat","warm"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"桝元特製ぎょうざ","kind":"side","taste":["meat","warm","rich"],"src":"https://www.karamenya-masumoto.com/menu"},
        {"name":"桝元特製チャーハン","kind":"side","taste":["warm"],"src":"https://www.karamenya-masumoto.com/menu"}
      ],
      limited: [

      ]
    },
    "五穀": {
      regular: [
        {"name":"五穀 田舎定食","kind":"teishoku","taste":["fish","meat","veg","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"鶏と野菜の健康黒酢あんかけ定食","kind":"teishoku","taste":["meat","veg","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"宮崎名物チキン南蛮定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"高知県産 鯛釜めし定食","kind":"teishoku","taste":["fish","warm","light"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"北海炙り3種盛り定食","kind":"teishoku","taste":["fish","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"ハンバーグと蟹クリームコロッケ定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"本日の煮魚定食","kind":"teishoku","taste":["fish","warm"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"},
        {"name":"五穀本わらび餅","kind":"sweet","taste":["sweet"],"src":"https://www.pierthirty.co.jp/brand.php?brand=5&shop=308"}
      ],
      limited: [
        {"name":"牡蠣ごはんと鮟鱇の竜田揚げ定食","kind":"teishoku","taste":["fish","warm"],"from":"2026-12-20","to":null,"hide":"2027-02-28","toNote":"2月下旬まで（予定）","src":"https://www.pierthirty.co.jp/brand.php?brand=1&page=news&id=332"},
        {"name":"牡蠣天丼セット","kind":"don","taste":["fish","rich","warm"],"from":"2026-12-20","to":null,"hide":"2027-02-28","toNote":"2月下旬まで（予定）","src":"https://www.pierthirty.co.jp/brand.php?brand=1&page=news&id=332"}
      ]
    },
    "北海道キッチン YOSHIMI": {
      regular: [
        {"name":"牛とろ＆ローストビーフ丼","kind":"don","taste":["meat","rich"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"牛カルビ＆ローストビーフ丼","kind":"don","taste":["meat","warm","rich"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"山わさびのローストビーフ丼","kind":"don","taste":["meat"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"特製オムハヤシライス","kind":"main","taste":["meat","warm","rich"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"鉄板焼牛ハンバーグオムライス","kind":"main","taste":["meat","warm","rich"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"十勝名物豚丼定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"札幌ザンギと北海道コロッケの定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"北海道牛乳ソフト","kind":"sweet","taste":["cold","sweet"],"src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"}
      ],
      limited: [
        {"name":"味噌バターコーンラーメンとあらほぐし鮭ごはん","kind":"noodle","taste":["fish","meat","warm","rich"],"from":"2026-12-12","to":null,"toNote":"終了日未公表","src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"},
        {"name":"九州産黒毛和牛の瞬間炙り＆ローストビーフ丼","kind":"don","taste":["meat","rich"],"from":"2026-12-12","to":null,"toNote":"終了日未公表","src":"https://www.yoshimi-ism.com/restaurant/miyazaki.php"}
      ]
    },
    "ぼっけもん": {
      regular: [
        {"name":"親子丼","kind":"don","taste":["meat","warm"],"src":"https://www.miyazakihonto.com/2022/01/07/bokkemon/"},
        {"name":"チキン南蛮定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://miyazaki.aeonmall.jp/gourmet/593fe9d9-b572-4914-a287-ce4313783d1a"},
        {"name":"合盛り唐揚げ定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.miyazakihonto.com/2022/01/07/bokkemon/"},
        {"name":"霧島鶏とりっこタル丼","kind":"don","taste":["meat","warm","rich"],"src":"https://miyazakki.com/934"}
      ],
      limited: [

      ],
      warn: "公式のメニュー一覧がなく、一部は2018〜2022年の情報です。いまの内容は店頭でご確認ください。"
    },
    "丸亀製麺": {
      regular: [
        {"name":"かけうどん","kind":"noodle","taste":["warm","light"],"src":"https://jp.marugame.com/campaign/2026fall/"},
        {"name":"釜玉うどん","kind":"noodle","taste":["warm"],"src":"https://jp.marugame.com/campaign/2026fall/"},
        {"name":"明太釜玉うどん","kind":"noodle","taste":["spicy","fish","warm"],"src":"https://jp.marugame.com/campaign/2026fall/"},
        {"name":"きつねうどん","kind":"noodle","taste":["warm","sweet"],"src":"https://jp.marugame.com/campaign/2026fall/"},
        {"name":"焼きたて肉うどん","kind":"noodle","taste":["meat","warm","rich"],"src":"https://jp.marugame.com/campaign/2026fall/"}
      ],
      limited: [
        {"name":"こく旨 牡蠣ぶっかけうどん","kind":"noodle","taste":["fish","rich"],"from":"2026-11-25","to":null,"hide":"2027-01-20","toNote":"1月中旬まで（予定）","src":"https://gourmetpress.net/1495989/"},
        {"name":"竈門禰豆子の天真爛漫かき揚げ","kind":"side","taste":["fish","veg","warm"],"from":"2026-12-22","to":"2027-01-11","toNote":"","skip":["2026-12-31"],"src":"https://jp.marugame.com/campaign/kimetsu/"},
        {"name":"冨岡義勇の凪かしわ天","kind":"side","taste":["meat","warm"],"from":"2026-12-22","to":"2027-01-04","toNote":"","skip":["2026-12-31"],"src":"https://jp.marugame.com/campaign/kimetsu/"},
        {"name":"胡蝶しのぶの蝶ノ舞かしわ天","kind":"side","taste":["meat","warm","light"],"from":"2027-01-05","to":"2027-01-11","toNote":"","src":"https://jp.marugame.com/campaign/kimetsu/"},
        {"name":"大海老天と本ずわい蟹の玉子あんかけうどん","kind":"noodle","taste":["fish","warm","rich"],"from":"2027-01-03","to":null,"toNote":"なくなり次第終了","src":"https://trilltrill.jp/articles/5279931"}
      ],
      exclude: ["焼き鴨ねぎうどん","牡蠣たまあんかけうどん"]
    },
    "魁力屋": {
      regular: [
        {"name":"京都背脂醤油ラーメン","kind":"noodle","taste":["meat","warm","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_ramen"},
        {"name":"京都背脂醤油九条ねぎラーメン","kind":"noodle","taste":["meat","veg","warm"],"src":"https://www.kairikiya.co.jp/menu/menu_ramen"},
        {"name":"コク旨ラーメン","kind":"noodle","taste":["meat","warm","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_ramen"},
        {"name":"辛みそラーメン","kind":"noodle","taste":["spicy","warm","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_ramen"},
        {"name":"京都背脂醤油 油そば","kind":"noodle","taste":["meat","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_ramen"},
        {"name":"焼きめし定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_recommend"},
        {"name":"餃子定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_recommend"},
        {"name":"唐揚げ定食","kind":"teishoku","taste":["meat","warm","rich"],"src":"https://www.kairikiya.co.jp/menu/menu_recommend"}
      ],
      limited: [
        {"name":"京都漆黒醤油ラーメン","kind":"noodle","taste":["meat","warm","rich"],"from":"2026-12-16","to":null,"toNote":"なくなり次第終了","src":"https://www.kairikiya.co.jp/menu/270"},
        {"name":"北海道濃厚味噌らぁめん","kind":"noodle","taste":["meat","warm","rich"],"from":"2026-11-25","to":null,"toNote":"なくなり次第終了","src":"https://www.kairikiya.co.jp/menu/249"},
        {"name":"背脂生姜味噌らぁめん","kind":"noodle","taste":["meat","warm","rich"],"from":"2026-11-25","to":null,"toNote":"なくなり次第終了","src":"https://www.kairikiya.co.jp/news/7086"}
      ]
    },
    "もくてきち": {
      regular: [
        {"name":"博多豚骨ラーメン","kind":"noodle","taste":["meat","warm","rich"],"src":"https://miyazaki.keizai.biz/headline/1871/"},
        {"name":"特製豚骨ラーメン","kind":"noodle","taste":["meat","warm","rich"],"src":"https://miyazaki.keizai.biz/headline/1871/"},
        {"name":"旨辛豚骨ラーメン","kind":"noodle","taste":["spicy","meat","warm","rich"],"src":"https://miyazaki.keizai.biz/headline/1871/"},
        {"name":"焦がしニンニク豚骨ラーメン","kind":"noodle","taste":["meat","warm","rich"],"src":"https://miyazaki.keizai.biz/headline/1871/"},
        {"name":"チャーシューメン","kind":"noodle","taste":["meat","warm","rich"],"src":"https://miyazaki.keizai.biz/headline/1871/"}
      ],
      limited: [

      ],
      warn: "2024年の情報です。いまの内容は店頭でご確認ください。"
    },
    "ビビン亭": {
      regular: [
        {"name":"石焼ビビンバ","kind":"don","taste":["meat","veg","warm"],"src":"https://miyazaki.aeonmall.jp/gourmet/6223e100-3cbf-4be7-b5ed-070d940de2d0"},
        {"name":"豚キムチ石焼ビビンバ","kind":"don","taste":["spicy","meat","warm"],"src":"https://map.yahoo.co.jp/v3/place/wU7ay61pcxw/menu"},
        {"name":"カルビ 石焼ビビンバ","kind":"don","taste":["meat","warm","rich"],"src":"https://map.yahoo.co.jp/v3/place/wU7ay61pcxw/menu"},
        {"name":"ビビン冷麺","kind":"noodle","taste":["spicy","cold"],"src":"https://map.yahoo.co.jp/v3/place/wU7ay61pcxw/menu"},
        {"name":"特製冷麺","kind":"noodle","taste":["cold","light"],"src":"https://map.yahoo.co.jp/v3/place/wU7ay61pcxw/menu"},
        {"name":"めんたい石焼ビビンバ","kind":"don","taste":["spicy","fish","warm"],"src":"https://map.yahoo.co.jp/v3/place/wU7ay61pcxw/menu"}
      ],
      limited: [
        {"name":"チーズポックム鉄板定食","kind":"teishoku","taste":["spicy","meat","veg","warm","rich"],"from":"2026-12-01","to":"2027-02-28","toNote":"","src":"https://miyazaki.aeonmall.jp/news/shopnews/762dc359-b407-4154-a945-62039e395940"}
      ]
    },
    "サーティワンアイスクリーム": {
      regular: [
        {"name":"ポッピングシャワー","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"ラブポーションサーティワン","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"キャラメルリボン","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"ジャモカコーヒー","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"大納言あずき","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"クッキーアンドクリーム","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"チョコレートミント","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"},
        {"name":"バニラ","kind":"sweet","taste":["sweet","cold"],"src":"https://www.br31.jp/contents/flavor/"}
      ],
      limited: [
        {"name":"ゴディバ監修 ショコラ オ ザマンド","kind":"sweet","taste":["sweet","cold","rich"],"from":"2026-12-01","to":"2026-12-27","toNote":"","src":"https://www.br31.jp/contents/company/pressrelease/pdf/r261125.pdf"},
        {"name":"ロイヤル バタースコッチ アンド トフィー","kind":"sweet","taste":["sweet","cold","rich"],"from":"2026-11-01","to":null,"toNote":"なくなり次第終了","src":"https://www.br31.jp/contents/company/pressrelease/pdf/r261027.pdf"},
        {"name":"GRAND SHAKE スウィート ラブポーションサーティワンシェイク","kind":"drink","taste":["sweet","cold"],"from":"2026-10-09","to":"2026-12-27","toNote":"","src":"https://www.br31.jp/contents/company/pressrelease/pdf/r261006.pdf"},
        {"name":"ハッピーフレンズ コキンちゃん","kind":"sweet","taste":["sweet","cold"],"from":"2026-12-28","to":null,"toNote":"なくなり次第終了","src":"https://www.br31.jp/contents/company/pressrelease/pdf/r261222.pdf"}
      ]
    },
    "ペッパーランチ": {
      regular: [
        {"name":"ビーフペッパーライス","kind":"don","taste":["meat","warm","rich"],"src":"https://pepperlunch.com/jp/menu/"},
        {"name":"MEGAビーフペッパーライス","kind":"don","taste":["meat","warm","rich"],"src":"https://pepperlunch.com/jp/menu/"},
        {"name":"牛カルビキムチーズペッパーライス","kind":"don","taste":["meat","spicy","warm","rich"],"src":"https://pepperlunch.com/jp/menu/"},
        {"name":"ワイルドジューシーステーキ","kind":"main","taste":["meat","warm"],"src":"https://pepperlunch.com/jp/menu/"},
        {"name":"カットステーキ","kind":"main","taste":["meat","warm"],"src":"https://pepperlunch.com/jp/menu/"},
        {"name":"カルビ＆カットステーキ","kind":"main","taste":["meat","warm","rich"],"src":"https://pepperlunch.com/jp/menu/"}
      ],
      limited: [
        {"name":"コク旨トマト 焼ビーフシチュー仕立て","kind":"main","taste":["meat","veg","warm","rich"],"from":"2026-12-02","to":null,"toNote":"終了日未公表","src":"https://pepperlunch.com/jp/news/16521/"},
        {"name":"リブステーキ ～とろけるバターと国産さつまいも～","kind":"main","taste":["meat","warm","rich"],"from":"2026-11-19","to":null,"toNote":"終了日未公表","src":"https://pepperlunch.com/jp/news/16500/"}
      ]
    },
    "築地銀だこ": {
      regular: [
        {"name":"ぜったいうまい‼ たこ焼","kind":"light","taste":["fish","warm"],"src":"https://www.gindaco.com/menu/"},
        {"name":"ねぎだこ","kind":"light","taste":["fish","veg","warm","light"],"src":"https://www.gindaco.com/menu/"},
        {"name":"チーズ明太子","kind":"light","taste":["fish","warm","rich","spicy"],"src":"https://www.gindaco.com/menu/"},
        {"name":"てりたま","kind":"light","taste":["fish","warm","sweet","rich"],"src":"https://www.gindaco.com/menu/"},
        {"name":"クロワッサンたい焼 あずき","kind":"sweet","taste":["sweet","warm"],"src":"https://www.gindaco.com/news/detail/2948/"}
      ],
      limited: [
        {"name":"焦がし醤油 もちチーズ明太","kind":"light","taste":["fish","warm","rich"],"from":"2026-10-28","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2149853.html"},
        {"name":"デミたまチーズ","kind":"light","taste":["fish","meat","warm","rich"],"from":"2026-09-15","to":null,"toNote":"終了日未公表","src":"https://gourmet.watch.impress.co.jp/docs/news/2140261.html"},
        {"name":"クロワッサンたい焼『大学芋』","kind":"sweet","taste":["sweet","warm"],"from":"2026-11-06","to":null,"toNote":"終了日未公表","src":"https://www.gindaco.com/news/detail/7343/"},
        {"name":"竈門炭治郎の海苔ねぎラー油","kind":"light","taste":["fish","warm","spicy"],"from":"2026-12-08","to":"2027-03-07","toNote":"","src":"https://campaign.gindaco.com/gindaco_2026_12/"},
        {"name":"宇髄天元の派手派手てりたまチーズカレー","kind":"light","taste":["fish","warm","spicy","rich"],"from":"2026-12-25","to":"2027-03-07","toNote":"","src":"https://campaign.gindaco.com/gindaco_2026_12/"},
        {"name":"冨岡義勇の香るゆずねぎ生姜","kind":"light","taste":["fish","veg","warm","light"],"from":"2027-01-08","to":"2027-03-07","toNote":"","src":"https://campaign.gindaco.com/gindaco_2026_12/"},
        {"name":"我妻善逸のたまごタルタル～生レモン添え～","kind":"light","taste":["fish","warm","rich"],"from":"2027-01-29","to":"2027-03-07","toNote":"","src":"https://campaign.gindaco.com/gindaco_2026_12/"},
        {"name":"胡蝶しのぶの九条ねぎマヨ～揚げじゃこ明太～","kind":"light","taste":["fish","veg","warm","spicy"],"from":"2027-02-19","to":"2027-03-07","toNote":"","src":"https://campaign.gindaco.com/gindaco_2026_12/"}
      ]
    },
    "ケンタッキーフライドチキン": {
      regular: [
        {"name":"オリジナルチキン","kind":"main","taste":["meat","warm","rich"],"src":"https://www.kfc.co.jp/menu"},
        {"name":"骨なしオリジナルチキン","kind":"main","taste":["meat","warm"],"src":"https://www.kfc.co.jp/menu"},
        {"name":"オリジナルチキンバーガー","kind":"light","taste":["meat","warm"],"src":"https://www.kfc.co.jp/menu"},
        {"name":"和風チキンカツバーガー","kind":"light","taste":["meat","warm"],"src":"https://www.kfc.co.jp/menu"},
        {"name":"ペッパーマヨツイスター","kind":"light","taste":["meat","veg","warm"],"src":"https://www.kfc.co.jp/menu"},
        {"name":"ポテトBOX","kind":"side","taste":["veg","warm"],"src":"https://www.kfc.co.jp/menu"},
        {"name":"ビスケット","kind":"side","taste":["sweet","warm"],"src":"https://www.kfc.co.jp/menu"}
      ],
      limited: [
        {"name":"チキンクリームポットパイ","kind":"side","taste":["meat","veg","warm","rich"],"from":"2026-11-25","to":null,"toNote":"数量限定","src":"https://japan.kfc.co.jp/news_release"},
        {"name":"生姜香る温辛チキン","kind":"main","taste":["meat","warm","spicy"],"from":"2026-11-11","to":null,"toNote":"数量限定","src":"https://gourmet.watch.impress.co.jp/docs/news/2153893.html"},
        {"name":"ガリマヨ厚切りベーコンチキンバーガー","kind":"light","taste":["meat","warm","rich"],"from":"2026-11-18","to":null,"toNote":"数量限定","src":"https://gourmet.watch.impress.co.jp/docs/news/2155803.html"},
        {"name":"マッケンチーズチキンバーガー","kind":"light","taste":["meat","warm","rich"],"from":"2026-11-18","to":null,"toNote":"数量限定","src":"https://gourmet.watch.impress.co.jp/docs/news/2155803.html"},
        {"name":"ケンタお重","kind":"main","taste":["meat","fish","warm","rich"],"from":"2026-12-26","to":null,"toNote":"なくなり次第終了","src":"https://gourmet.watch.impress.co.jp/docs/news/2166413.html"},
        {"name":"とりの日パック","kind":"main","taste":["meat","warm"],"from":"2026-12-28","to":"2026-12-28","toNote":"","src":"https://gourmet.watch.impress.co.jp/docs/news/2166340.html"},
        {"name":"レッドホットチキン","kind":"main","taste":["meat","warm","spicy"],"from":"2027-01-04","to":null,"toNote":"なくなり次第終了","src":"https://prtimes.com/main/html/rd/p/000000511.000032088.html"},
        {"name":"レッドホットツイスター","kind":"light","taste":["meat","veg","warm","spicy"],"from":"2027-01-04","to":null,"toNote":"なくなり次第終了","src":"https://prtimes.com/main/html/rd/p/000000511.000032088.html"}
      ]
    },
    "ミスタードーナツ": {
      regular: [
        {"name":"ポン・デ・リング","kind":"sweet","taste":["sweet"],"src":"https://www.misterdonut.jp/m_menu/donut/"},
        {"name":"オールドファッション","kind":"sweet","taste":["sweet"],"src":"https://www.misterdonut.jp/m_menu/donut/"},
        {"name":"フレンチクルーラー","kind":"sweet","taste":["sweet"],"src":"https://www.misterdonut.jp/m_menu/donut/"},
        {"name":"エンゼルクリーム","kind":"sweet","taste":["sweet"],"src":"https://www.misterdonut.jp/m_menu/donut/"},
        {"name":"ハニーディップ","kind":"sweet","taste":["sweet"],"src":"https://www.misterdonut.jp/m_menu/donut/"},
        {"name":"チョコファッション","kind":"sweet","taste":["sweet"],"src":"https://www.misterdonut.jp/m_menu/donut/"},
        {"name":"汁そば","kind":"noodle","taste":["warm","light"],"src":"https://www.misterdonut.jp/m_menu/yamucha/"}
      ],
      limited: [
        {"name":"ポン・デ・ショコラ クッキー＆生チョコクリーム","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-02","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_261130_01.pdf"},
        {"name":"ポン・デ・ショコラ フレーク＆生チョコクリーム","kind":"sweet","taste":["sweet","rich"],"from":"2026-12-02","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_261130_01.pdf"},
        {"name":"ポン・デ・ショコラ","kind":"sweet","taste":["sweet"],"from":"2026-09-30","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_260925_01.pdf"},
        {"name":"もふもふ ピカチュウ ドーナツ","kind":"sweet","taste":["sweet"],"from":"2026-11-04","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_261020_01.pdf"},
        {"name":"ポン・デ・アローラディグダ","kind":"sweet","taste":["sweet"],"from":"2026-11-04","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_261020_01.pdf"},
        {"name":"ヤドン ドーナツ","kind":"sweet","taste":["sweet"],"from":"2026-11-25","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_261020_01.pdf"},
        {"name":"サクッと濃厚 ビーフシチューパイ","kind":"light","taste":["meat","warm","rich"],"from":"2026-09-30","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_260928_02.pdf"},
        {"name":"香港風 ぷりぷり！海老ワンタン麺","kind":"noodle","taste":["fish","warm","light"],"from":"2026-09-30","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_260928_01.pdf"},
        {"name":"広東風 とろとろ！五目あんかけ麺","kind":"noodle","taste":["fish","veg","warm"],"from":"2026-09-30","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_260928_01.pdf"},
        {"name":"四川風 辛辛！やみつき麻辣麺","kind":"noodle","taste":["meat","veg","warm","spicy"],"from":"2026-09-30","to":null,"toNote":"なくなり次第終了","src":"https://www.misterdonut.jp/businessinfo/news_release/pdf/nr_260928_01.pdf"}
      ]
    },
    "Dipper Dan": {
      regular: [
        {"name":"イチゴチョコ","kind":"sweet","taste":["sweet"],"src":"https://dipperdan.jp/menu/"},
        {"name":"バナナチョコ","kind":"sweet","taste":["sweet"],"src":"https://dipperdan.jp/menu/"},
        {"name":"バナナカスタードチョコ","kind":"sweet","taste":["sweet","rich"],"src":"https://dipperdan.jp/menu/"},
        {"name":"発酵バターシュガー","kind":"sweet","taste":["sweet","warm","light"],"src":"https://dipperdan.jp/menu/"},
        {"name":"アイスブラウニー","kind":"sweet","taste":["sweet","cold","rich"],"src":"https://dipperdan.jp/menu/"},
        {"name":"ツナサラダ","kind":"light","taste":["fish","veg"],"src":"https://dipperdan.jp/menu/"}
      ],
      limited: [
        {"name":"コールドショコラマシュマロ","kind":"sweet","taste":["sweet","cold","rich"],"from":"2026-12-04","to":"2027-03-07","toNote":"","src":"https://dipperdan.jp/13445/"},
        {"name":"ホットショコラマシュマロ","kind":"sweet","taste":["sweet","warm","rich"],"from":"2026-12-04","to":"2027-03-07","toNote":"","src":"https://dipperdan.jp/13445/"},
        {"name":"リッチショコラ","kind":"drink","taste":["sweet","rich"],"from":"2026-12-04","to":"2027-03-07","toNote":"","src":"https://dipperdan.jp/13445/"},
        {"name":"リッチショコラ＆バニラ","kind":"drink","taste":["sweet","cold","rich"],"from":"2026-12-04","to":"2027-03-07","toNote":"","src":"https://dipperdan.jp/13445/"}
      ]
    },
    "サブウェイ": {
      regular: [
        {"name":"えびアボカド","kind":"light","taste":["fish","veg"],"src":"https://subway.co.jp/menu/category/sandwich/"},
        {"name":"BLT","kind":"light","taste":["meat","veg"],"src":"https://subway.co.jp/menu/category/sandwich/"},
        {"name":"てり焼きチキン","kind":"light","taste":["meat","veg","sweet"],"src":"https://subway.co.jp/menu/category/sandwich/"},
        {"name":"ローストビーフ","kind":"light","taste":["meat","veg"],"src":"https://subway.co.jp/menu/category/sandwich/"},
        {"name":"アボカドチキン","kind":"light","taste":["meat","veg","rich"],"src":"https://subway.co.jp/menu/category/sandwich/"},
        {"name":"たまご","kind":"light","taste":["veg","light"],"src":"https://subway.co.jp/menu/category/sandwich/"},
        {"name":"ベジーデライト","kind":"light","taste":["veg","light","cold"],"src":"https://subway.co.jp/menu/category/sandwich/"}
      ],
      limited: [
        {"name":"鴨バルサミコ","kind":"light","taste":["meat","veg"],"from":"2026-11-25","to":"2027-01-19","toNote":"","src":"https://subway.co.jp/campaign/kamo/"},
        {"name":"鴨マスカルポーネ＆ハニマス","kind":"light","taste":["meat","veg","sweet","rich"],"from":"2026-11-25","to":"2027-01-19","toNote":"","src":"https://subway.co.jp/campaign/kamo/"},
        {"name":"チリコンカン&チキン","kind":"light","taste":["meat","veg","warm","spicy"],"from":"2026-11-20","to":null,"toNote":"なくなり次第終了","src":"https://gourmet.watch.impress.co.jp/docs/news/2155678.html"}
      ]
    },
    "マクドナルド": {
      regular: [
        {"name":"ビッグマック","kind":"light","taste":["meat","warm","rich"],"src":"https://www.mcdonalds.co.jp/menu/burger/"},
        {"name":"てりやきマックバーガー","kind":"light","taste":["meat","warm","sweet","rich"],"src":"https://www.mcdonalds.co.jp/menu/burger/"},
        {"name":"ダブルチーズバーガー","kind":"light","taste":["meat","warm","rich"],"src":"https://www.mcdonalds.co.jp/menu/burger/"},
        {"name":"フィレオフィッシュ","kind":"light","taste":["fish","warm"],"src":"https://www.mcdonalds.co.jp/menu/burger/"},
        {"name":"えびフィレオ","kind":"light","taste":["fish","warm"],"src":"https://www.mcdonalds.co.jp/menu/burger/"},
        {"name":"チキンマックナゲット","kind":"side","taste":["meat","warm"],"src":"https://www.mcdonalds.co.jp/menu/side/"},
        {"name":"マックフライポテト","kind":"side","taste":["veg","warm"],"src":"https://www.mcdonalds.co.jp/company/news/2026/1221a/"},
        {"name":"エッグマックマフィン","kind":"light","taste":["meat","warm","light"],"src":"https://www.mcdonalds.co.jp/menu/burger/"}
      ],
      limited: [
        {"name":"グラコロ","kind":"light","taste":["warm","rich"],"from":"2026-11-25","to":null,"hide":"2027-01-10","toNote":"1月上旬まで（予定）","src":"https://www.mcdonalds.co.jp/company/news/2026/1119a/"},
        {"name":"とろ～りオニオングラタン風グラコロ","kind":"light","taste":["warm","rich"],"from":"2026-12-16","to":null,"hide":"2027-01-10","toNote":"1月上旬まで（予定）","src":"https://www.mcdonalds.co.jp/company/news/2026/1209a/"},
        {"name":"シャカシャカポテト ビーフガーリック醤油味","kind":"side","taste":["veg","meat","warm","rich"],"from":"2026-11-25","to":null,"hide":"2027-01-10","toNote":"1月上旬まで（予定）","src":"https://www.mcdonalds.co.jp/company/news/2026/1209a/"},
        {"name":"とろ～り3種のチーズのビーフシチューパイ","kind":"side","taste":["meat","warm","rich"],"from":"2026-12-02","to":null,"hide":"2027-01-10","toNote":"1月上旬まで（予定）","src":"https://www.mcdonalds.co.jp/campaign/"},
        {"name":"トクニナルド パーティーセット","kind":"side","taste":["meat","veg","warm"],"from":"2026-12-16","to":"2026-12-31","toNote":"","src":"https://www.mcdonalds.co.jp/company/news/2026/1208a/"},
        {"name":"シャカシャカポテト ハッピーターン味","kind":"side","taste":["veg","warm","sweet"],"from":"2026-12-28","to":null,"hide":"2027-02-10","toNote":"2月上旬まで（予定）","src":"https://www.mcdonalds.co.jp/company/news/2026/1221a/"}
      ]
    },
  }
};
