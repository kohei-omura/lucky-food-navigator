// Lucky Food Navigator Service Worker
const CACHE = 'lfn-v9';
const SHELL = [
  './', './index.html', './menus.js', './menus-auto.js', './manifest.json',
  './move.js', './icon-192.png?v=2', './apple-touch-icon.png?v=2', './favicon-32.png?v=2',
  // フロアマップもプリキャッシュする。画像が loading="lazy" かつ display:none なので、
  // 「マップを一度も開かずにオフラインへ」という流れでもマップを表示できるようにする。
  './map_1f.webp', './map_2f.webp', './logo.webp?v=2',
  // 高精細マップ(_hd)は重いので、マップを開いたときに取得して控える
  './fonts/rounded-400.woff2', './fonts/rounded-800.woff2', './fonts/zenmaru-900.woff2'
];
// キャッシュに入れてよい応答か判定する。
// 404/500 やレンジ応答(206)を保存すると、オンラインに戻ってもエラーを配り続けてしまう。
function isCacheable(res) {
  return res && res.ok && res.status === 200 &&
         (res.type === 'basic' || res.type === 'cors' || res.type === 'default');
}

// ネットから取得し、成功したらキャッシュも更新する。
// [応答のPromise, キャッシュ更新まで含めて終わるPromise] を返す。
// 後者は e.waitUntil に同期的に渡す（非同期に後から呼ぶと InvalidStateError になる）。
// 本文を読まれる前に clone しておかないと、キャッシュ保存時に「使用済みの本文」で失敗する。
function fetchAndCache(req) {
  let saved = null;
  const res = fetch(req).then(r => {
    if (isCacheable(r)) {
      const copy = r.clone();
      saved = caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    }
    return r;
  });
  const settled = res.then(() => saved, () => null);
  return [res, settled];
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      // addAll は1件でも失敗すると全体が落ちるので個別に入れる
      .then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 応答に「使う前に毎回確認する」印を付ける。GitHub Pages の応答は10分間有効なので、
// 付けないとブラウザが menus*.js をメモリから使い回し、この Service Worker を通らない
function alwaysAsk(r) {
  if (!isCacheable(r)) return r;
  const h = new Headers(r.headers); h.set('Cache-Control', 'no-cache');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}

// 直近の画面表示で行った「中身が変わったか」の確認（画面ごとに作り直す）。
// 確認が済んだ時点で通知すると、画面側の受け取り準備より先に届いて消えるため、画面から聞かれたら答える
let checks = [];
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'lfn-check' || !e.source) return;
  e.waitUntil(Promise.all(checks).then(r => { if (r.some(Boolean)) e.source.postMessage({ type: 'lfn-updated' }); }));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // HTML と メニューデータ: 控えがあればすぐ返し、裏で必ず取り直す。中身が変わっていたら画面へ知らせる。
  // 旧実装はネット優先（最大3秒待ち）で、弱い電波では HTML とデータで合わせて最大6秒、画面が出なかった。
  const isMenus = url.origin === location.origin && /\/menus(-auto)?\.js$/.test(url.pathname);
  if (url.origin === location.origin && (isMenus || req.mode === 'navigate')) {
    const key = isMenus ? url.origin + url.pathname : new URL('./index.html', self.registration.scope).href;
    // no-cache: ブラウザ自身の一時保存（GitHub Pages は10分）を信じず、変わったかをサーバーに確かめる
    let changed = false;
    const fresh = fetch(key, { cache: 'no-cache' }).then(async r => {
      if (!isCacheable(r)) return r;
      const c = await caches.open(CACHE), old = await c.match(key), copy = r.clone();
      changed = !!old && (await old.text()) !== (await r.clone().text());
      await c.put(key, copy);
      return r;
    });
    if (!isMenus) checks = [];
    checks.push(fresh.then(() => changed, () => false));
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith(caches.match(key).then(c => c || fresh).then(alwaysAsk));
    return;
  }

  // 同一オリジン資産: キャッシュを即返しつつ裏で取り直す（stale-while-revalidate）。
  // 旧実装はキャッシュ優先のままで、アイコンやマップ画像を差し替えても CACHE 名を上げない限り反映されなかった。
  if (url.origin === location.origin) {
    const [network, settled] = fetchAndCache(req);
    e.waitUntil(settled);
    e.respondWith(caches.match(req).then(cached => {
      if (cached) { network.catch(() => {}); return cached; }
      return network;
    }));
    return;
  }

  // 外部（Googleフォント等）: 中身が変わらないのでキャッシュ優先。無いときだけ取得して保存する
  let saveDone = Promise.resolve();
  const result = caches.match(req).then(cached => {
    if (cached) return cached;
    const [network, settled] = fetchAndCache(req);
    saveDone = settled;
    return network;
  });
  e.respondWith(result);
  // 保存が終わるまで SW を生かしておく（waitUntil は同期的に登録する）
  e.waitUntil(result.then(() => saveDone, () => null));
});
